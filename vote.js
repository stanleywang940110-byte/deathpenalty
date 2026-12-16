/**
 * PAGE 02: 極簡沉靜立場投票比例控制器
 * 僅呈現四大立場即時得票百分比（%），無多餘儀表框與雜訊
 */

// 若已建立 Firebase Realtime Database，可將網址貼於此處永久生效
const DEFAULT_CLOUD_DB_URL = '';

const POLL_NODE_KEY = 'taedp_stance_poll_v1';
const LOCAL_STATE_KEY = 'taedp_local_poll_state_v1';
const USER_VOTE_KEY_PREFIX = 'taedp_user_voted_v1_';
const SAVED_DB_URL_KEY = 'taedp_cloud_db_url';

const OPTION_LABELS = {
    keep: '支持維持死刑',
    conditional: '有條件支持廢死（改終身監禁不得假釋）',
    abolish: '支持全面廢除死刑',
    neutral: '中立／尚在觀望'
};

document.addEventListener('DOMContentLoaded', () => {
    const syncStatusText = document.getElementById('sync-status-text');

    const form = document.getElementById('stance-vote-form');
    const optionItems = Array.from(document.querySelectorAll('.stance-item'));
    const radioInputs = Array.from(document.querySelectorAll('input[name="stance"]'));
    const submitVoteBtn = document.getElementById('submit-vote-btn');
    const votedFeedback = document.getElementById('voted-feedback');

    // 彈窗元件
    const qrModal = document.getElementById('qr-modal');
    const adminModal = document.getElementById('admin-modal');
    const openQrBtn = document.getElementById('open-qr-btn');
    const openAdminBtn = document.getElementById('open-admin-btn');
    const qrCodeImg = document.getElementById('qr-code-img');
    const qrCustomUrlInput = document.getElementById('qr-custom-url');
    const qrWarningLocal = document.getElementById('qr-warning-local');
    const copyUrlBtn = document.getElementById('copy-url-btn');

    const cloudDbInput = document.getElementById('cloud-db-input');
    const saveCloudDbBtn = document.getElementById('save-cloud-db-btn');
    const clearCloudDbBtn = document.getElementById('clear-cloud-db-btn');
    const unlockVoteBtn = document.getElementById('unlock-vote-btn');
    const resetAllBtn = document.getElementById('reset-all-btn');

    let pollState = {
        votes: { keep: 0, conditional: 0, abolish: 0, neutral: 0 }
    };

    let activeCloudUrl = resolveCloudDbUrl();
    let eventSource = null;
    let pollIntervalId = null;
    const localChannel = typeof BroadcastChannel !== 'undefined'
        ? new BroadcastChannel('taedp_poll_sync_channel')
        : null;

    function normalizeDbUrl(raw) {
        if (!raw || typeof raw !== 'string') return '';
        let trimmed = raw.trim().replace(/\/+$/, '');
        if (trimmed.endsWith('.json')) {
            trimmed = trimmed.replace(/\/[^/]+\.json$/, '');
        }
        if (!/^https?:\/\//i.test(trimmed)) return '';
        return trimmed;
    }

    function resolveCloudDbUrl() {
        const params = new URLSearchParams(window.location.search);
        const urlFromQuery = normalizeDbUrl(params.get('db') || '');
        if (urlFromQuery) {
            localStorage.setItem(SAVED_DB_URL_KEY, urlFromQuery);
            return urlFromQuery;
        }
        const fromConst = normalizeDbUrl(DEFAULT_CLOUD_DB_URL);
        if (fromConst) return fromConst;
        return normalizeDbUrl(localStorage.getItem(SAVED_DB_URL_KEY) || '');
    }

    function getScopeId() {
        return activeCloudUrl ? `cloud_${btoa(activeCloudUrl).slice(0, 16)}` : 'local_preview';
    }

    function getUserVote() {
        return localStorage.getItem(USER_VOTE_KEY_PREFIX + getScopeId()) || '';
    }

    function setUserVote(optionKey) {
        if (!optionKey) {
            localStorage.removeItem(USER_VOTE_KEY_PREFIX + getScopeId());
        } else {
            localStorage.setItem(USER_VOTE_KEY_PREFIX + getScopeId(), optionKey);
        }
    }

    function sanitizeState(data) {
        const v = (data && data.votes) || {};
        return {
            votes: {
                keep: Math.max(0, Number(v.keep) || 0),
                conditional: Math.max(0, Number(v.conditional) || 0),
                abolish: Math.max(0, Number(v.abolish) || 0),
                neutral: Math.max(0, Number(v.neutral) || 0)
            }
        };
    }

    // =========================================================
    // 本機與雲端讀寫
    // =========================================================
    function readLocalState() {
        try {
            const raw = localStorage.getItem(LOCAL_STATE_KEY);
            return raw ? sanitizeState(JSON.parse(raw)) : sanitizeState(null);
        } catch {
            return sanitizeState(null);
        }
    }

    function writeLocalState(nextState) {
        const clean = sanitizeState(nextState);
        localStorage.setItem(LOCAL_STATE_KEY, JSON.stringify(clean));
        pollState = clean;
        renderPercentages();
        if (localChannel) {
            localChannel.postMessage({ type: 'STATE_UPDATED', state: clean });
        }
    }

    function getCloudEndpoint(subPath = '') {
        return `${activeCloudUrl}/${POLL_NODE_KEY}${subPath}.json`;
    }

    async function fetchCloudState() {
        const res = await fetch(getCloudEndpoint(), { cache: 'no-store' });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        pollState = sanitizeState(data || {});
        renderPercentages();
    }

    async function incrementCloudVote(optionKey) {
        await fetch(getCloudEndpoint('/votes'), {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                [optionKey]: { '.sv': { increment: 1 } }
            })
        });
        await fetchCloudState();
    }

    async function resetCloudState() {
        const empty = {
            votes: { keep: 0, conditional: 0, abolish: 0, neutral: 0 },
            updatedAt: Date.now()
        };
        await fetch(getCloudEndpoint(), {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(empty)
        });
        pollState = sanitizeState(empty);
        renderPercentages();
    }

    function stopCloudListeners() {
        if (eventSource) {
            eventSource.close();
            eventSource = null;
        }
        if (pollIntervalId) {
            clearInterval(pollIntervalId);
            pollIntervalId = null;
        }
    }

    function startCloudListeners() {
        stopCloudListeners();
        try {
            eventSource = new EventSource(getCloudEndpoint());
            eventSource.addEventListener('put', () => fetchCloudState().catch(() => {}));
            eventSource.addEventListener('patch', () => fetchCloudState().catch(() => {}));
        } catch {
            // fallback polling below
        }

        pollIntervalId = setInterval(() => {
            if (!document.hidden && activeCloudUrl) {
                fetchCloudState().catch(() => {});
            }
        }, 3000);
    }

    async function initConnection() {
        stopCloudListeners();

        if (activeCloudUrl) {
            if (syncStatusText) syncStatusText.textContent = '雲端即時同步中';
            cloudDbInput.value = activeCloudUrl;
            try {
                await fetchCloudState();
                startCloudListeners();
            } catch {
                if (syncStatusText) syncStatusText.textContent = '雲端連線失敗（請檢查網址或權限）';
                pollState = readLocalState();
                renderPercentages();
            }
        } else {
            if (syncStatusText) syncStatusText.textContent = '本機預覽模式';
            cloudDbInput.value = '';
            pollState = readLocalState();
            renderPercentages();
        }

        syncVotedUIState();
    }

    // =========================================================
    // 比例渲染與投票狀態
    // =========================================================
    function syncVotedUIState() {
        const votedChoice = getUserVote();

        if (votedChoice) {
            optionItems.forEach((item) => {
                const key = item.dataset.option;
                item.classList.add('is-locked');
                item.classList.toggle('is-selected', key === votedChoice);
                const input = item.querySelector('input[type="radio"]');
                if (input) {
                    input.checked = key === votedChoice;
                    input.disabled = true;
                }
            });
            submitVoteBtn.classList.add('hidden');
            votedFeedback.classList.remove('hidden');
            votedFeedback.textContent = `已記錄您的立場 —— ${OPTION_LABELS[votedChoice]}`;
        } else {
            optionItems.forEach((item) => {
                item.classList.remove('is-locked', 'is-selected');
                const input = item.querySelector('input[type="radio"]');
                if (input) {
                    input.disabled = false;
                    input.checked = false;
                }
            });
            submitVoteBtn.classList.remove('hidden');
            submitVoteBtn.disabled = true;
            submitVoteBtn.textContent = '請點選您的立場';
            votedFeedback.classList.add('hidden');
        }
    }

    function renderPercentages() {
        const { votes } = pollState;
        const totalVotes = votes.keep + votes.conditional + votes.abolish + votes.neutral;

        ['keep', 'conditional', 'abolish', 'neutral'].forEach((key) => {
            const pct = totalVotes > 0 ? (votes[key] / totalVotes) * 100 : 0;
            const pctEl = document.getElementById(`pct-${key}`);
            const barEl = document.getElementById(`bar-${key}`);
            if (pctEl) pctEl.textContent = `${pct.toFixed(1)}%`;
            if (barEl) barEl.style.width = `${Math.min(100, pct)}%`;
        });
    }

    // =========================================================
    // 互動事件
    // =========================================================
    radioInputs.forEach((input) => {
        input.addEventListener('change', () => {
            if (getUserVote()) return;
            optionItems.forEach((item) => {
                item.classList.toggle('is-selected', item.dataset.option === input.value);
            });
            submitVoteBtn.disabled = false;
            submitVoteBtn.textContent = '確認送出立場';
        });
    });

    form.addEventListener('submit', async (event) => {
        event.preventDefault();
        if (getUserVote()) return;

        const selected = radioInputs.find((r) => r.checked);
        if (!selected) return;

        const choice = selected.value;
        submitVoteBtn.disabled = true;
        submitVoteBtn.textContent = '記錄中…';

        try {
            setUserVote(choice);
            if (activeCloudUrl) {
                await incrementCloudVote(choice);
            } else {
                const next = readLocalState();
                next.votes[choice] = (next.votes[choice] || 0) + 1;
                writeLocalState(next);
            }
            syncVotedUIState();
        } catch {
            setUserVote('');
            alert('雲端寫入失敗，請檢查資料庫連線與讀寫權限。');
            syncVotedUIState();
        }
    });

    if (localChannel) {
        localChannel.addEventListener('message', (ev) => {
            if (!activeCloudUrl && ev.data && ev.data.type === 'STATE_UPDATED') {
                pollState = sanitizeState(ev.data.state);
                renderPercentages();
            }
        });
    }

    window.addEventListener('storage', (ev) => {
        if (!activeCloudUrl && ev.key === LOCAL_STATE_KEY) {
            pollState = readLocalState();
            renderPercentages();
        }
    });

    // =========================================================
    // 掃碼與設定彈窗
    // =========================================================
    function buildShareableVoteUrl(baseHref) {
        try {
            const url = new URL(baseHref);
            if (activeCloudUrl) url.searchParams.set('db', activeCloudUrl);
            return url.toString();
        } catch {
            return baseHref;
        }
    }

    function updateQrImage(targetUrl) {
        qrWarningLocal.classList.toggle('hidden', !targetUrl.startsWith('file:'));
        const encoded = encodeURIComponent(targetUrl);
        qrCodeImg.src = `https://api.qrserver.com/v1/create-qr-code/?size=220x220&margin=8&color=06080b&data=${encoded}`;
    }

    openQrBtn.addEventListener('click', () => {
        const shareUrl = buildShareableVoteUrl(window.location.href);
        qrCustomUrlInput.value = shareUrl.startsWith('file:') ? '' : shareUrl;
        updateQrImage(shareUrl);
        qrModal.classList.remove('hidden');
    });

    qrCustomUrlInput.addEventListener('input', () => {
        const val = qrCustomUrlInput.value.trim();
        if (val) updateQrImage(buildShareableVoteUrl(val));
    });

    copyUrlBtn.addEventListener('click', async () => {
        const text = qrCustomUrlInput.value.trim() || buildShareableVoteUrl(window.location.href);
        try {
            await navigator.clipboard.writeText(text);
            copyUrlBtn.textContent = '已複製';
            setTimeout(() => { copyUrlBtn.textContent = '複製'; }, 1600);
        } catch {
            qrCustomUrlInput.select();
        }
    });

    openAdminBtn.addEventListener('click', () => {
        cloudDbInput.value = activeCloudUrl;
        adminModal.classList.remove('hidden');
    });

    document.querySelectorAll('[data-close-modal]').forEach((btn) => {
        btn.addEventListener('click', () => {
            document.getElementById(btn.getAttribute('data-close-modal')).classList.add('hidden');
        });
    });

    [qrModal, adminModal].forEach((modal) => {
        modal.addEventListener('click', (ev) => {
            if (ev.target === modal) modal.classList.add('hidden');
        });
    });

    saveCloudDbBtn.addEventListener('click', async () => {
        const cleaned = normalizeDbUrl(cloudDbInput.value);
        if (!cleaned) {
            alert('請輸入有效的 https://... 資料庫網址');
            return;
        }
        localStorage.setItem(SAVED_DB_URL_KEY, cleaned);
        activeCloudUrl = cleaned;
        await initConnection();
        adminModal.classList.add('hidden');
    });

    clearCloudDbBtn.addEventListener('click', async () => {
        localStorage.removeItem(SAVED_DB_URL_KEY);
        activeCloudUrl = normalizeDbUrl(DEFAULT_CLOUD_DB_URL);
        await initConnection();
        adminModal.classList.add('hidden');
    });

    unlockVoteBtn.addEventListener('click', () => {
        setUserVote('');
        syncVotedUIState();
        adminModal.classList.add('hidden');
    });

    resetAllBtn.addEventListener('click', async () => {
        if (!confirm('確定要將所有投票比例歸零嗎？')) return;
        setUserVote('');
        if (activeCloudUrl) {
            await resetCloudState();
        } else {
            writeLocalState({ votes: { keep: 0, conditional: 0, abolish: 0, neutral: 0 } });
        }
        syncVotedUIState();
        adminModal.classList.add('hidden');
    });

    initConnection();
});
