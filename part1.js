/**
 * 社群數據分析頁 — 互動式死刑聲量統計折線圖 (OPview 數據)
 */
document.addEventListener('DOMContentLoaded', () => {
    const svg = document.getElementById('volume-line-svg');
    const wrap = document.getElementById('volume-svg-wrap');
    const tooltip = document.getElementById('volume-tooltip');
    const ttDate = document.getElementById('tt-date');
    const ttVal = document.getElementById('tt-val');
    const readoutDate = document.getElementById('vol-readout-date');
    const readoutNum = document.getElementById('vol-readout-num');

    if (!svg || !wrap) return;

    // 依 OPview 聲量統計折線圖精準重建之年度序列數據
    const DATA = [
        { date: '01/01', val: 1929 },
        { date: '01/08', val: 2800 },
        { date: '01/15', val: 3400 },
        { date: '01/16', val: 96099 },
        { date: '01/17', val: 156671, peak: true },
        { date: '01/18', val: 39558 },
        { date: '01/19', val: 17971 },
        { date: '01/22', val: 3720 },
        { date: '01/29', val: 2150 },
        { date: '02/05', val: 1066 },
        { date: '02/08', val: 15743 },
        { date: '02/12', val: 5800 },
        { date: '02/19', val: 2146 },
        { date: '02/26', val: 4420 },
        { date: '03/05', val: 3100 },
        { date: '03/12', val: 4880 },
        { date: '03/19', val: 34415, peak: true },
        { date: '03/21', val: 19072 },
        { date: '03/26', val: 4555 },
        { date: '04/02', val: 3402 },
        { date: '04/09', val: 2950 },
        { date: '04/16', val: 2218 },
        { date: '04/23', val: 4109 },
        { date: '04/30', val: 3800 },
        { date: '05/07', val: 5058 },
        { date: '05/14', val: 8328 },
        { date: '05/21', val: 25332, peak: true },
        { date: '05/28', val: 3410 },
        { date: '06/04', val: 2710 },
        { date: '06/11', val: 2550 },
        { date: '06/18', val: 2412 },
        { date: '06/25', val: 2900 },
        { date: '07/02', val: 4151 },
        { date: '07/09', val: 2461 },
        { date: '07/16', val: 40813, peak: true },
        { date: '07/18', val: 18111 },
        { date: '07/23', val: 2745 },
        { date: '07/30', val: 2400 },
        { date: '08/06', val: 2687 },
        { date: '08/13', val: 6501 },
        { date: '08/20', val: 2029 },
        { date: '08/27', val: 2350 },
        { date: '09/03', val: 1711 },
        { date: '09/10', val: 2100 },
        { date: '09/17', val: 9137 },
        { date: '09/24', val: 1792 },
        { date: '10/01', val: 35929, peak: true },
        { date: '10/08', val: 4437 },
        { date: '10/15', val: 3100 },
        { date: '10/22', val: 2373 },
        { date: '10/29', val: 4556 },
        { date: '11/05', val: 4900 },
        { date: '11/12', val: 6157 },
        { date: '11/19', val: 3006 },
        { date: '11/26', val: 1974 },
        { date: '12/03', val: 2450 },
        { date: '12/10', val: 2173 },
        { date: '12/17', val: 3200 },
        { date: '12/19', val: 17663 },
        { date: '12/21', val: 48729, peak: true },
        { date: '12/24', val: 33258 },
        { date: '12/31', val: 4200 }
    ];

    const W = 1000;
    const H = 390;
    const PAD = { top: 42, right: 28, bottom: 54, left: 78 };
    const plotW = W - PAD.left - PAD.right;
    const plotH = H - PAD.top - PAD.bottom;
    const maxVal = 200000;

    const NS = 'http://www.w3.org/2000/svg';
    function el(tag, attrs = {}) {
        const node = document.createElementNS(NS, tag);
        Object.entries(attrs).forEach(([k, v]) => node.setAttribute(k, String(v)));
        return node;
    }

    const xOf = (i) => PAD.left + (i / (DATA.length - 1)) * plotW;
    const yOf = (v) => PAD.top + plotH - (v / maxVal) * plotH;

    // 漸層填充定義
    const defs = el('defs');
    const grad = el('linearGradient', { id: 'volAreaGrad', x1: '0', y1: '0', x2: '0', y2: '1' });
    grad.appendChild(el('stop', { offset: '0%', 'stop-color': '#c5a47e', 'stop-opacity': '0.32' }));
    grad.appendChild(el('stop', { offset: '100%', 'stop-color': '#c5a47e', 'stop-opacity': '0.01' }));
    defs.appendChild(grad);
    svg.appendChild(defs);

    // Y 軸格線與數值
    [0, 50000, 100000, 150000, 200000].forEach((tick) => {
        const y = yOf(tick);
        svg.appendChild(el('line', { x1: PAD.left, y1: y, x2: W - PAD.right, y2: y, class: 'chart-grid-line' }));
        const txt = el('text', { x: PAD.left - 12, y: y + 4, 'text-anchor': 'end', class: 'chart-axis-text' });
        txt.textContent = tick.toLocaleString('en-US');
        svg.appendChild(txt);
    });

    // X 軸代表日期刻度
    const xLabelDates = ['01/01', '02/05', '03/12', '04/16', '05/21', '06/25', '07/30', '09/03', '10/08', '11/12', '12/17', '12/31'];
    DATA.forEach((d, i) => {
        if (xLabelDates.includes(d.date)) {
            const x = xOf(i);
            const txt = el('text', { x, y: H - 18, 'text-anchor': 'middle', class: 'chart-axis-text' });
            txt.textContent = d.date;
            svg.appendChild(txt);
        }
    });

    // 折線與面積路徑
    const pts = DATA.map((d, i) => ({ x: xOf(i), y: yOf(d.val), ...d }));
    const lineD = pts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ');
    const areaD = `${lineD} L ${pts[pts.length - 1].x.toFixed(1)} ${yOf(0).toFixed(1)} L ${pts[0].x.toFixed(1)} ${yOf(0).toFixed(1)} Z`;

    svg.appendChild(el('path', { d: areaD, fill: 'url(#volAreaGrad)' }));
    svg.appendChild(el('path', { d: lineD, class: 'chart-line-path' }));

    // 主要波峰標記點與數值
    pts.forEach((p) => {
        if (p.peak) {
            svg.appendChild(el('circle', { cx: p.x, cy: p.y, r: 4.5, class: 'chart-peak-dot' }));
            const lbl = el('text', { x: p.x, y: p.y - 12, class: 'chart-peak-label' });
            lbl.textContent = p.val.toLocaleString('en-US');
            svg.appendChild(lbl);
        }
    });

    // 互動十字準線與動態圓點
    const crosshair = el('line', { x1: 0, y1: PAD.top, x2: 0, y2: yOf(0), class: 'chart-crosshair', opacity: '0' });
    const activeDot = el('circle', { cx: 0, cy: 0, r: 6, class: 'chart-active-dot', opacity: '0' });
    svg.appendChild(crosshair);
    svg.appendChild(activeDot);

    // 透明互動感應層
    const hitRect = el('rect', {
        x: PAD.left,
        y: PAD.top,
        width: plotW,
        height: plotH,
        fill: 'transparent',
        style: 'cursor: crosshair;'
    });
    svg.appendChild(hitRect);

    function showPoint(index) {
        const p = pts[index];
        if (!p) return;

        crosshair.setAttribute('x1', p.x);
        crosshair.setAttribute('x2', p.x);
        crosshair.setAttribute('opacity', '1');

        activeDot.setAttribute('cx', p.x);
        activeDot.setAttribute('cy', p.y);
        activeDot.setAttribute('opacity', '1');

        if (readoutDate) readoutDate.textContent = `日期 ${p.date}`;
        if (readoutNum) readoutNum.textContent = `${p.val.toLocaleString('en-US')} 則`;

        if (tooltip && ttDate && ttVal) {
            ttDate.textContent = p.date;
            ttVal.textContent = `${p.val.toLocaleString('en-US')} 則`;

            const pctX = (p.x / W) * 100;
            const clampedPct = Math.max(10, Math.min(90, pctX));
            tooltip.style.left = `${clampedPct}%`;
            tooltip.classList.remove('hidden');
        }
    }

    function hideTooltip() {
        crosshair.setAttribute('opacity', '0');
        activeDot.setAttribute('opacity', '0');
        if (tooltip) tooltip.classList.add('hidden');
        if (readoutDate) readoutDate.textContent = '年度高峰 01/17';
        if (readoutNum) readoutNum.textContent = '156,671 則';
    }

    function handlePointer(clientX) {
        const rect = svg.getBoundingClientRect();
        const svgX = ((clientX - rect.left) / rect.width) * W;
        const ratio = Math.max(0, Math.min(1, (svgX - PAD.left) / plotW));
        const idx = Math.round(ratio * (pts.length - 1));
        showPoint(idx);
    }

    hitRect.addEventListener('mousemove', (e) => handlePointer(e.clientX));
    hitRect.addEventListener('touchmove', (e) => {
        if (e.touches[0]) handlePointer(e.touches[0].clientX);
    }, { passive: true });
    hitRect.addEventListener('mouseleave', hideTooltip);

    // =========================================================
    // 2. 一月 vs 十二月 聲量對照互動折線圖（使用 Flourish 30996113 原始數據）
    // =========================================================
    const cSvg = document.getElementById('compare-line-svg');
    const cTooltip = document.getElementById('compare-tooltip');
    const cttDay = document.getElementById('ctt-day');
    const cttJanVal = document.getElementById('ctt-jan-val');
    const cttDecVal = document.getElementById('ctt-dec-val');
    const cttNote = document.getElementById('ctt-note');
    const cttMedia = document.getElementById('ctt-media');
    const cWrap = document.getElementById('compare-svg-wrap');

    if (cSvg) {
        const COMPARE_DATA = [
            { day: 1, jan: 1929, dec: 1671 },
            { day: 2, jan: 3155, dec: 1974 },
            { day: 3, jan: 3286, dec: 4832 },
            { day: 4, jan: 2962, dec: 5659 },
            { day: 5, jan: 3678, dec: 2957 },
            { day: 6, jan: 3106, dec: 2402 },
            { day: 7, jan: 2899, dec: 2598 },
            { day: 8, jan: 2639, dec: 2077 },
            { day: 9, jan: 2066, dec: 3775 },
            { day: 10, jan: 2821, dec: 5035 },
            { day: 11, jan: 2746, dec: 3295 },
            { day: 12, jan: 2570, dec: 2886 },
            { day: 13, jan: 2682, dec: 2173 },
            { day: 14, jan: 1502, dec: 1486 },
            { day: 15, jan: 5609, dec: 2370 },
            { day: 16, jan: 96099, dec: 3431 },
            { day: 17, jan: 156671, dec: 3265 },
            { day: 18, jan: 85250, dec: 2758 },
            { day: 19, jan: 39558, dec: 17663 },
            { day: 20, jan: null, dec: 48729 },
            { day: 21, jan: 17971, dec: 23563 },
            { day: 22, jan: 8060, dec: 28052 },
            { day: 23, jan: 5523, dec: 33258 },
            { day: 24, jan: 3720, dec: 50928 },
            { day: 25, jan: 3148, dec: null },
            { day: 26, jan: 1797, dec: 26683 },
            { day: 27, jan: 1897, dec: 17946 },
            { day: 28, jan: 2585, dec: 8970 },
            { day: 29, jan: 1760, dec: 5774 },
            { day: 30, jan: 1329, dec: 4318 },
            { day: 31, jan: 1063, dec: 6508 }
        ];

        const CW = 640;
        const CH = 370;
        const CPAD = { top: 48, right: 24, bottom: 44, left: 66 };
        const cPlotW = CW - CPAD.left - CPAD.right;
        const cPlotH = CH - CPAD.top - CPAD.bottom;
        const cMax = 180000;

        const cxOf = (day) => CPAD.left + ((day - 1) / 30) * cPlotW;
        const cyOf = (v) => CPAD.top + cPlotH - (v / cMax) * cPlotH;

        // 漸層填充
        const cDefs = el('defs');
        const gJan = el('linearGradient', { id: 'janAreaGrad', x1: '0', y1: '0', x2: '0', y2: '1' });
        gJan.appendChild(el('stop', { offset: '0%', 'stop-color': '#d4b483', 'stop-opacity': '0.26' }));
        gJan.appendChild(el('stop', { offset: '100%', 'stop-color': '#d4b483', 'stop-opacity': '0.01' }));
        const gDec = el('linearGradient', { id: 'decAreaGrad', x1: '0', y1: '0', x2: '0', y2: '1' });
        gDec.appendChild(el('stop', { offset: '0%', 'stop-color': '#d95f56', 'stop-opacity': '0.26' }));
        gDec.appendChild(el('stop', { offset: '100%', 'stop-color': '#d95f56', 'stop-opacity': '0.01' }));
        cDefs.appendChild(gJan);
        cDefs.appendChild(gDec);
        cSvg.appendChild(cDefs);

        // Y 軸格線
        [0, 50000, 100000, 150000].forEach((tick) => {
            const y = cyOf(tick);
            cSvg.appendChild(el('line', { x1: CPAD.left, y1: y, x2: CW - CPAD.right, y2: y, class: 'chart-grid-line' }));
            const txt = el('text', { x: CPAD.left - 10, y: y + 4, 'text-anchor': 'end', class: 'chart-axis-text' });
            txt.textContent = tick.toLocaleString('en-US');
            cSvg.appendChild(txt);
        });

        // X 軸日期刻度
        [1, 5, 10, 15, 20, 25, 31].forEach((d) => {
            const txt = el('text', { x: cxOf(d), y: CH - 14, 'text-anchor': 'middle', class: 'chart-axis-text' });
            txt.textContent = `${d}日`;
            cSvg.appendChild(txt);
        });

        function buildSeriesPath(key) {
            const valid = COMPARE_DATA.filter((row) => row[key] !== null);
            const line = valid.map((row, idx) => `${idx === 0 ? 'M' : 'L'} ${cxOf(row.day).toFixed(1)} ${cyOf(row[key]).toFixed(1)}`).join(' ');
            const area = `${line} L ${cxOf(valid[valid.length - 1].day).toFixed(1)} ${cyOf(0).toFixed(1)} L ${cxOf(valid[0].day).toFixed(1)} ${cyOf(0).toFixed(1)} Z`;
            return { line, area };
        }

        const janPath = buildSeriesPath('jan');
        const decPath = buildSeriesPath('dec');

        cSvg.appendChild(el('path', { d: janPath.area, fill: 'url(#janAreaGrad)' }));
        cSvg.appendChild(el('path', { d: decPath.area, fill: 'url(#decAreaGrad)' }));
        cSvg.appendChild(el('path', { d: janPath.line, class: 'compare-line-jan' }));
        cSvg.appendChild(el('path', { d: decPath.line, class: 'compare-line-dec' }));

        // 三大高峰圓點標記（不固定顯示文字，滑鼠移至該日再於懸浮框顯示事件說明）
        const PEAK_NOTES = {
            17: '1/17 執行死刑隔天（年度最高峰）',
            20: '12/20 捷運隨機攻擊隔天',
            24: '12/23 廢死聯盟發布臉書貼文隔天'
        };

        const THREE_PEAKS = [
            { day: 17, val: 156671, color: '#d4b483' },
            { day: 20, val: 48729, color: '#d95f56' },
            { day: 24, val: 50928, color: '#d95f56' }
        ];

        THREE_PEAKS.forEach((pk) => {
            const px = cxOf(pk.day);
            const py = cyOf(pk.val);
            cSvg.appendChild(el('circle', { cx: px, cy: py, r: 5, fill: pk.color, stroke: '#ffffff', 'stroke-width': 1.8 }));
        });

        // 互動準線與雙點
        const cCross = el('line', { x1: 0, y1: CPAD.top, x2: 0, y2: cyOf(0), class: 'chart-crosshair', opacity: '0' });
        const cDotJan = el('circle', { cx: 0, cy: 0, r: 5, fill: '#06080b', stroke: '#d4b483', 'stroke-width': 2.4, opacity: '0' });
        const cDotDec = el('circle', { cx: 0, cy: 0, r: 5, fill: '#06080b', stroke: '#d95f56', 'stroke-width': 2.4, opacity: '0' });
        cSvg.appendChild(cCross);
        cSvg.appendChild(cDotJan);
        cSvg.appendChild(cDotDec);

        const cHit = el('rect', {
            x: CPAD.left,
            y: CPAD.top,
            width: cPlotW,
            height: cPlotH,
            fill: 'transparent',
            style: 'cursor: crosshair;'
        });
        cSvg.appendChild(cHit);

        function showCompareDay(idx) {
            const row = COMPARE_DATA[idx];
            if (!row) return;
            const px = cxOf(row.day);

            cCross.setAttribute('x1', px);
            cCross.setAttribute('x2', px);
            cCross.setAttribute('opacity', '1');

            if (row.jan !== null) {
                cDotJan.setAttribute('cx', px);
                cDotJan.setAttribute('cy', cyOf(row.jan));
                cDotJan.setAttribute('opacity', '1');
            } else {
                cDotJan.setAttribute('opacity', '0');
            }

            if (row.dec !== null) {
                cDotDec.setAttribute('cx', px);
                cDotDec.setAttribute('cy', cyOf(row.dec));
                cDotDec.setAttribute('opacity', '1');
            } else {
                cDotDec.setAttribute('opacity', '0');
            }

            if (cTooltip && cttDay && cttJanVal && cttDecVal) {
                cttDay.textContent = `每月 ${row.day} 日`;
                cttJanVal.textContent = row.jan !== null ? `${row.jan.toLocaleString('en-US')} 則` : '—';
                cttDecVal.textContent = row.dec !== null ? `${row.dec.toLocaleString('en-US')} 則` : '—';
                if (cttNote) {
                    const noteText = PEAK_NOTES[row.day];
                    if (noteText) {
                        cttNote.textContent = noteText;
                        cttNote.classList.remove('hidden');
                    } else {
                        cttNote.classList.add('hidden');
                    }
                }

                if (cttMedia) {
                    const showMedia = row.day === 24;
                    cttMedia.classList.toggle('hidden', !showMedia);
                    cTooltip.classList.toggle('has-media', showMedia);
                }

                const pctX = (px / CW) * 100;
                cTooltip.style.left = `${Math.max(18, Math.min(82, pctX))}%`;
                cTooltip.classList.remove('hidden');
            }
        }

        function handleComparePointer(clientX) {
            const rect = cSvg.getBoundingClientRect();
            const svgX = ((clientX - rect.left) / rect.width) * CW;
            const ratio = Math.max(0, Math.min(1, (svgX - CPAD.left) / cPlotW));
            showCompareDay(Math.round(ratio * (COMPARE_DATA.length - 1)));
        }

        cHit.addEventListener('mousemove', (e) => handleComparePointer(e.clientX));
        cHit.addEventListener('touchmove', (e) => {
            if (e.touches[0]) handleComparePointer(e.touches[0].clientX);
        }, { passive: true });

        if (cWrap) {
            cWrap.addEventListener('mouseleave', () => {
                cCross.setAttribute('opacity', '0');
                cDotJan.setAttribute('opacity', '0');
                cDotDec.setAttribute('opacity', '0');
                if (cTooltip) {
                    cTooltip.classList.add('hidden');
                    cTooltip.classList.remove('has-media');
                }
            });
        }
    }

    // =========================================================
    // 3. 橫幅滾動式三大事件簡介控制器
    // =========================================================
    const bannerTrack = document.getElementById('events-banner-track');
    const stepPills = Array.from(document.querySelectorAll('.event-step-pill'));
    const prevBtn = document.getElementById('event-prev-btn');
    const nextBtn = document.getElementById('event-next-btn');

    if (bannerTrack && stepPills.length > 0) {
        let currentSlide = 0;
        const totalSlides = stepPills.length;

        function goToSlide(idx) {
            currentSlide = Math.max(0, Math.min(totalSlides - 1, idx));
            const slides = bannerTrack.querySelectorAll('.event-slide');
            if (slides[currentSlide]) {
                bannerTrack.scrollTo({
                    left: slides[currentSlide].offsetLeft,
                    behavior: 'smooth'
                });
            }
            stepPills.forEach((p, i) => p.classList.toggle('active', i === currentSlide));
        }

        stepPills.forEach((pill) => {
            pill.addEventListener('click', () => goToSlide(Number(pill.dataset.slide) || 0));
        });

        if (prevBtn) prevBtn.addEventListener('click', () => goToSlide(currentSlide - 1));
        if (nextBtn) nextBtn.addEventListener('click', () => goToSlide(currentSlide + 1));

        bannerTrack.addEventListener(
            'scroll',
            () => {
                const w = bannerTrack.clientWidth || 1;
                const idx = Math.round(bannerTrack.scrollLeft / w);
                if (idx !== currentSlide && idx >= 0 && idx < totalSlides) {
                    currentSlide = idx;
                    stepPills.forEach((p, i) => p.classList.toggle('active', i === currentSlide));
                }
            },
            { passive: true }
        );
    }

    // =========================================================
    // 4. 1月與12月前20名互動文字雲（支援跨月同關鍵字聯動高亮）
    // =========================================================
    const JAN_TOP20 = [
        { rank: 1, word: '死刑犯', score: 9855 },
        { rank: 2, word: '廢死聯盟', score: 8748 },
        { rank: 3, word: '黃麟凱', score: 7887 },
        { rank: 4, word: '廢死', score: 4796 },
        { rank: 5, word: '快訊', score: 3100 },
        { rank: 6, word: '火大開嗆', score: 2216 },
        { rank: 7, word: '死囚', score: 1380 },
        { rank: 8, word: '殺人', score: 1162 },
        { rank: 9, word: '家人', score: 1000 },
        { rank: 10, word: '人權', score: 835 },
        { rank: 11, word: '支持死刑', score: 649 },
        { rank: 12, word: '法務部', score: 625 },
        { rank: 13, word: '歐盟', score: 606 },
        { rank: 14, word: '生死門', score: 537 },
        { rank: 15, word: '槍下留人', score: 535 },
        { rank: 16, word: '最年輕', score: 520 },
        { rank: 17, word: '女友', score: 507 },
        { rank: 18, word: '廢除死刑', score: 504 },
        { rank: 19, word: '司法', score: 450 },
        { rank: 20, word: '死刑死刑死刑', score: 427 }
    ];

    const DEC_TOP20 = [
        { rank: 1, word: '死刑', score: 13640 },
        { rank: 2, word: '廢死', score: 6800 },
        { rank: 3, word: '廢死聯盟', score: 5922 },
        { rank: 4, word: '殺人', score: 3056 },
        { rank: 5, word: '張文', score: 1554 },
        { rank: 6, word: '法官', score: 1498 },
        { rank: 7, word: '死囚', score: 1342 },
        { rank: 8, word: '白冰冰', score: 1264 },
        { rank: 9, word: '啟示', score: 1146 },
        { rank: 10, word: '人權', score: 979 },
        { rank: 11, word: '法務部', score: 972 },
        { rank: 12, word: '王世堅', score: 903 },
        { rank: 13, word: '執行長', score: 811 },
        { rank: 14, word: '北捷', score: 771 },
        { rank: 15, word: '判死', score: 757 },
        { rank: 16, word: '監獄', score: 732 },
        { rank: 17, word: '家人', score: 698 },
        { rank: 18, word: '支持死刑', score: 697 },
        { rank: 19, word: '鄭捷', score: 588 },
        { rank: 20, word: '台灣啟示錄', score: 571 }
    ];

    // 視覺聚落排布順序（將高頻詞自然散落於中央，次高頻圍繞四周）
    const CLOUD_ORDER = [12, 7, 16, 3, 18, 1, 9, 14, 0, 5, 19, 2, 11, 4, 15, 6, 13, 8, 17, 10];

    const wcJanStage = document.getElementById('wc-stage-jan');
    const wcDecStage = document.getElementById('wc-stage-dec');
    const wcJanReadout = document.getElementById('wc-readout-jan');
    const wcDecReadout = document.getElementById('wc-readout-dec');

    function renderWordCloud(stageEl, readoutEl, items, palette) {
        if (!stageEl) return;
        const maxLog = Math.log(items[0].score);
        const minLog = Math.log(items[items.length - 1].score);
        const ordered = CLOUD_ORDER.map((i) => items[i]).filter(Boolean);

        stageEl.innerHTML = '';

        ordered.forEach((item) => {
            const ratio = (Math.log(item.score) - minLog) / (maxLog - minLog || 1);
            const sizeRem = 1.12 + ratio * 1.65; // 1.12rem ~ 2.77rem
            const colorIdx = item.rank <= 3 ? 0 : item.rank <= 8 ? 1 : item.rank <= 14 ? 2 : 3;

            const span = document.createElement('span');
            span.className = 'wc-word';
            span.setAttribute('role', 'listitem');
            span.dataset.word = item.word;
            span.textContent = item.word;
            span.style.fontSize = `${sizeRem.toFixed(2)}rem`;
            span.style.fontWeight = item.rank <= 4 ? '700' : item.rank <= 10 ? '600' : '400';
            span.style.color = palette[colorIdx];

            const activate = () => {
                highlightWordAcrossClouds(item.word);
                if (readoutEl) {
                    readoutEl.textContent = `#${item.rank} ${item.word} · 詞頻分數 ${item.score.toLocaleString('en-US')}`;
                }
            };

            span.addEventListener('mouseenter', activate);
            span.addEventListener('click', activate);
            stageEl.appendChild(span);
        });

        stageEl.addEventListener('mouseleave', resetWordClouds);
    }

    function highlightWordAcrossClouds(targetWord) {
        [wcJanStage, wcDecStage].forEach((stage) => {
            if (!stage) return;
            const words = Array.from(stage.querySelectorAll('.wc-word'));
            const hasMatch = words.some((w) => w.dataset.word === targetWord);
            stage.classList.toggle('has-active', hasMatch);
            words.forEach((w) => {
                w.classList.toggle('is-active', w.dataset.word === targetWord);
            });
        });

        const janMatch = JAN_TOP20.find((i) => i.word === targetWord);
        const decMatch = DEC_TOP20.find((i) => i.word === targetWord);
        if (wcJanReadout) {
            wcJanReadout.textContent = janMatch
                ? `#${janMatch.rank} ${janMatch.word} · 詞頻分數 ${janMatch.score.toLocaleString('en-US')}`
                : '1月未進前20名';
        }
        if (wcDecReadout) {
            wcDecReadout.textContent = decMatch
                ? `#${decMatch.rank} ${decMatch.word} · 詞頻分數 ${decMatch.score.toLocaleString('en-US')}`
                : '12月未進前20名';
        }
    }

    function resetWordClouds() {
        [wcJanStage, wcDecStage].forEach((stage) => {
            if (!stage) return;
            stage.classList.remove('has-active');
            stage.querySelectorAll('.wc-word').forEach((w) => w.classList.remove('is-active'));
        });
        if (wcJanReadout) wcJanReadout.textContent = '#1 死刑犯 · 9,855';
        if (wcDecReadout) wcDecReadout.textContent = '#1 死刑 · 13,640';
    }

    renderWordCloud(wcJanStage, wcJanReadout, JAN_TOP20, ['#e8cba0', '#d4b483', '#cbc6be', '#8d8a84']);
    renderWordCloud(wcDecStage, wcDecReadout, DEC_TOP20, ['#f08c84', '#d95f56', '#cbc6be', '#8d8a84']);

    // =========================================================
    // 5. 整合式網站排行互動圖表（勾選切換聲量數／互動數與子指標）
    // =========================================================
    const rankTitleEl = document.getElementById('rank-unified-title');
    const rankSubFiltersEl = document.getElementById('rank-sub-filters');
    const rankBarsEl = document.getElementById('rank-unified-bars');
    const rankModeBtns = Array.from(document.querySelectorAll('.rank-box-btn'));

    if (rankBarsEl && rankModeBtns.length > 0) {
        const RANK_CONFIG = {
            volume: {
                title: '網站排行 — 聲量數',
                metrics: [
                    { key: 'post', label: '主文數', dotClass: 'rdot-post', segClass: 'rseg-post' },
                    { key: 'reply', label: '總回文數', dotClass: 'rdot-reply', segClass: 'rseg-reply' }
                ],
                rows: [
                    { name: 'Facebook粉絲團', post: 22668, reply: 1236641 },
                    { name: 'Threads', post: 13850, reply: 371201 },
                    { name: 'Instagram', post: 3780, reply: 18458 },
                    { name: 'Facebook關鍵意見領袖', post: 2520, reply: 16036 },
                    { name: 'Facebook公開社團', post: 5030, reply: 9453 },
                    { name: 'Facebook不公開社團', post: 2480, reply: 11121 }
                ]
            },
            engagement: {
                title: '網站排行 — 互動數',
                metrics: [
                    { key: 'reply', label: '總回文數', dotClass: 'rdot-reply', segClass: 'rseg-reply' },
                    { key: 'like', label: '按讚/觀看數', dotClass: 'rdot-like', segClass: 'rseg-like' },
                    { key: 'share', label: '分享數', dotClass: 'rdot-share', segClass: 'rseg-share' }
                ],
                rows: [
                    { name: 'Facebook粉絲團', reply: 1236641, like: 7543359, share: 377572 },
                    { name: 'Threads', reply: 371201, like: 6823799, share: 248706 },
                    { name: 'Instagram', reply: 18458, like: 830268, share: 0 },
                    { name: 'Facebook關鍵意見領袖', reply: 16036, like: 325553, share: 27500 },
                    { name: 'Facebook公開社團', reply: 9453, like: 78286, share: 0 },
                    { name: 'Facebook不公開社團', reply: 11121, like: 54750, share: 0 }
                ]
            }
        };

        let currentRankMode = 'volume';

        function renderSubLegend() {
            const cfg = RANK_CONFIG[currentRankMode];
            rankSubFiltersEl.innerHTML = cfg.metrics
                .map((m) => `<span class="rank-static-leg"><i class="rleg-dot ${m.dotClass}"></i>${m.label}</span>`)
                .join('');
        }

        function renderRankBars() {
            const cfg = RANK_CONFIG[currentRankMode];
            if (rankTitleEl) rankTitleEl.textContent = cfg.title;

            const totals = cfg.rows.map((r) =>
                cfg.metrics.reduce((sum, m) => sum + (r[m.key] || 0), 0)
            );
            const maxTotal = Math.max(...totals, 1);

            rankBarsEl.innerHTML = '';
            cfg.rows.forEach((row, idx) => {
                const rowTotal = totals[idx];
                const rowEl = document.createElement('div');
                rowEl.className = 'rank-row';

                const segsHtml = cfg.metrics
                    .map((m) => {
                        const val = row[m.key] || 0;
                        const pct = maxTotal > 0 ? (val / maxTotal) * 100 : 0;
                        return `<span class="rseg ${m.segClass}" style="width: ${pct.toFixed(2)}%"></span>`;
                    })
                    .join('');

                rowEl.innerHTML = `
                    <div class="rank-meta">
                        <span class="rank-idx${idx < 3 ? ' top-idx' : ''}">0${idx + 1}</span>
                        <span class="rank-name">${row.name}</span>
                        <strong class="rank-val">${rowTotal.toLocaleString('en-US')}</strong>
                    </div>
                    <div class="rank-track">${segsHtml}</div>
                `;
                rankBarsEl.appendChild(rowEl);
            });
        }

        rankModeBtns.forEach((btn) => {
            btn.addEventListener('click', () => {
                const mode = btn.dataset.rankMode;
                if (!RANK_CONFIG[mode] || mode === currentRankMode) return;
                currentRankMode = mode;

                rankModeBtns.forEach((b) => {
                    const isAct = b === btn;
                    b.classList.toggle('active', isAct);
                    b.setAttribute('aria-selected', String(isAct));
                });

                renderSubLegend();
                renderRankBars();
            });
        });

        renderSubLegend();
        renderRankBars();
    }

    // =========================================================
    // 6. 傳播趨勢互動氣泡圖（1月區間／12月區間切換）
    // =========================================================
    const bSvg = document.getElementById('bubble-trend-svg');
    const bTooltip = document.getElementById('bubble-tooltip');
    const bttPeriod = document.getElementById('btt-period');
    const bttName = document.getElementById('btt-name');
    const bttMeta = document.getElementById('btt-meta');
    const bubbleModeBtns = Array.from(document.querySelectorAll('.bubble-mode-btn'));

    if (bSvg && bubbleModeBtns.length > 0) {
        const CAT_COLORS = {
            media: { fill: 'rgba(223, 184, 120, 0.56)', stroke: '#f0cf95', label: '新聞媒體' },
            taedp: { fill: 'rgba(229, 86, 77, 0.68)', stroke: '#ff7a72', label: '廢死聯盟' },
            kol: { fill: 'rgba(95, 162, 230, 0.58)', stroke: '#84beff', label: '政治人物/黨派' },
            community: { fill: 'rgba(184, 146, 224, 0.54)', stroke: '#d2b2f5', label: '社群／Threads' }
        };

        const BUBBLE_DATA = {
            jan: {
                periods: ['12/20–12/26', '12/27–01/02', '01/03–01/09', '01/10–01/16'],
                cols: [
                    [
                        { rank: 1, name: '羅智強', cat: 'kol', r: 16 },
                        { rank: 2, name: '徐巧芯', cat: 'kol', r: 14 },
                        { rank: 3, name: 'ETtoday新聞雲', cat: 'media', r: 13 },
                        { rank: 4, name: 'TVBS 新聞', cat: 'media', r: 13 },
                        { rank: 5, name: '三立新聞', cat: 'media', r: 12 },
                        { rank: 6, name: 'udn.com 聯合新聞網', cat: 'media', r: 11 },
                        { rank: 7, name: 'Threads關鍵字搜尋', cat: 'community', r: 10 },
                        { rank: 8, name: '爆料公社', cat: 'community', r: 9 },
                        { rank: 9, name: '聯合報', cat: 'media', r: 9 },
                        { rank: 10, name: '東森新聞', cat: 'media', r: 8 }
                    ],
                    [
                        { rank: 1, name: 'TVBS 新聞', cat: 'media', r: 11 },
                        { rank: 2, name: 'ETtoday新聞雲', cat: 'media', r: 10 },
                        { rank: 3, name: 'udn.com 聯合新聞網', cat: 'media', r: 8 },
                        { rank: 4, name: '三立新聞', cat: 'media', r: 7 },
                        { rank: 5, name: '聯合報', cat: 'media', r: 7 },
                        { rank: 6, name: 'Threads關鍵字搜尋', cat: 'community', r: 6 },
                        { rank: 7, name: '中天新聞', cat: 'media', r: 6 },
                        { rank: 8, name: '東森新聞', cat: 'media', r: 6 },
                        { rank: 9, name: '民視新聞', cat: 'media', r: 5 },
                        { rank: 10, name: '台灣民眾黨', cat: 'kol', r: 4 }
                    ],
                    [
                        { rank: 1, name: 'TVBS 新聞', cat: 'media', r: 12 },
                        { rank: 2, name: 'ETtoday新聞雲', cat: 'media', r: 10 },
                        { rank: 3, name: '台灣民眾黨', cat: 'kol', r: 8 },
                        { rank: 4, name: 'udn.com 聯合新聞網', cat: 'media', r: 8 },
                        { rank: 5, name: '三立新聞', cat: 'media', r: 7 },
                        { rank: 6, name: 'Threads關鍵字搜尋', cat: 'community', r: 7 },
                        { rank: 7, name: '東森新聞', cat: 'media', r: 7 },
                        { rank: 8, name: '中天新聞', cat: 'media', r: 6 },
                        { rank: 9, name: '聯合報', cat: 'media', r: 6 },
                        { rank: 10, name: 'FB粉絲團', cat: 'community', r: 5 }
                    ],
                    [
                        { rank: 1, name: 'TVBS 新聞', cat: 'media', r: 28 },
                        { rank: 2, name: 'ETtoday新聞雲', cat: 'media', r: 25 },
                        { rank: 3, name: '東森新聞', cat: 'media', r: 23 },
                        { rank: 4, name: '中時新聞網', cat: 'media', r: 19 },
                        { rank: 5, name: '三立新聞', cat: 'media', r: 18 },
                        { rank: 6, name: '台灣廢除死刑推動聯盟 TAEDP', cat: 'taedp', r: 17 },
                        { rank: 7, name: 'udn.com 聯合新聞網', cat: 'media', r: 16 },
                        { rank: 8, name: '民視新聞', cat: 'media', r: 16 },
                        { rank: 9, name: '新聞龍捲風', cat: 'media', r: 15 },
                        { rank: 10, name: '中天新聞', cat: 'media', r: 14 }
                    ]
                ]
            },
            dec: {
                periods: ['11/22–11/28', '11/29–12/05', '12/06–12/12', '12/13–12/19'],
                cols: [
                    [
                        { rank: 1, name: 'TVBS 新聞', cat: 'media', r: 26 },
                        { rank: 2, name: 'Threads關鍵字搜尋', cat: 'community', r: 17 },
                        { rank: 3, name: 'ETtoday新聞雲', cat: 'media', r: 15 },
                        { rank: 4, name: '東森新聞', cat: 'media', r: 14 },
                        { rank: 5, name: 'Basketball top5', cat: 'community', r: 10 },
                        { rank: 6, name: '東森財經', cat: 'media', r: 10 },
                        { rank: 7, name: '中天新聞', cat: 'media', r: 7 },
                        { rank: 8, name: '中時新聞網', cat: 'media', r: 6 },
                        { rank: 9, name: '即新聞', cat: 'media', r: 6 },
                        { rank: 10, name: 'FB粉絲團', cat: 'community', r: 4 }
                    ],
                    [
                        { rank: 1, name: 'ETtoday新聞雲', cat: 'media', r: 27 },
                        { rank: 2, name: 'TVBS 新聞', cat: 'media', r: 20 },
                        { rank: 3, name: '中天新聞', cat: 'media', r: 19 },
                        { rank: 4, name: 'udn.com 聯合新聞網', cat: 'media', r: 17 },
                        { rank: 5, name: 'Threads關鍵字搜尋', cat: 'community', r: 16 },
                        { rank: 6, name: '東森新聞', cat: 'media', r: 14 },
                        { rank: 7, name: '中時新聞網', cat: 'media', r: 13 },
                        { rank: 8, name: '香港01', cat: 'media', r: 12 },
                        { rank: 9, name: '三立新聞', cat: 'media', r: 11 },
                        { rank: 10, name: '東森財經', cat: 'media', r: 10 }
                    ],
                    [
                        { rank: 1, name: 'ETtoday新聞雲', cat: 'media', r: 21 },
                        { rank: 2, name: 'TVBS 新聞', cat: 'media', r: 19 },
                        { rank: 3, name: '東森新聞', cat: 'media', r: 18 },
                        { rank: 4, name: 'udn.com 聯合新聞網', cat: 'media', r: 16 },
                        { rank: 5, name: 'Threads關鍵字搜尋', cat: 'community', r: 15 },
                        { rank: 6, name: '三立新聞', cat: 'media', r: 13 },
                        { rank: 7, name: '中天新聞', cat: 'media', r: 11 },
                        { rank: 8, name: '中時新聞網', cat: 'media', r: 11 },
                        { rank: 9, name: '聯合報', cat: 'media', r: 10 },
                        { rank: 10, name: '台灣廢除死刑推動聯盟 TAEDP', cat: 'taedp', r: 9 }
                    ],
                    [
                        { rank: 1, name: '東森新聞', cat: 'media', r: 28 },
                        { rank: 2, name: 'TVBS 新聞', cat: 'media', r: 24 },
                        { rank: 3, name: '三立新聞', cat: 'media', r: 21 },
                        { rank: 4, name: 'ETtoday新聞雲', cat: 'media', r: 20 },
                        { rank: 5, name: '中天新聞', cat: 'media', r: 16 },
                        { rank: 6, name: '爆料公社', cat: 'community', r: 14 },
                        { rank: 7, name: 'udn.com 聯合新聞網', cat: 'media', r: 14 },
                        { rank: 8, name: '苗博雅 MiaoPoya', cat: 'kol', r: 13 },
                        { rank: 9, name: '中時新聞網', cat: 'media', r: 12 },
                        { rank: 10, name: '東森財經', cat: 'media', r: 11 }
                    ]
                ]
            }
        };

        let currentBubbleMode = 'jan';

        function renderBubbleChart() {
            const cfg = BUBBLE_DATA[currentBubbleMode];
            const BW = 500;
            const BH = 400;
            const BPAD = { top: 14, right: 10, bottom: 26, left: 24 };
            const bPlotW = BW - BPAD.left - BPAD.right;
            const bPlotH = BH - BPAD.top - BPAD.bottom;

            bSvg.innerHTML = '';

            // 1~10 排名橫線
            for (let r = 1; r <= 10; r++) {
                const y = BPAD.top + ((r - 0.5) / 10) * bPlotH;
                bSvg.appendChild(el('line', { x1: BPAD.left, y1: y, x2: BW - BPAD.right, y2: y, class: 'chart-grid-line' }));
                const lbl = el('text', { x: BPAD.left - 12, y: y + 4, 'text-anchor': 'end', class: 'chart-axis-text' });
                lbl.textContent = String(r);
                bSvg.appendChild(lbl);
            }

            // 4 個時間區間 X 軸與氣泡
            cfg.periods.forEach((period, colIdx) => {
                const x = BPAD.left + ((colIdx + 0.5) / cfg.periods.length) * bPlotW;
                const xLbl = el('text', { x, y: BH - 12, 'text-anchor': 'middle', class: 'chart-axis-text' });
                xLbl.textContent = period;
                bSvg.appendChild(xLbl);

                const colItems = cfg.cols[colIdx] || [];
                colItems.forEach((item) => {
                    const y = BPAD.top + ((item.rank - 0.5) / 10) * bPlotH;
                    const style = CAT_COLORS[item.cat] || CAT_COLORS.media;

                    const c = el('circle', {
                        cx: x,
                        cy: y,
                        r: (item.r * 1.36).toFixed(1),
                        fill: style.fill,
                        stroke: style.stroke,
                        'stroke-width': 1.5,
                        class: 'bubble-node'
                    });

                    const showBubbleTip = () => {
                        if (!bTooltip || !bttPeriod || !bttName || !bttMeta) return;
                        bttPeriod.textContent = `${period} · 排名 #${item.rank}`;
                        bttName.textContent = item.name;
                        bttMeta.textContent = style.label;
                        const pctX = (x / BW) * 100;
                        bTooltip.style.left = `${Math.max(18, Math.min(82, pctX))}%`;
                        bTooltip.classList.remove('hidden');
                    };

                    c.addEventListener('mouseenter', showBubbleTip);
                    c.addEventListener('click', showBubbleTip);
                    bSvg.appendChild(c);
                });
            });
        }

        const bWrap = document.getElementById('bubble-svg-wrap');
        if (bWrap) {
            bWrap.addEventListener('mouseleave', () => {
                if (bTooltip) bTooltip.classList.add('hidden');
            });
        }

        bubbleModeBtns.forEach((btn) => {
            btn.addEventListener('click', () => {
                const mode = btn.dataset.bubbleMode;
                if (!BUBBLE_DATA[mode] || mode === currentBubbleMode) return;
                currentBubbleMode = mode;
                bubbleModeBtns.forEach((b) => {
                    const isAct = b === btn;
                    b.classList.toggle('active', isAct);
                    b.setAttribute('aria-selected', String(isAct));
                });
                renderBubbleChart();
            });
        });

        renderBubbleChart();
    }

    // =========================================================
    // 7. 五大討論框架 3D 可翻面圖卡
    // =========================================================
    const flipCards = Array.from(document.querySelectorAll('.flip-card'));
    flipCards.forEach((card) => {
        const toggleFlip = () => {
            const flipped = card.classList.toggle('is-flipped');
            card.setAttribute('aria-pressed', String(flipped));
        };
        card.addEventListener('click', toggleFlip);
        card.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                toggleFlip();
            }
        });
    });

    // =========================================================
    // 8. 卡方分析：五大框架 × 情緒傾向 100% 堆疊長條圖
    // =========================================================
    const chiList = document.getElementById('chi-bars-list');
    const chiWrap = document.getElementById('chi-bars-wrap');
    const chiTooltip = document.getElementById('chi-tooltip');
    const cttTitle = document.getElementById('ctt-title');
    const cttBody = document.getElementById('ctt-body');

    if (chiList) {
        const CHI_DATA = [
            { name: '政治', neg: 324, negPct: 63.28, neu: 173, neuPct: 33.79, pos: 15, posPct: 2.93, total: 512, share: 29.80 },
            { name: '復仇／情緒', neg: 497, negPct: 58.40, neu: 329, neuPct: 38.66, pos: 25, posPct: 2.94, total: 851, share: 49.53 },
            { name: '對政府的不信任', neg: 17, negPct: 56.67, neu: 13, neuPct: 43.33, pos: 0, posPct: 0.00, total: 30, share: 1.75 },
            { name: '死刑功能／量刑', neg: 114, negPct: 52.05, neu: 101, neuPct: 46.12, pos: 4, posPct: 1.83, total: 219, share: 12.75 },
            { name: '人權', neg: 51, negPct: 48.11, neu: 55, neuPct: 51.89, pos: 0, posPct: 0.00, total: 106, share: 6.17 }
        ];

        CHI_DATA.forEach((d) => {
            const row = document.createElement('div');
            row.className = 'chi-row';
            row.innerHTML = `
                <div class="chi-label">${d.name}</div>
                <div class="chi-track">
                    <div class="chi-seg seg-neg" data-sent="neg" style="width:${d.negPct}%">${d.negPct.toFixed(1)}%</div>
                    <div class="chi-seg seg-neu" data-sent="neu" style="width:${d.neuPct}%">${d.neuPct.toFixed(1)}%</div>
                    ${d.posPct > 0 ? `<div class="chi-seg seg-pos" data-sent="pos" style="width:${d.posPct}%"></div>` : ''}
                </div>
                <div class="chi-total"><strong>${d.total}</strong> 則 (${d.share.toFixed(1)}%)</div>
            `;

            const segMap = {
                neg: { label: '負面情緒', count: d.neg, pct: d.negPct },
                neu: { label: '中立情緒', count: d.neu, pct: d.neuPct },
                pos: { label: '正面情緒', count: d.pos, pct: d.posPct }
            };

            row.querySelectorAll('.chi-seg').forEach((seg) => {
                const info = segMap[seg.dataset.sent];
                if (!info) return;

                const showSegTip = (e) => {
                    if (!chiTooltip || !cttTitle || !cttBody || !chiWrap) return;
                    cttTitle.textContent = `${d.name} · ${info.label}`;
                    cttBody.innerHTML = `<strong>${info.count}</strong> 則（佔該框架 ${info.pct.toFixed(2)}%）`;
                    const rect = chiWrap.getBoundingClientRect();
                    const pctX = ((e.clientX - rect.left) / rect.width) * 100;
                    chiTooltip.style.left = `${Math.max(16, Math.min(84, pctX))}%`;
                    chiTooltip.classList.remove('hidden');
                };

                seg.addEventListener('mouseenter', showSegTip);
                seg.addEventListener('mousemove', showSegTip);
                seg.addEventListener('mouseleave', () => {
                    if (chiTooltip) chiTooltip.classList.add('hidden');
                });
            });

            chiList.appendChild(row);
        });

        if (chiWrap && chiTooltip) {
            chiWrap.addEventListener('mouseleave', () => {
                chiTooltip.classList.add('hidden');
            });
        }
    }
});
