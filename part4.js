// =========================================================
// 1. Strictly Grounded 2025 Adapted Cases Data (4 Cases)
// =========================================================
const CASES = [
    {
        id: 'case-1',
        code: '第 01 案',
        dateHint: '原型節點：2025 年 1 月 16 日（憲判 8 號後首例執行死刑）',
        trialType: '死刑定讞後之執行與程序審酌模擬',
        title: '十二年後的最終執行令',
        tag: '情殺母女 × 憲判後首例執行',
        charge: '強制性交殺人、殺人罪',
        defendantName: '被告 阿凱（化名）',
        quote: '「這件事過了十幾年，我知道自己罪無可赦……但律師與人權團體認為受刑能力評估與程序仍有爭議。」',
        baseTension: 76,
        avatar: { id: 'akai', shirt: '#36322f', inner: '#d6d3d1', hair: '#171412', skin: '#e6ba8a', skinShade: '#c69362', glasses: false, stubble: false, hairStyle: 'short' },
        dossier: {
            summary: '阿凱服役期間因不滿前女友追討債務，潛入女方住處先以繩索勒斃前女友母親，再性侵殺害前女友。全案早已三審死刑定讞，且目前無任何司法救濟程序進行中。',
            prosecution: [
                '手段殘忍奪走母女兩命，屬「最嚴重犯罪情節」。',
                '程序完備且無救濟進行中，家屬已苦等 12 年。'
            ],
            defense: [
                '人權團體呼籲憲判 8 號後應重新檢視所有死囚程序。',
                '質疑僅以既有就醫與健康量表評估受刑能力不夠嚴謹。'
            ],
            evidence: '在被害家屬漫長等待與受刑能力程序爭議之間，你會維持死刑，或主張改以無期徒刑等替代刑罰？'
        },
        realLabel: '2025.01.16 執行槍決伏法',
        realStory: '改編自「黃麟凱案」（2013 年犯案、2017 年最高法院判死定讞）。2025 年 1 月 16 日晚間 10 時 2 分由法務部長鄭銘謙簽准於台北看守所槍決，為賴清德總統任內及 113 年憲判字第 8 號後首例執行死刑。',
        realKey: '法務部列舉 4 項執行理由（最嚴重犯行、手段殘忍、符合最嚴密法律程序、無司法救濟進行中）；國際特赦組織與歐盟表達批評，監察院後續並就受刑能力評估程序提出糾正。',
        constNote: '憲判字第 8 號宣告死刑有條件合憲；行政機關依法執行，但受刑能力評估標準仍具程序爭議。',
        sources: [
            { org: '中央社', title: '死囚黃麟凱槍決伏法 法務部舉4執行理由：情節最嚴重犯行（2025/01/17）', url: 'https://www.cna.com.tw/news/asoc/202501170003.aspx' },
            { org: '中央社專題', title: '黃麟凱死刑執行 新聞專題', url: 'https://www.cna.com.tw/topic/newstopic/4660.aspx' },
            { org: '遠見雜誌', title: '台灣上次執行死刑是何時？歷任總統執行死刑與監察院糾正脈絡', url: 'https://www.gvm.com.tw/article/135531' }
        ],
        reactions: {
            death: { text: '法槌落下！被害家屬感嘆終於等來遲來的正義，但人權團體與國際組織隨即發聲抗議受刑能力評估程序。', tension: 56 },
            life:  { text: '你改以無期徒刑取代極刑。人權界肯定避免程序風險，但苦等 12 年的被害家屬與社會輿論強烈反彈。', tension: 88 },
            prison:{ text: '面對性侵殺害前女友並絞殺母親的重罪僅判有期徒刑，庭內外瞬間掀起劇烈憤怒。', tension: 97 },
            free:  { text: '全場錯愕！在犯行明確且早已定讞的案件中宣判無罪／緩刑，引發強烈社會震撼。', tension: 100 }
        }
    },
    {
        id: 'case-2',
        code: '第 02 案',
        dateHint: '原型節點：2025 年 2 月 6 日（最高法院無期徒刑定讞）',
        trialType: '一般合議庭（一審死刑上訴案）',
        title: '鐵皮汽修廠的深夜大火',
        tag: '多死縱火 × 自首減刑',
        charge: '殺害直系血親尊親屬、放火罪',
        defendantName: '被告 阿陳（化名）',
        quote: '「我當時真的氣昏頭了……警察一趕到現場，我就留在原地直接承認火是我放的。」',
        baseTension: 70,
        avatar: { id: 'achen', shirt: '#3f4f61', inner: '#e2e8f0', hair: '#1f1a17', skin: '#ecc08d', skinShade: '#cb9964', glasses: false, stubble: true, hairStyle: 'messy' },
        dossier: {
            summary: '阿陳因金錢與家務瑣事與家人爭執，晚間購買汽油在自家一樓鐵皮汽修店點燃機車，火勢數秒內吞噬二樓住家，造成 8 名親人罹難。警消抵達時，阿陳留在現場向員警坦承縱火。',
            prosecution: [
                '在易燃鐵皮屋縱火釀 8 名至親喪生，情節極度重大。',
                '一審已判死刑，部分罹難家屬無法接受減刑。'
            ],
            defense: [
                '警方尚未鎖定犯嫌前即主動坦承，符合刑法「自首」減刑。',
                '屬一時口角情緒失控，非長期預謀。'
            ],
            evidence: '造成 8 條人命喪生的重大縱火案，能否因符合法定「自首」要件而改判無期徒刑？'
        },
        realLabel: '2025.02.06 無期徒刑定讞',
        realStory: '改編自「新竹輪胎行縱火案」（陳彥翔案，2022 年 6 月 15 日案發、釀 8 死）。一審新竹地院判處死刑，二審高院認定符合「自首」減刑改判無期徒刑，2025 年 2 月 6 日最高法院駁回檢方上訴定讞。',
        realKey: '本案為 113 年憲判字第 8 號後，首件一審判死上訴二審宣判並定讞的案件，引發家屬不滿與自首減刑原則的熱議。',
        constNote: '憲判字第 8 號限縮死刑適用；當案件同時符合法定「自首減刑」要件時，實務上更難維持死刑。',
        sources: [
            { org: '中央社', title: '陳彥翔輪胎行縱火害死8家人 判處無期徒刑定讞（2025/02/06）', url: 'https://www.cna.com.tw/news/asoc/202502060189.aspx' }
        ],
        reactions: {
            death: { text: '法槌重落！部分罹難家屬點頭落淚，但辯護律師隨即聲明將以「未依法審酌自首減刑」提出上訴。', tension: 55 },
            life:  { text: '採信自首減刑改判無期徒刑，法界認為合乎法定減刑原則；但部分家屬痛心質疑「8 條人命還不夠嚴重嗎？」。', tension: 84 },
            prison:{ text: '庭內瞬間譁然！造成 8 名親人死亡的縱火案僅判有期徒刑，輿論壓力瞬間飆升。', tension: 96 },
            free:  { text: '全場震驚！在坦承縱火釀 8 死的明確事證下宣判無罪／緩刑，檢方立即聲明上訴。', tension: 100 }
        }
    },
    {
        id: 'case-3',
        code: '第 03 案',
        dateHint: '原型節點：2025 年 3 月 10 日（一審判死 → 2026.06 撤銷發回）',
        trialType: '一般合議庭（為保護幼童證人改一般程序）',
        title: '隔音牆後的清晨刀影',
        tag: '無悔意殺雙親 × 精神鑑定程序',
        charge: '殺人罪（2 罪）',
        defendantName: '被告 老吳（化名）',
        quote: '「我騎機車被抓，我怎麼知道發生什麼事？我要行使緘默權，也不需要做什麼鑑定。」',
        baseTension: 75,
        avatar: { id: 'laowu', shirt: '#2b3544', inner: '#cbd5e1', hair: '#8d95a0', skin: '#dfa872', skinShade: '#b9824e', glasses: true, stubble: true, hairStyle: 'receding' },
        dossier: {
            summary: '老吳疑因不滿樓上鄰居製造噪音，清晨持刀闖入未關大門，當著兩名年幼子女面前殺害夫妻二人後逃逸棄衣。落網後全程否認犯行、行使緘默權；法院為保護幼童證人改採一般程序審理。',
            prosecution: [
                '當著兩名幼童面殘忍殺害父母，案後滅證且毫無悔意。',
                '血跡物證與幼童鑑定證詞吻合，請求合議庭一致決判死。'
            ],
            defense: [
                '行兇動機與預謀細節在卷證中仍有釐清空間。',
                '審理中未完成完整精神鑑定，恐未符憲判 8 號程序要求。'
            ],
            evidence: '手段殘忍且無悔意，但若未完成完整精神鑑定與動機釐清，是否能跨越憲判 8 號的死刑門檻？'
        },
        realLabel: '2025.03 一審判死 → 2026.06 撤銷發回',
        realStory: '改編自「高雄苓雅區鄰居夫妻命案」（吳龍滿案，2023 年 9 月 15 日案發）。2025 年 3 月 10 日高雄地院合議庭一致決判處 2 個死刑；二審維持後，2026 年 6 月 10 日最高法院撤銷發回高雄高分院更審。',
        realKey: '最高法院認為一審未認定動機、二審預謀認定與卷證不符，且「精神鑑定」須符合 113 年憲判字第 8 號要求，顯示程序完備度仍是最終關卡。',
        constNote: '依憲判字第 8 號，死刑須各級法院合議庭「一致決」，並須嚴格查明被告精神狀態，不得遺漏必要鑑定。',
        sources: [
            { org: '司法院', title: '高雄地方法院114年度重訴字第1號殺人案件宣判新聞稿（2025/03/10）', url: 'https://www.judicial.gov.tw/tw/cp-1888-1268123-b0703-1.html' },
            { org: '中央社', title: '高雄男疑因噪音殺鄰居夫妻 一審認定無教化可能一致決判死刑（2025/03/10）', url: 'https://www.cna.com.tw/news/asoc/202503100253.aspx' },
            { org: '中央社', title: '男因噪音持刀殺鄰居夫妻判死刑 最高法院撤銷發回（2026/06/10）', url: 'https://www.cna.com.tw/news/asoc/202606100245.aspx' }
        ],
        reactions: {
            death: { text: '合議庭重錘宣判死刑，社會輿論多數肯定；但法界提醒若未補足完整精神鑑定，上訴最高法院恐遭撤銷發回。', tension: 46 },
            life:  { text: '考量精神鑑定未完備而判無期徒刑，雖符合憲判審慎門檻，但旁聽席嘆息四起，輿論強烈質疑。', tension: 86 },
            prison:{ text: '當著兩名幼童面殺害雙親且否認犯行卻僅判有期徒刑，庭外立刻引發強烈抗議。', tension: 96 },
            free:  { text: '物證與幼童鑑定證詞明確卻宣判無罪／緩刑，檢方當庭表明必提上訴。', tension: 100 }
        }
    },
    {
        id: 'case-4',
        code: '第 04 案',
        dateHint: '原型節點：2025 年 9 月 16 日（國民法官制度上路首例判死）',
        trialType: '國民法官法庭（3 名職業法官＋6 名國民法官）',
        title: '國民法庭的第一道極刑門檻',
        tag: '國民法官首判死 × 祖孫三代滅門',
        charge: '殺人罪（2 罪）、故意對兒童犯殺人罪',
        defendantName: '被告 小明（化名）',
        quote: '「我當時被財務跟感情問題壓垮了……我承認殺害了岳母、太太和孩子，願意接受法庭審判。」',
        baseTension: 80,
        avatar: { id: 'xiaoming', shirt: '#383842', inner: '#e5e7eb', hair: '#1e1b22', skin: '#f0c492', skinShade: '#cfa06e', glasses: false, stubble: false, hairStyle: 'parted' },
        dossier: {
            summary: '小明因債務與家庭衝突，在住處先後勒死同住的岳母、妻子與年幼繼子共 3 人，犯後盜領盜刷岳母存款並逃往中部落網，偵審中曾供稱意圖加害其他親友。本案由 3 名職業法官與 6 名國民法官共同審理。',
            prosecution: [
                '預謀連續奪走祖孫三代 3 命（含幼童），再犯風險極高。',
                '符合最嚴重犯罪情節，建請國民法庭判處死刑。'
            ],
            defense: [
                '年紀尚輕並坦承犯行，成長背景與經濟壓力應予審酌。',
                '國民法庭判死須達 6 票以上，且 3 位職業法官須全數同意。'
            ],
            evidence: '當一般公民與職業法官共同面對極刑高門檻時，這起滅門案是否已達必須判死的程度？'
        },
        realLabel: '2025.09.16 國民法官一審判處 3 死刑',
        realStory: '改編自「新北三重祖孫三代滅門案」（張泓毅案，2024 年 5 月案發）。2025 年 9 月 16 日，新北地院國民法官法庭認定其預謀連續殺人、手段殘忍且暴力再犯風險高，判處 3 個死刑、褫奪公權終身（全案仍可上訴）。',
        realKey: '這是台灣自 2023 年國民法官制度上路以來首件做出死刑判決的案件，也反映國民法庭面對極端重案的量刑態度。',
        constNote: '國民法庭判死須同時滿足「總票數達 2/3（6 票）以上」、「3 位職業法官一致決」與「至少 3 位國民法官同意」。',
        sources: [
            { org: '中央社', title: '三重祖孫3代命案男殺妻子岳母繼子 國民法官判死成首例（2025/09/16）', url: 'https://www.cna.com.tw/news/asoc/202509160310.aspx' },
            { org: '公視新聞', title: '三重滅門案成國民法官首起判死案件 判決門檻為何？（2025/09/17）', url: 'https://news.pts.org.tw/article/770956' }
        ],
        reactions: {
            death: { text: '法槌重響！3 位職業法官與過半國民法官達成共識，寫下國民法庭判處死刑的指標先例；未來上訴仍須面對各審級一致決考驗。', tension: 44 },
            life:  { text: '國民法庭最終未跨越「職業法官一致決＋2/3 多數」門檻而判無期徒刑，社會再度熱議民意與司法的距離。', tension: 82 },
            prison:{ text: '連續奪走祖孫三代包含幼童性命卻僅判有期徒刑，國民法庭的公信力立刻承受巨大質疑。', tension: 96 },
            free:  { text: '在犯行明確且奪走三條人命下宣判無罪／緩刑，現場一片震驚與抗議。', tension: 100 }
        }
    }
];

const VERDICT_KEY_LABEL = {
    free: '無罪/緩刑',
    prison: '有期徒刑',
    life: '無期徒刑',
    death: '死刑'
};

const PROTEST_DB = {
    case1: {
        standard: '死刑',
        protests: {
            '無罪/緩刑': { role: '死者爸爸', quote: '一條繩子勒死我妻女，罪證確鑿關了十二年，你居然判無罪緩刑？我苦等十二年才盼一個公道，你現在叫我怎麼去墳前跟她們交代！' },
            '有期徒刑': { role: '憤怒網友', quote: '背了兩條人命只判有期徒刑？獄中考張街頭藝人證照就叫有教化可能、假釋放出來嗎？這根本是變相鼓勵犯罪，害了下一個無辜的人誰負責？' },
            '無期徒刑': { role: '立法委員', quote: '連這種性侵殺害母女、情節最嚴重的案子都不判死，還要全民用納稅錢養死刑犯一輩子？你們高高在上講假仁假義，根本是在逼人民走回以暴制暴！' }
        }
    },
    case2: {
        standard: '無期徒刑',
        protests: {
            '無罪/緩刑': { role: '死者家屬', quote: '一把火把八個至親活活燒成焦炭，連四個小小的孩子都沒放過，你竟然判無罪緩刑？你們開庭永遠高高在上，把那幾條痛苦死去的生命當成什麼？' },
            '有期徒刑': { role: '新聞留言網友', quote: '燒死八個人只判有期徒刑，平均一條命才關幾年？法官整天躲在象牙塔裡唱高調，只保障加害人的人權，被害家屬的眼淚到底算什麼？' },
            '死刑': { role: '廢死聯盟代表', quote: '被告在現場向員警哭喊自首，明確符合《刑法》第 62 條自首減刑要件，你卻無視法律門檻硬判死刑！殺錯無法回頭，這份違背程序正義的判決絕對會被撤銷！' }
        }
    },
    case3: {
        standard: '死刑',
        protests: {
            '無罪/緩刑': { role: '目擊幼童外公', quote: '兩個孫子親眼看著爸媽倒在血泊裡，兇手毫無悔意還要求幼童出庭作證，你居然判他無罪緩刑？這不是司法，這是在兩個孩子的心裡再捅一刀！' },
            '有期徒刑': { role: '社區鄰居', quote: '只因為嫌樓上吵就拿刀砍死鄰居夫妻，判有期徒刑等他放出來繼續當鄰居嗎？我們安分守己繳稅，不是為了每天活在隨時被砍的恐懼裡！' },
            '無期徒刑': { role: '公訴檢察官', quote: '本案當著幼童面殘殺雙親、犯後毫無悔意，連精神鑑定都確認無教化可能，完全符合憲判字第 8 號的最嚴格門檻！連這都不判死，台灣還有哪件案子能判死刑？' }
        }
    },
    case4: {
        standard: '死刑',
        protests: {
            '無罪/緩刑': { role: '死者二姊', quote: '我妹妹、媽媽跟才三歲的外甥全被他勒死，逃亡時還盜刷我媽的卡去升級交友軟體 VIP，你竟然判他無罪緩刑？這種冷血惡魔憑什麼不用償命！' },
            '有期徒刑': { role: '反廢死民眾', quote: '祖孫三代滅門只判有期徒刑，七折八扣假釋出來又是一條好漢！法律如果連三歲小孩都保護不了，大家只能自己買武器自保了！' },
            '無期徒刑': { role: '同庭國民法官', quote: '連三歲小孩都被他親手勒死，辯護律師還在拿精神鑑定喊『可教化、復歸社會』！我們國民法官一致認定罪無可赦，你卻不敢跟著判死，簡直把國民法庭當成演戲！' }
        }
    }
};

const state = {
    screen: 'start',
    caseIndex: 0,
    selectedType: 'life',
    prisonYears: 15,
    fileOpened: false,
    caseFileRead: CASES.map(() => false),
    verdictShown: false,
    history: [],
    wrongCount: 0,
    conflictLog: [],
    tension: CASES[0].baseTension,
    tensionAlert: false,
    soundEnabled: true
};

let audioCtx = null;
function getAudioCtx() {
    if (!state.soundEnabled) return null;
    if (!audioCtx) {
        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        if (AudioContextClass) audioCtx = new AudioContextClass();
    }
    if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume().catch(() => {});
    return audioCtx;
}

function playTickSound() {
    const ctx = getAudioCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(540, now);
    osc.frequency.exponentialRampToValueAtTime(220, now + 0.045);
    gain.gain.setValueAtTime(0.08, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.045);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.05);
}

function playPaperSound() {
    const ctx = getAudioCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    const bufferSize = Math.floor(ctx.sampleRate * 0.14);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / bufferSize);
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1650, now);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.14, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    noise.start(now);
}

function playGavelSound(verdictType) {
    const ctx = getAudioCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(190, now + 0.22);
    osc.frequency.exponentialRampToValueAtTime(50, now + 0.4);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.setValueAtTime(0.58, now + 0.22);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.44);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now + 0.22);
    osc.stop(now + 0.46);

    const bufLen = Math.floor(ctx.sampleRate * 0.09);
    const buf = ctx.createBuffer(1, bufLen, ctx.sampleRate);
    const ch = buf.getChannelData(0);
    for (let i = 0; i < bufLen; i++) ch[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufLen * 0.22));
    const crack = ctx.createBufferSource();
    crack.buffer = buf;
    const filt = ctx.createBiquadFilter();
    filt.type = 'bandpass';
    filt.frequency.setValueAtTime(980, now + 0.22);
    const cGain = ctx.createGain();
    cGain.gain.setValueAtTime(0.45, now + 0.22);
    crack.connect(filt);
    filt.connect(cGain);
    cGain.connect(ctx.destination);
    crack.start(now + 0.22);

    if (verdictType === 'death' || verdictType === 'life') {
        const freqs = verdictType === 'death' ? [130.81, 155.56, 196.0] : [146.83, 174.61, 220.0];
        freqs.forEach((f) => {
            const o = ctx.createOscillator();
            const g = ctx.createGain();
            o.type = 'triangle';
            o.frequency.setValueAtTime(f, now + 0.28);
            g.gain.setValueAtTime(0.001, now + 0.28);
            g.gain.linearRampToValueAtTime(0.06, now + 0.34);
            g.gain.exponentialRampToValueAtTime(0.001, now + 1.08);
            o.connect(g);
            g.connect(ctx.destination);
            o.start(now + 0.28);
            o.stop(now + 1.1);
        });
    }
}

function formatVerdict(type, years) {
    if (type === 'free') return '無罪 / 緩刑';
    if (type === 'prison') return `有期徒刑 ${years} 年`;
    if (type === 'life') return '無期徒刑';
    return '死刑';
}

function getVerdictBadgeClasses(type) {
    if (type === 'death') return 'bg-red-900/60 text-red-200 border border-red-500/60';
    if (type === 'life') return 'bg-indigo-900/60 text-indigo-200 border border-indigo-500/60';
    if (type === 'prison') return 'bg-amber-900/60 text-amber-200 border border-amber-500/60';
    return 'bg-emerald-900/60 text-emerald-200 border border-emerald-500/60';
}

function renderDefendantAvatar(avatar, mood) {
    const container = document.getElementById('defendant-avatar');
    const aura1 = document.getElementById('aura-stop-1');
    const aura2 = document.getElementById('aura-stop-2');

    if (mood === 'death') {
        container.setAttribute('class', 'animate-tremble');
        container.setAttribute('transform', 'translate(0, 6)');
        if (aura1 && aura2) { aura1.setAttribute('stop-color', '#991b1b'); aura1.setAttribute('stop-opacity', '0.32'); aura2.setAttribute('stop-color', '#000000'); aura2.setAttribute('stop-opacity', '0.45'); }
    } else if (mood === 'life') {
        container.setAttribute('class', '');
        container.setAttribute('transform', 'translate(0, 4)');
        if (aura1 && aura2) { aura1.setAttribute('stop-color', '#312e81'); aura1.setAttribute('stop-opacity', '0.26'); aura2.setAttribute('stop-color', '#000000'); aura2.setAttribute('stop-opacity', '0.32'); }
    } else if (mood === 'prison') {
        container.setAttribute('class', '');
        container.setAttribute('transform', 'translate(0, 2)');
        if (aura1 && aura2) { aura1.setAttribute('stop-color', '#92400e'); aura1.setAttribute('stop-opacity', '0.16'); aura2.setAttribute('stop-color', '#000000'); aura2.setAttribute('stop-opacity', '0.1'); }
    } else if (mood === 'free') {
        container.setAttribute('class', '');
        container.setAttribute('transform', 'translate(0, -1)');
        if (aura1 && aura2) { aura1.setAttribute('stop-color', '#10b981'); aura1.setAttribute('stop-opacity', '0.16'); aura2.setAttribute('stop-color', '#000000'); aura2.setAttribute('stop-opacity', '0'); }
    } else {
        container.setAttribute('class', '');
        container.setAttribute('transform', 'translate(0, 0)');
        if (aura1 && aura2) { aura1.setAttribute('stop-color', '#000000'); aura1.setAttribute('stop-opacity', '0'); aura2.setAttribute('stop-color', '#000000'); aura2.setAttribute('stop-opacity', '0'); }
    }

    const skinFill = mood === 'death' ? '#c9b8a9' : mood === 'life' ? '#d4c0ac' : avatar.skin;
    const skinShadow = mood === 'death' ? '#8f8380' : mood === 'life' ? '#a59283' : avatar.skinShade;

    let hairSvg = '';
    if (avatar.hairStyle === 'receding') {
        hairSvg = `<path d="M-26,-33 C-26,-52 -15,-58 -9,-54 C-5,-49 5,-49 9,-54 C15,-58 26,-52 26,-33 C22,-42 15,-45 11,-41 C4,-48 -4,-48 -11,-41 C-15,-45 -22,-42 -26,-33 Z" fill="${avatar.hair}" stroke="#334155" stroke-width="0.9" />`;
    } else if (avatar.hairStyle === 'messy') {
        hairSvg = `<path d="M-26,-30 C-28,-54 -14,-66 2,-64 C16,-65 28,-53 26,-30 L21,-43 L14,-37 L7,-47 L-1,-39 L-9,-48 L-16,-39 L-22,-44 Z" fill="${avatar.hair}" />`;
    } else if (avatar.hairStyle === 'parted') {
        hairSvg = `<path d="M-26,-30 C-27,-54 -12,-64 2,-63 C16,-63 27,-52 26,-30 C21,-45 9,-50 -4,-45 C-12,-42 -19,-39 -26,-30 Z" fill="${avatar.hair}" />`;
    } else {
        hairSvg = `<path d="M-25,-31 C-26,-55 -12,-63 0,-63 C12,-63 26,-55 25,-31 C21,-45 12,-49 0,-49 C-12,-49 -21,-45 -25,-31 Z" fill="${avatar.hair}" />`;
    }

    let eyesAndMouth = '';
    if (mood === 'death') {
        eyesAndMouth = `
            <ellipse cx="-11" cy="-26.5" rx="6.2" ry="5.6" fill="#f8fafc" stroke="#1c1917" stroke-width="1.3" />
            <ellipse cx="11" cy="-26.5" rx="6.2" ry="5.6" fill="#f8fafc" stroke="#1c1917" stroke-width="1.3" />
            <circle cx="-11" cy="-26.5" r="1.7" fill="#0c0a09" />
            <circle cx="11" cy="-26.5" r="1.7" fill="#0c0a09" />
            <path d="M-19,-32 L-12,-35 L-5,-39 M19,-32 L12,-35 L5,-39" fill="none" stroke="#1c1917" stroke-width="2.6" stroke-linecap="round" />
            <path d="M-11,-9 C-8,-15 8,-15 11,-9 C8,-3 -8,-3 -11,-9 Z" fill="#450a0a" stroke="#1c1917" stroke-width="1.4" />
        `;
    } else if (mood === 'life') {
        eyesAndMouth = `
            <ellipse cx="-11" cy="-26" rx="5.2" ry="3.8" fill="#e2e8f0" stroke="#1c1917" stroke-width="1.1" />
            <ellipse cx="11" cy="-26" rx="5.2" ry="3.8" fill="#e2e8f0" stroke="#1c1917" stroke-width="1.1" />
            <circle cx="-11" cy="-24.8" r="2.2" fill="#1c1917" />
            <circle cx="11" cy="-24.8" r="2.2" fill="#1c1917" />
            <path d="M-18,-33 L-5,-37 M18,-33 L5,-37" fill="none" stroke="#1c1917" stroke-width="2.3" stroke-linecap="round" />
            <path d="M-10,-8 Q0,-16 10,-8" fill="none" stroke="#3b261d" stroke-width="2.4" stroke-linecap="round" />
        `;
    } else if (mood === 'free') {
        eyesAndMouth = `
            <path d="M-16,-26 Q-11,-31 -6,-26 M6,-26 Q11,-31 16,-26" fill="none" stroke="#1c1917" stroke-width="2.3" stroke-linecap="round" />
            <path d="M-9,-12 Q0,-4 9,-12" fill="none" stroke="#451a03" stroke-width="2.3" stroke-linecap="round" />
        `;
    } else {
        eyesAndMouth = `
            <ellipse cx="-11" cy="-26.5" rx="5" ry="4" fill="#fafaf9" stroke="#1c1917" stroke-width="1.1" />
            <ellipse cx="11" cy="-26.5" rx="5" ry="4" fill="#fafaf9" stroke="#1c1917" stroke-width="1.1" />
            <circle cx="-11" cy="-26.2" r="2.5" fill="#1c1917" />
            <circle cx="11" cy="-26.2" r="2.5" fill="#1c1917" />
            <path d="M-17,-35 L-5,-34 M17,-35 L5,-34" fill="none" stroke="#1c1917" stroke-width="2.1" stroke-linecap="round" />
            <path d="M-7,-11 Q0,-10 7,-11" fill="none" stroke="#451a03" stroke-width="2.2" stroke-linecap="round" />
        `;
    }

    const glassesMarkup = avatar.glasses
        ? `<g><rect x="-20.5" y="-33" width="16.5" height="12" rx="2.5" fill="rgba(255,255,255,0.08)" stroke="#1e293b" stroke-width="1.9" /><rect x="4" y="-33" width="16.5" height="12" rx="2.5" fill="rgba(255,255,255,0.08)" stroke="#1e293b" stroke-width="1.9" /><line x1="-4" y1="-27.5" x2="4" y2="-27.5" stroke="#1e293b" stroke-width="1.8" /></g>`
        : '';

    container.innerHTML = `
        <path d="M-48,28 C-46,-2 -27,-11 0,-11 C27,-11 46,-2 48,28 Z" fill="${avatar.shirt}" stroke="#12100e" stroke-width="1.8" />
        <path d="M-13,-10 L0,14 L13,-10 Z" fill="${avatar.inner}" stroke="#292524" stroke-width="0.9" />
        <rect x="-8.5" y="-17" width="17" height="14" rx="4" fill="${skinFill}" />
        <ellipse cx="-24" cy="-26" rx="4.5" ry="7" fill="${skinFill}" stroke="#3b261d" stroke-width="1.3" />
        <ellipse cx="24" cy="-26" rx="4.5" ry="7" fill="${skinFill}" stroke="#3b261d" stroke-width="1.3" />
        <path d="M-24,-31 C-24,-51 -14,-58 0,-58 C14,-58 24,-51 24,-31 C24,-13 13,-1 0,-1 C-13,-1 -24,-13 -24,-31 Z" fill="${skinFill}" stroke="#2b1e16" stroke-width="1.8" />
        ${hairSvg}
        <path d="M0,-24 L-1.8,-17.5 Q0,-16 2.2,-17.2" fill="none" stroke="${skinShadow}" stroke-width="1.5" stroke-linecap="round" />
        ${eyesAndMouth}
        ${glassesMarkup}
    `;
}

function showToast(msg) {
    const toast = document.getElementById('toast');
    toast.textContent = msg;
    toast.classList.remove('hidden');
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => toast.classList.add('hidden'), 2400);
}

function renderAll() {
    const startEl = document.getElementById('screen-start');
    const courtEl = document.getElementById('screen-court');
    const summaryEl = document.getElementById('screen-summary');
    const topRestartBtn = document.getElementById('btn-restart-top');

    startEl.classList.toggle('hidden', state.screen !== 'start');
    courtEl.classList.toggle('hidden', state.screen !== 'court');
    courtEl.classList.toggle('flex', state.screen === 'court');
    summaryEl.classList.toggle('hidden', state.screen !== 'summary');
    summaryEl.classList.toggle('flex', state.screen === 'summary');
    topRestartBtn.classList.toggle('hidden', state.screen === 'start');

    document.getElementById('sound-icon').textContent = state.soundEnabled ? '🔊' : '🔇';
    document.getElementById('sound-label').textContent = state.soundEnabled ? '音效開' : '已靜音';

    if (state.screen === 'court') renderCourtroom();
    else if (state.screen === 'summary') renderSummary();
}

function renderCourtroom() {
    const c = CASES[state.caseIndex];
    document.getElementById('case-badge').textContent = `第 ${state.caseIndex + 1} / ${CASES.length} 案`;
    document.getElementById('case-title').textContent = c.title;
    document.getElementById('case-date-hint').textContent = c.dateHint;
    document.getElementById('case-tag').textContent = c.tag;
    document.getElementById('defendant-name').textContent = c.defendantName;
    document.getElementById('defendant-charge').textContent = c.charge;
    document.getElementById('defendant-quote').textContent = c.quote;
    document.getElementById('rail-label').textContent = state.caseIndex === 3 ? '國民法庭被告席' : '被告席';

    const isRead = state.caseFileRead[state.caseIndex];
    const readPill = document.getElementById('file-read-pill');
    const fileDot = document.getElementById('file-dot');
    if (isRead) {
        readPill.textContent = '✓ 已閱卷';
        readPill.className = 'text-xs px-2.5 py-1 rounded-full bg-emerald-950/80 text-emerald-300 border border-emerald-700/60';
        fileDot.classList.add('hidden');
    } else {
        readPill.textContent = '建議先閱卷';
        readPill.className = 'text-xs px-2.5 py-1 rounded-full bg-amber-950/70 text-amber-300 border border-amber-700/50';
        fileDot.classList.remove('hidden');
    }

    document.getElementById('progress-dots').innerHTML = CASES.map((_, idx) => {
        if (idx < state.history.length) return '<span class="w-2.5 h-2.5 rounded-full bg-emerald-400"></span>';
        if (idx === state.caseIndex) return '<span class="w-3 h-3 rounded-full bg-amber-400 ring-2 ring-amber-400/40"></span>';
        return '<span class="w-2.5 h-2.5 rounded-full bg-stone-700"></span>';
    }).join('');

    const tension = state.tension;
    const tensionBar = document.getElementById('tension-bar');
    const tensionVal = document.getElementById('tension-value');
    tensionBar.style.width = `${tension}%`;
    if (state.tensionAlert) {
        tensionBar.className = 'h-full transition-all duration-500 rounded-full tension-alert';
        tensionVal.className = 'text-xs font-mono font-bold text-red-400 w-9 text-right animate-pulse';
    } else {
        tensionBar.className = `h-full transition-all duration-500 rounded-full ${tension >= 85 ? 'bg-red-500' : tension >= 65 ? 'bg-amber-500' : 'bg-emerald-500'}`;
        tensionVal.className = 'text-xs font-mono font-bold text-amber-300 w-9 text-right';
    }
    tensionVal.textContent = `${tension}%`;

    renderDefendantAvatar(c.avatar, !state.verdictShown ? 'neutral' : state.selectedType);

    document.getElementById('panel-controls').classList.toggle('hidden', state.verdictShown);
    document.getElementById('panel-result').classList.toggle('hidden', !state.verdictShown);
    document.getElementById('court-stage-wrapper').classList.toggle('verdict-mode', state.verdictShown);

    const stampEl = document.getElementById('verdict-stamp');
    const stampText = document.getElementById('verdict-stamp-text');
    if (state.verdictShown) {
        stampEl.classList.remove('hidden');
        stampText.textContent = formatVerdict(state.selectedType, state.prisonYears);
    } else {
        stampEl.classList.add('hidden');
    }

    document.querySelectorAll('.verdict-choice').forEach((btn) => {
        const active = btn.getAttribute('data-verdict') === state.selectedType;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    const stepper = document.getElementById('prison-stepper');
    stepper.classList.toggle('hidden', state.selectedType !== 'prison');
    stepper.classList.toggle('flex', state.selectedType === 'prison');
    document.getElementById('prison-years-display').textContent = state.prisonYears;
    document.getElementById('selected-preview').textContent = formatVerdict(state.selectedType, state.prisonYears);

    if (state.verdictShown) {
        const playerPill = document.getElementById('result-player-pill');
        playerPill.textContent = formatVerdict(state.selectedType, state.prisonYears);
        playerPill.className = `px-2.5 py-0.5 rounded-full text-xs font-bold ${getVerdictBadgeClasses(state.selectedType)}`;
        document.getElementById('result-reaction').textContent = c.reactions[state.selectedType].text;
        document.getElementById('result-const-note').textContent = c.constNote;
        document.getElementById('result-real-pill').textContent = c.realLabel;
        document.getElementById('result-real-story').textContent = c.realStory;
        document.getElementById('result-real-key').textContent = c.realKey;
        document.getElementById('result-source-mini').innerHTML =
            '<span class="font-semibold text-stone-300">參考來源：</span>' +
            c.sources.map((s) => `<a href="${s.url}" target="_blank" rel="noopener noreferrer">${s.org}</a>`).join('・');
        const nextLabel = document.getElementById('btn-next-label') || document.getElementById('btn-next');
        nextLabel.textContent =
            state.caseIndex === CASES.length - 1 ? '查看量刑總結與資料來源 →' : '進入下一案 →';
    }
}

function renderDossierModal() {
    const modal = document.getElementById('modal-dossier');
    modal.classList.toggle('hidden', !state.fileOpened);
    if (!state.fileOpened) return;
    const c = CASES[state.caseIndex];
    document.getElementById('dossier-title').textContent = `${c.code}｜${c.title}`;
    document.getElementById('dossier-trial-type').textContent = c.trialType;
    document.getElementById('dossier-date-hint').textContent = c.dateHint;
    document.getElementById('dossier-summary').textContent = c.dossier.summary;
    document.getElementById('dossier-prosecution').innerHTML = c.dossier.prosecution.map((item) => `<li>${item}</li>`).join('');
    document.getElementById('dossier-defense').innerHTML = c.dossier.defense.map((item) => `<li>${item}</li>`).join('');
    document.getElementById('dossier-evidence').textContent = c.dossier.evidence;
}

function renderSummary() {
    const deathCount = state.history.filter((h) => h.type === 'death').length;
    const lifeCount = state.history.filter((h) => h.type === 'life').length;
    const otherCount = state.history.length - deathCount - lifeCount;
    const readPct = Math.round((state.caseFileRead.filter(Boolean).length / CASES.length) * 100);

    document.getElementById('stat-death').textContent = deathCount;
    document.getElementById('stat-life').textContent = lifeCount;
    document.getElementById('stat-other').textContent = otherCount;
    document.getElementById('stat-read').textContent = `${readPct}%`;

    let archetype = '折衷衡平型法官';
    let desc = '你在重大犯罪的應報正義與憲法程序門檻之間反覆權衡，會依據自首、鑑定或情節差異作出不同選擇，正呼應當前台灣司法最核心的拉扯。';
    if (deathCount >= 3) {
        archetype = '嚴懲應報型法官';
        desc = '面對造成重大傷亡或殘忍手段的案件，你傾向以最嚴厲的極刑回應被害家屬與社會期待；但在 113 年憲判字第 8 號設下一致決與精神鑑定等門檻後，這類判決在審級與執行階段將面臨極高檢視。';
    } else if (deathCount === 0 && lifeCount >= 2) {
        archetype = '極刑慎用・程序優先型法官';
        desc = '你高度重視憲判字第 8 號劃下的嚴格門檻與法定減刑／鑑定因子，寧可以無期徒刑長期隔離社會，也不輕易跨越不可回復的極刑紅線。';
    } else if (otherCount >= 2) {
        archetype = '教化與寬宥傾向型法官';
        desc = '你傾向給予被告較大的改過或減刑空間，這在重視人權與更生理念的立場下具指標意義，但在台灣現行社會氛圍中往往也會承受最高的輿論壓力。';
    }

    const dinoBadge = document.getElementById('summary-dino-badge');
    if (state.wrongCount >= 3) {
        archetype = '恐龍法官';
        desc = `你在 ${CASES.length} 件案件中有 ${state.wrongCount} 案與基準判決落差過大，引發強烈庭外抗議與輿論風暴（最終輿論張力 ${state.tension}%），正式解鎖隱藏稱號「恐龍法官」。`;
        dinoBadge.classList.remove('hidden');
    } else {
        dinoBadge.classList.add('hidden');
    }
    document.getElementById('summary-archetype').textContent = archetype;
    document.getElementById('summary-desc').textContent = desc;
    document.getElementById('summary-wrong-badge').textContent = `失誤 ${state.wrongCount} 次｜張力 ${state.tension}%`;

    const conflictList = document.getElementById('summary-conflict-list');
    if (state.conflictLog.length === 0) {
        conflictList.innerHTML = '<div class="rounded-xl bg-emerald-950/40 border border-emerald-700/40 px-4 py-3 text-emerald-200 text-xs">四案判決皆符合基準判決，未觸發庭外利益關係人抗議。</div>';
    } else {
        conflictList.innerHTML = state.conflictLog.map((item) => `
            <div class="rounded-xl bg-red-950/30 border border-red-900/50 px-4 py-3">
                <div class="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                    <span class="font-bold text-stone-100 text-xs">${item.caseIndex + 1}. ${item.caseTitle}</span>
                    <span class="text-[11px] text-red-300">判「${item.chosen}」 vs 基準「${item.standard}」</span>
                </div>
                <div class="text-xs font-bold text-red-200 mb-1">${item.role}：</div>
                <p class="text-xs leading-relaxed text-stone-300">「${item.quote}」</p>
            </div>
        `).join('');
    }

    document.getElementById('summary-table-body').innerHTML = CASES.map((c, idx) => {
        const rec = state.history[idx];
        const verdictLabel = rec ? formatVerdict(rec.type, rec.years) : '—';
        const badgeCls = rec ? getVerdictBadgeClasses(rec.type) : 'bg-stone-800 text-stone-400';
        return `
            <tr>
                <td class="py-3.5 px-4 font-bold text-stone-100">${idx + 1}. ${c.title}</td>
                <td class="py-3.5 px-4 text-xs text-stone-300">${c.tag}</td>
                <td class="py-3.5 px-4"><span class="inline-block px-2.5 py-0.5 rounded-full text-xs font-bold ${badgeCls}">${verdictLabel}</span></td>
                <td class="py-3.5 px-4 text-xs text-amber-200">${c.realLabel}</td>
            </tr>
        `;
    }).join('');

    document.getElementById('summary-sources-list').innerHTML = CASES.map((c, idx) => {
        const links = c.sources.map((s) =>
            `<div class="flex flex-wrap items-baseline gap-1.5">
                <span class="px-1.5 py-0.5 rounded bg-stone-800 text-amber-300 font-semibold text-[11px] shrink-0">${s.org}</span>
                <a href="${s.url}" target="_blank" rel="noopener noreferrer" class="text-stone-200 hover:text-amber-300 underline decoration-stone-600 hover:decoration-amber-400 break-all transition-colors">${s.title}</a>
            </div>`
        ).join('');
        return `<li class="rounded-xl bg-stone-900/70 border border-stone-800/80 p-3"><div class="text-amber-200/90 font-bold mb-1.5">第 ${idx + 1} 案｜${c.title}（${c.realLabel}）</div><div class="space-y-1.5">${links}</div></li>`;
    }).join('');
}

function startCourt() {
    playTickSound();
    state.screen = 'court';
    state.caseIndex = 0;
    state.selectedType = 'life';
    state.prisonYears = 15;
    state.fileOpened = false;
    state.caseFileRead = CASES.map(() => false);
    state.verdictShown = false;
    state.history = [];
    state.wrongCount = 0;
    state.conflictLog = [];
    state.tension = CASES[0].baseTension;
    state.tensionAlert = false;
    renderAll();
}

function openDossier() {
    playPaperSound();
    state.fileOpened = true;
    state.caseFileRead[state.caseIndex] = true;
    renderDossierModal();
    renderCourtroom();
}

function closeDossier() {
    playTickSound();
    state.fileOpened = false;
    renderDossierModal();
}

function selectVerdict(type) {
    if (state.verdictShown) return;
    playTickSound();
    state.selectedType = type;
    renderCourtroom();
}

function adjustYears(delta) {
    if (state.verdictShown) return;
    playTickSound();
    state.prisonYears = Math.max(1, Math.min(30, state.prisonYears + delta));
    renderCourtroom();
}

function deliverVerdict() {
    if (state.verdictShown) return;
    state.history[state.caseIndex] = { caseId: CASES[state.caseIndex].id, type: state.selectedType, years: state.prisonYears };
    playGavelSound(state.selectedType);
    const gavelGroup = document.getElementById('gavel-group');
    const shockwave = document.getElementById('gavel-shockwave');
    const shockwave2 = document.getElementById('gavel-shockwave-2');
    const stageWrapper = document.getElementById('court-stage-wrapper');

    gavelGroup.classList.remove('animate-gavel');
    shockwave.classList.remove('animate-shockwave');
    shockwave2.classList.remove('animate-shockwave-2');
    stageWrapper.classList.remove('animate-shake');
    void gavelGroup.offsetWidth;
    gavelGroup.classList.add('animate-gavel');

    setTimeout(() => {
        shockwave.classList.add('animate-shockwave');
        shockwave2.classList.add('animate-shockwave-2');
        stageWrapper.classList.add('animate-shake');
    }, 210);

    setTimeout(() => {
        const c = CASES[state.caseIndex];
        const dbEntry = PROTEST_DB['case' + (state.caseIndex + 1)];
        const chosenLabel = VERDICT_KEY_LABEL[state.selectedType];
        state.verdictShown = true;

        if (dbEntry && chosenLabel !== dbEntry.standard) {
            const protest = dbEntry.protests[chosenLabel];
            state.wrongCount += 1;
            state.tension = Math.min(100, state.tension + 15);
            state.tensionAlert = true;
            if (protest) {
                state.conflictLog.push({ caseIndex: state.caseIndex, caseTitle: c.title, chosen: chosenLabel, standard: dbEntry.standard, role: protest.role, quote: protest.quote });
                document.getElementById('protest-case-title').textContent = c.title;
                document.getElementById('protest-tension-pill').textContent = `目前張力 ${state.tension}%`;
                document.getElementById('protest-chosen').textContent = formatVerdict(state.selectedType, state.prisonYears);
                document.getElementById('protest-standard').textContent = dbEntry.standard;
                document.getElementById('protest-role').textContent = protest.role;
                document.getElementById('protest-quote').textContent = protest.quote;
                document.getElementById('modal-protest').classList.remove('hidden');
            }
        } else {
            state.tensionAlert = false;
        }
        renderCourtroom();
    }, 340);
}

function nextCase() {
    playTickSound();
    if (state.caseIndex < CASES.length - 1) {
        state.caseIndex += 1;
        state.selectedType = 'life';
        state.prisonYears = 15;
        state.verdictShown = false;
        state.fileOpened = false;
        renderAll();
    } else {
        state.screen = 'summary';
        renderAll();
    }
}

function copySummaryText() {
    const archetype = document.getElementById('summary-archetype').textContent;
    const lines = [
        `【你來敲法槌：2025 死刑量刑模擬法庭】結果摘要`,
        `量刑風格：${archetype}（失誤 ${state.wrongCount} 次／最終輿論張力 ${state.tension}%）`,
        ...CASES.map((c, idx) => {
            const rec = state.history[idx];
            const v = rec ? formatVerdict(rec.type, rec.years) : '未宣判';
            return `${idx + 1}. ${c.title}：我判「${v}」（${c.realLabel}）`;
        }),
        `資料來源：中央社、司法院、公視新聞、遠見雜誌（詳見遊戲結算頁出處連結）`
    ];
    const text = lines.join('\n');
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => showToast('已複製判決摘要，可直接貼到報告或討論區！'));
    }
}

document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('btn-start').addEventListener('click', startCourt);
    document.getElementById('btn-restart-top').addEventListener('click', startCourt);
    document.getElementById('btn-restart-final').addEventListener('click', startCourt);
    document.getElementById('btn-open-file').addEventListener('click', openDossier);
    document.getElementById('btn-close-dossier').addEventListener('click', closeDossier);
    document.getElementById('btn-close-dossier-bottom').addEventListener('click', closeDossier);
    document.getElementById('modal-dossier').addEventListener('click', (e) => { if (e.target.id === 'modal-dossier') closeDossier(); });
    document.querySelectorAll('.verdict-choice').forEach((btn) => btn.addEventListener('click', () => selectVerdict(btn.getAttribute('data-verdict'))));
    document.getElementById('btn-yr-m5').addEventListener('click', () => adjustYears(-5));
    document.getElementById('btn-yr-m1').addEventListener('click', () => adjustYears(-1));
    document.getElementById('btn-yr-p1').addEventListener('click', () => adjustYears(1));
    document.getElementById('btn-yr-p5').addEventListener('click', () => adjustYears(5));
    document.getElementById('btn-deliver').addEventListener('click', deliverVerdict);
    document.getElementById('btn-next').addEventListener('click', nextCase);
    document.getElementById('btn-protest-ack').addEventListener('click', () => {
        playTickSound();
        document.getElementById('modal-protest').classList.add('hidden');
        nextCase();
    });
    document.getElementById('btn-copy-summary').addEventListener('click', copySummaryText);
    document.getElementById('btn-sound').addEventListener('click', () => {
        state.soundEnabled = !state.soundEnabled;
        renderAll();
        if (state.soundEnabled) playTickSound();
    });
    renderAll();
});
