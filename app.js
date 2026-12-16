let currentUser = null;
let guestMode = false;
let currentLang = "en";
let authMode = "login";
let activeChatTarget = "ALL";
let selectedPostCategories = new Set();
let selectedHelpTopics = new Set();
let selectedPhraseCategories = new Set();
let selectedPlaceCategories = new Set();
let activeModalPhraseJa = "";

let viewedProfileUser = null;
let activeProfileSubTab = "posts";
let pendingVideoDataUrl = "";

let allPosts = [];
let allRooms = [];
let allVideos = [];
let allEvents = [];
let allMessages = [];
let allUsers = [];
let allNotifications = [];
let allPlaces = [];
let shownToastNotificationIds = new Set();

const I18N = {
  en: {
    authHeroTitle: "Lost or new in Japan? You are not alone.",
    tagline: "Your all-in-one survival guide & community in Japan: emergency SOS, point-and-speak Japanese, first-week city hall checklists, and friendly seniors (先輩) who speak your language.",
    guestHelpBtn: "🆘 Need Urgent Help? Open Survival Guide Without Login →",
    selectLangLabel: "Language / 言語選択",
    tabLogin: "Login",
    tabRegister: "Create Account",
    fullNameLabel: "Full Name / Username",
    emailLabel: "Email",
    passwordLabel: "Password",
    headerSub: "Newcomer Support & Community",
    searchPlaceholder: "Search people, @handles, or posts...",
    sosQuickBtn: "🆘 SOS Help",
    dailyNotifTitle: "🔔 Daily Notifications",
    randomNotifBtn: "🎲 Random",
    myProfile: "My Profile",
    settings: "Settings",
    logout: "Logout",
    navEssential: "ESSENTIAL SURVIVAL",
    home: "Community Hub",
    sosHelpNav: "Emergency & Trouble",
    phrasesNav: "Point & Speak Japanese",
    checklistNav: "First-Week Checklist",
    navCommunity: "EXPLORE & CONNECT",
    popularPlaces: "Popular Places",
    chat: "Chat",
    liveRooms: "Live",
    shortVideos: "Short Tips",
    events: "Event",
    emergencyTitle: "24h Japan Emergency",
    emPolice: "🚔 Police (警察)",
    emAmbulance: "🚑 Ambulance / Fire",
    emMedical: "🏥 Medical Consult",
    emHelpline: "📞 Japan Helpline",
    viewAllHotlines: "All Multilingual Hotlines",
    welcomeBanner: "In Japan for the first time? We have your back.",
    welcomeSubtext: "Get instant help in an emergency, use audio Japanese phrase cards at hospitals or stations, track your city hall tasks, and ask experienced seniors (先輩).",
    dailyVocabTitle: "Daily Japanese Vocabulary",
    dailyPhraseLabel: "Daily Phrase",
    triageSickTitle: "Sick or Injured?",
    triageSickSub: "Hospital & #7119 guide",
    triageLostTitle: "Lost Card / Wallet?",
    triageLostSub: "Koban & Zairyu steps",
    triageQuakeTitle: "Earthquake / Typhoon",
    triageQuakeSub: "Safety & shelter steps",
    triageSpeakTitle: "Can't Speak Japanese?",
    triageSpeakSub: "Show & play audio cards",
    featuredPlacesTitle: "Popular Places in Japan",
    exploreAllPlacesBtn: "Explore All Places →",
    postTitlePlaceholder: "Post headline or question...",
    postContentPlaceholder: "What's on your mind? Share advice, ask seniors, or start a discussion...",
    postImagePlaceholder: "🖼️ Optional Photo URL (https://...)",
    publishBtn: "Post",
    multiFilterHint: "Filter topics (select multiple):",
    clearFiltersBtn: "Reset",
    filterAll: "All",
    catHelp: "🆘 Need Help",
    catVisa: "🛂 Visa",
    catJob: "💼 Jobs",
    catHousing: "🏠 Housing",
    catDaily: "🗾 Daily Life",
    catOpinions: "💬 Opinions",
    catHobbies: "🎨 Hobbies",
    catEntertainment: "🎬 Entertainment",
    editProfileTitle: "Edit Profile & Photos",
    changeCoverBtn: "Change Cover Photo",
    uploadAvatarLabel: "Profile Photo (Upload or URL)",
    uploadCoverLabel: "Cover Photo (Upload or URL)",
    profTabPosts: "Posts",
    profTabAbout: "About",
    profTabFriends: "Connections",
    introTitle: "Intro",
    popularPlacesTitle: "Popular Places Across Japan",
    addPlaceToggleBtn: "+ Add a Place",
    placeSearchPlaceholder: "Search Tokyo Disneyland, Mount Fuji, Kyoto, Osaka...",
    placeCatTheme: "🎢 Theme Park",
    placeCatTemple: "⛩️ Temple & Shrine",
    placeCatNature: "🗻 Nature & Landmark",
    placeCatCity: "🗼 City & Culture",
    placeCatFood: "🍜 Food & Nightlife",
    addPlaceTitle: "Recommend a Popular Place in Japan",
    communityMembers: "Community Members",
    chatTitle: "Chats",
    chatPlaceholder: "Aa",
    sendBtn: "Send",
    startLiveTitle: "Schedule or Start a Live Session",
    roomTopicPlaceholder: "Live Topic (e.g., Visa Renewal Q&A)",
    goLiveBtn: "+ Go Live",
    postVideoTitle: "Short Tips — TikTok Style Reels",
    uploadVideoToggleBtn: "Upload Video",
    chooseVideoFileBtn: "Choose Video File",
    videoTitlePlaceholder: "Video title (e.g., How to pay bills at 7-Eleven)...",
    uploadBtn: "Post Reel",
    createEventTitle: "Create an Event",
    eventNamePlaceholder: "Event Name",
    eventLocPlaceholder: "Venue / Station (e.g., Shinjuku Station West Exit)",
    createBtn: "+ Create",
    followersLabel: "Followers",
    followBtn: "+ Follow",
    followingBtn: "✓ Following",
    youBadge: "You",
    likeBtn: "Like",
    commentBtn: "Comment",
    shareBtn: "Share",
    deleteBtn: "Delete",
    closeBtn: "Close",
    cancelBtn: "Cancel",
    saveBtn: "Save",
    settingsTitle: "Profile Settings",
    displayNameLabel: "Display Name",
    bioLabel: "Bio",
    loungeBtn: "🌏 Community Lounge"
  },
  ja: {
    authHeroTitle: "日本で困っていますか？あなたは一人ではありません。",
    tagline: "緊急SOS、指差し日本語カード、転入手続きチェックリスト、日本語や英語で相談できる先輩コミュニティ。",
    guestHelpBtn: "🆘 ログインなしで緊急・生活ガイドを開く →",
    selectLangLabel: "Language / 言語選択",
    tabLogin: "ログイン",
    tabRegister: "新規登録",
    fullNameLabel: "お名前 / ユーザー名",
    emailLabel: "メールアドレス",
    passwordLabel: "パスワード",
    headerSub: "外国人生活サポート＆コミュニティ",
    searchPlaceholder: "プロフィール、@ID、投稿を検索...",
    sosQuickBtn: "🆘 緊急SOS",
    dailyNotifTitle: "🔔 デイリー通知",
    randomNotifBtn: "🎲 ランダム",
    myProfile: "マイプロフィール",
    settings: "設定",
    logout: "ログアウト",
    navEssential: "緊急・生活サポート",
    home: "コミュニティホーム",
    sosHelpNav: "緊急・トラブルガイド",
    phrasesNav: "指差し・音声日本語",
    checklistNav: "来日1週目チェックリスト",
    navCommunity: "探索・交流",
    popularPlaces: "日本の人気スポット",
    chat: "チャット",
    liveRooms: "ライブ",
    shortVideos: "ショート豆知識",
    events: "イベント",
    emergencyTitle: "24時間 緊急連絡先",
    emPolice: "🚔 警察 (110番)",
    emAmbulance: "🚑 救急・消防 (119番)",
    emMedical: "🏥 救急安心センター",
    emHelpline: "📞 ジャパンヘルプライン",
    viewAllHotlines: "多言語相談窓口一覧",
    welcomeBanner: "初めての日本生活も、みんながサポートします。",
    welcomeSubtext: "緊急時の対応手順、病院や駅で使える音声付き日本語カード、手続きチェックリストを活用しましょう。",
    dailyVocabTitle: "今日の日本語ボキャブラリー",
    dailyPhraseLabel: "今日のフレーズ",
    triageSickTitle: "病気・ケガをした？",
    triageSickSub: "病院・#7119案内",
    triageLostTitle: "カード・財布を紛失？",
    triageLostSub: "交番・在留カード再発行",
    triageQuakeTitle: "地震・台風が起きたら",
    triageQuakeSub: "避難・安全行動ガイド",
    triageSpeakTitle: "日本語が話せない？",
    triageSpeakSub: "指差し・音声カードを使う",
    featuredPlacesTitle: "日本の人気スポット",
    exploreAllPlacesBtn: "すべて見る →",
    postTitlePlaceholder: "質問のタイトルや話題...",
    postContentPlaceholder: "困っていることやアドバイスを投稿しましょう...",
    postImagePlaceholder: "🖼️ 画像URL（任意 https://...）",
    publishBtn: "投稿する",
    multiFilterHint: "トピック絞り込み（複数選択可）:",
    clearFiltersBtn: "リセット",
    filterAll: "すべて",
    catHelp: "🆘 助けを求める",
    catVisa: "🛂 ビザ・在留資格",
    catJob: "💼 アルバイト・仕事",
    catHousing: "🏠 住まい・部屋探し",
    catDaily: "🗾 日本の生活・文化",
    catOpinions: "💬 意見・ディスカッション",
    catHobbies: "🎨 趣味・サークル",
    catEntertainment: "🎬 エンタメ・ニュース",
    editProfileTitle: "プロフィール・写真を編集",
    changeCoverBtn: "カバー写真を変更",
    uploadAvatarLabel: "プロフィール写真（アップロード / URL）",
    uploadCoverLabel: "カバー写真（アップロード / URL）",
    profTabPosts: "投稿",
    profTabAbout: "基本データ",
    profTabFriends: "つながり",
    introTitle: "自己紹介",
    popularPlacesTitle: "日本全国の人気スポット",
    addPlaceToggleBtn: "+ スポットを追加",
    placeSearchPlaceholder: "東京ディズニーランド、富士山、京都、大阪を検索...",
    placeCatTheme: "🎢 テーマパーク",
    placeCatTemple: "⛩️ 神社・お寺",
    placeCatNature: "🗻 自然・名所",
    placeCatCity: "🗼 都市・文化",
    placeCatFood: "🍜 グルメ・夜景",
    addPlaceTitle: "おすすめスポットを投稿",
    communityMembers: "コミュニティメンバー",
    chatTitle: "チャット",
    chatPlaceholder: "Aa",
    sendBtn: "送信",
    startLiveTitle: "ライブ配信を作成・予約受付",
    roomTopicPlaceholder: "ライブテーマ（例：ビザ更新Q&A）",
    goLiveBtn: "+ ライブ開始",
    postVideoTitle: "ショート豆知識 — TikTokスタイル",
    uploadVideoToggleBtn: "動画をアップロード",
    chooseVideoFileBtn: "動画ファイルを選択",
    videoTitlePlaceholder: "タイトル（例：コンビニでの公共料金の払い方）...",
    uploadBtn: "投稿する",
    createEventTitle: "イベントを作成",
    eventNamePlaceholder: "イベント名",
    eventLocPlaceholder: "場所・駅名（例：新宿駅西口）",
    createBtn: "+ 作成",
    followersLabel: "フォロワー",
    followBtn: "+ フォロー",
    followingBtn: "✓ フォロー中",
    youBadge: "あなた",
    likeBtn: "いいね",
    commentBtn: "コメント",
    shareBtn: "シェア",
    deleteBtn: "削除",
    closeBtn: "閉じる",
    cancelBtn: "キャンセル",
    saveBtn: "保存",
    settingsTitle: "プロフィール設定",
    displayNameLabel: "表示名",
    bioLabel: "自己紹介",
    loungeBtn: "🌏 みんなのラウンジ"
  }
};

// DAILY VOCABULARY & PHRASES (Automatically rotates every day in Right Sidebar)
const DAILY_VOCAB_BANK = [
  {
    word: "大丈夫",
    reading: "だいじょうぶ",
    romaji: "Daijoubu",
    meaning: "I'm okay / No problem",
    phraseJa: "大丈夫ですか？手伝いましょうか？",
    phraseRomaji: "Daijoubu desu ka? Tetsudaimashou ka?",
    phraseEn: "Are you okay? Shall I help you?"
  },
  {
    word: "住民票",
    reading: "じゅうみんひょう",
    romaji: "Juuminhyou",
    meaning: "Certificate of Residence",
    phraseJa: "区役所で住民票を発行してください。",
    phraseRomaji: "Kuyakusho de juuminhyou o hakkou shite kudasai.",
    phraseEn: "Please issue a Certificate of Residence at the ward office."
  },
  {
    word: "保険証",
    reading: "ほけんしょう",
    romaji: "Hokenshou",
    meaning: "Health Insurance Card",
    phraseJa: "病院に行くときは保険証が必要です。",
    phraseRomaji: "Byouin ni iku toki wa hokenshou ga hitsuyou desu.",
    phraseEn: "You need your health insurance card when visiting a hospital."
  },
  {
    word: "交番",
    reading: "こうばん",
    romaji: "Kouban",
    meaning: "Police Box",
    phraseJa: "一番近い交番はどこですか？",
    phraseRomaji: "Ichiban chikai kouban wa doko desu ka?",
    phraseEn: "Where is the nearest police box?"
  },
  {
    word: "精算機",
    reading: "せいさんき",
    romaji: "Seisanki",
    meaning: "Fare Adjustment Machine",
    phraseJa: "改札を出る前に精算機でチャージします。",
    phraseRomaji: "Kaisatsu o deru mae ni seisanki de chaaji shimasu.",
    phraseEn: "Charge your card at the fare adjustment machine before exiting."
  },
  {
    word: "避難所",
    reading: "ひなんじょ",
    romaji: "Hinanjo",
    meaning: "Evacuation Shelter",
    phraseJa: "地震のときは近くの避難所に行きます。",
    phraseRomaji: "Jishin no toki wa chikai hinanjo ni ikimasu.",
    phraseEn: "During an earthquake, go to the nearest evacuation shelter."
  },
  {
    word: "在留カード",
    reading: "ざいりゅうかーど",
    romaji: "Zairyuu Kaado",
    meaning: "Residence Card",
    phraseJa: "在留カードはいつも持ち歩いてください。",
    phraseRomaji: "Zairyuu kaado wa itsumo mochiaruite kudasai.",
    phraseEn: "Please carry your Residence Card with you at all times."
  },
  {
    word: "お世話になります",
    reading: "おせわになります",
    romaji: "Osewa ni narimasu",
    meaning: "Thank you for your support",
    phraseJa: "今日からアルバイトでお世話になります。",
    phraseRomaji: "Kyou kara arubaito de osewa ni narimasu.",
    phraseEn: "Thank you for having me at this part-time job starting today."
  }
];

const HELP_GUIDES = [
  {
    id: "sick",
    topic: "sick",
    badge: "🏥 Medical & Hospital",
    title: "Sick, Fever, or Injured in Japan",
    steps: [
      "For life-threatening emergencies, call 119 immediately (say 'Kyuukyuu desu' — Ambulance).",
      "If unsure which hospital is open at night or weekends, call #7119 or AMDA Multilingual Medical Info (03-6233-9266).",
      "Bring your Health Insurance Card (健康保険証 / MyNumber Card) and Residence Card (在留カード).",
      "Use our Point & Speak Japanese tab to show symptoms to the reception desk."
    ]
  },
  {
    id: "lost",
    topic: "lost",
    badge: "🛂 Lost Residence Card / Wallet",
    title: "Lost Zairyu Card, Passport, or Wallet",
    steps: [
      "Go immediately to the nearest Police Box (交番 Koban) and file a Lost Property Report (遺失届 Ishitsu-todoke) to get a receipt number.",
      "If you lost your Residence Card (在留カード), you MUST apply for reissuance at Regional Immigration within 14 days with your Koban certificate.",
      "Call your bank/card company right away to freeze lost cash cards or credit cards.",
      "Check the station Lost & Found office if dropped on a train."
    ]
  },
  {
    id: "disaster",
    topic: "disaster",
    badge: "🌀 Earthquake & Typhoon",
    title: "Earthquake, Tsunami, or Typhoon Safety",
    steps: [
      "During shaking: Drop, Cover under a sturdy table, and Hold On. Stay away from glass windows and tall shelves.",
      "Do NOT use elevators. Open a door slightly so the exit frame does not jam.",
      "Follow local evacuation signs to the nearest Evacuation Center (避難所 Hinanjo — usually a public school or park).",
      "Dial 171 (Disaster Emergency Message Dial) to leave or check family safety messages."
    ]
  },
  {
    id: "train",
    topic: "train",
    badge: "🚆 Trains & Navigation",
    title: "Lost Way or Missed the Last Train",
    steps: [
      "Show the station name on our Point & Speak Japanese card to station staff at the ticket gate.",
      "If you tapped the wrong ticket or ran out of IC card balance, use the Fare Adjustment Machine (精算機 Seisanki) before exiting.",
      "Trains stop around midnight (00:00–05:00). Stay safe inside a 24h family restaurant, manga cafe, or well-lit station area until first train."
    ]
  },
  {
    id: "work",
    topic: "work",
    badge: "💼 Visa & Part-Time Work",
    title: "Part-Time Job Limit & Visa Rules",
    steps: [
      "Student visa holders must obtain 'Permission to Engage in Activity Other Than That Permitted' before working.",
      "Strict limit: Maximum 28 hours per week across ALL jobs combined (up to 40h/week during official school vacations).",
      "For free multilingual legal/visa/labor consultation, call FRRESC at 0120-76-2029."
    ]
  },
  {
    id: "trash",
    topic: "trash",
    badge: "🗑️ Housing & Garbage Rules",
    title: "Garbage Sorting & Apartment Rules",
    steps: [
      "Japan strictly separates Burnable (燃えるゴミ), Non-burnable (燃えないゴミ), Plastics, Cans/Bottles, and Cardboard.",
      "Put garbage out ONLY on the designated morning (usually before 8:00 AM) at your building's collection net.",
      "Keep noise low after 9:00 PM — Japanese apartment walls are thin."
    ]
  }
];

const SURVIVAL_PHRASES = [
  { category: "Emergency", en: "Please help me! Call an ambulance.", ja: "助けてください！救急車を呼んでください。", romaji: "Tasukete kudasai! Kyuukyuusha o yonde kudasai." },
  { category: "Emergency", en: "I lost my wallet and Residence Card.", ja: "財布と在留カードをなくしました。", romaji: "Saifu to zairyuu kaado o nakushimashita." },
  { category: "Emergency", en: "Where is the nearest Police Box (Koban)?", ja: "一番近い交番はどこですか？", romaji: "Ichiban chikai kouban wa doko desu ka?" },
  { category: "Hospital", en: "I have a fever and feel very sick.", ja: "熱があって、気分がとても悪いです。", romaji: "Netsu ga atte, kibun ga totemo warui desu." },
  { category: "Hospital", en: "I have Japanese Health Insurance.", ja: "日本の健康保険証を持っています。", romaji: "Nihon no kenkou hokenshou o motte imasu." },
  { category: "Hospital", en: "I am allergic to this medicine/food.", ja: "アレルギーがあります。", romaji: "Arerugii ga arimasu." },
  { category: "Train & Directions", en: "Does this train go to Shinjuku?", ja: "この電車は新宿に行きますか？", romaji: "Kono densha wa Shinjuku ni ikimasu ka?" },
  { category: "Train & Directions", en: "I am lost. How do I get to this station?", ja: "道に迷いました。この駅までどう行きますか？", romaji: "Michi ni mayoimashita. Kono eki made dou ikimasu ka?" },
  { category: "Daily & Food", en: "No pork or alcohol, please.", ja: "豚肉とお酒は食べられません。", romaji: "Butaniku to osake wa taberaremasen." },
  { category: "Daily & Food", en: "I would like to register my address at City Hall.", ja: "住民登録（転入届）をしたいです。", romaji: "Juumin touroku (tennyuu todoke) o shitai desu." }
];

const FIRST_WEEK_CHECKLIST = [
  { id: "c1", title: "1. Register Your Address at City/Ward Office (住民登録)", desc: "Must be completed within 14 days of moving into your address. Bring your Residence Card and Passport." },
  { id: "c2", title: "2. Enroll in National Health Insurance (国民健康保険)", desc: "Apply at the same City/Ward Office counter right after address registration so medical visits are 70% covered." },
  { id: "c3", title: "3. Get a Japanese SIM Card / Phone Number", desc: "Required for bank accounts, part-time job applications, and delivery services." },
  { id: "c4", title: "4. Open a Japanese Bank Account (ゆうちょ銀行 / MUFG)", desc: "Japan Post Bank (Yucho) is usually easiest for newcomers during their first week." },
  { id: "c5", title: "5. Apply for MyNumber Card (マイナンバーカード)", desc: "Useful as official ID, for convenience store certificates, and health insurance linkage." },
  { id: "c6", title: "6. Apply for Part-Time Work Permission (資格外活動許可)", desc: "For students: allows up to 28 hours/week of part-time work." },
  { id: "c7", title: "7. Check Local Garbage Collection Schedule", desc: "Ask your landlord or ward office for the English garbage sorting calendar." },
  { id: "c8", title: "8. Save Nearest Evacuation Center & Emergency Numbers", desc: "Save 110 (Police), 119 (Ambulance), #7119 (Medical), and your nearest elementary school shelter." }
];

// AVATAR RENDER HELPER (Supports uploaded image OR initials)
function renderAvatarInner(userOrName, avatarUrl) {
  if (avatarUrl) {
    return `<img src="${escapeHtml(avatarUrl)}" alt="Avatar" onerror="this.style.display='none'">`;
  }
  const name = typeof userOrName === "string" ? userOrName : (userOrName?.username || "U");
  return escapeHtml(getInitial(name));
}

function refreshHeaderUserChrome() {
  const headerName = document.getElementById("headerUsername");
  const headerAv = document.getElementById("headerAvatar");
  const compAv = document.getElementById("composerAvatar");

  if (currentUser) {
    if (headerName) headerName.textContent = currentUser.username;
    if (headerAv) headerAv.innerHTML = renderAvatarInner(currentUser, currentUser.avatarUrl);
    if (compAv) compAv.innerHTML = renderAvatarInner(currentUser, currentUser.avatarUrl);
  } else {
    if (headerName) headerName.textContent = "Guest";
    if (headerAv) headerAv.textContent = "G";
    if (compAv) compAv.textContent = "G";
  }
}

// DARK / BRIGHT THEME TOGGLE
function applyTheme(theme) {
  const isDark = theme === "dark";
  document.body.classList.toggle("dark-mode", isDark);
  localStorage.setItem("jc_theme", isDark ? "dark" : "light");
  const btn = document.getElementById("themeToggleBtn");
  if (btn) {
    btn.textContent = isDark ? "☀️" : "🌙";
    btn.title = isDark ? "Switch to Bright Mode" : "Switch to Dark Mode";
  }
}

function toggleTheme() {
  const isCurrentlyDark = document.body.classList.contains("dark-mode");
  applyTheme(isCurrentlyDark ? "light" : "dark");
}

// TRANSLATION & LANGUAGE SWITCHER (ENGLISH OR JAPANESE)
function t(key) {
  return (I18N[currentLang] && I18N[currentLang][key]) || I18N.en[key] || key;
}

async function changeLanguage(lang) {
  currentLang = lang === "ja" ? "ja" : "en";
  localStorage.setItem("jc_lang", currentLang);

  const loginSel = document.getElementById("loginLangSelect");
  const headerSel = document.getElementById("headerLangSelect");
  if (loginSel) loginSel.value = currentLang;
  if (headerSel) headerSel.value = currentLang;

  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    if (key) el.textContent = t(key);
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
    const key = el.getAttribute("data-i18n-placeholder");
    if (key) el.placeholder = t(key);
  });

  const authSubmitBtn = document.getElementById("authSubmitBtn");
  if (authSubmitBtn) {
    authSubmitBtn.textContent = authMode === "login" ? t("tabLogin") : t("tabRegister");
  }

  if (currentUser && currentUser.id) {
    currentUser.preferredLanguage = currentLang;
    try {
      await fetch(`/api/users/${currentUser.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ preferredLanguage: currentLang })
      });
    } catch (_) {}
  }

  renderAll();
}

// RIGHT SIDEBAR DAILY VOCABULARY & PHRASE (AUTO-ROTATES DAILY)
function getTodaysVocabEntry() {
  const now = new Date();
  const daysSinceEpoch = Math.floor(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 86400000);
  const index = Math.abs(daysSinceEpoch) % DAILY_VOCAB_BANK.length;
  const dateLabel = now.toLocaleDateString(currentLang === "ja" ? "ja-JP" : "en-US", {
    month: "short",
    day: "numeric"
  });
  return { ...DAILY_VOCAB_BANK[index], dateLabel };
}

function renderRightDailyVocab() {
  const container = document.getElementById("rightDailyVocabCard");
  if (!container) return;
  const item = getTodaysVocabEntry();
  container.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
      <h4 style="margin:0;font-size:14px;">📖 <span data-i18n="dailyVocabTitle">${t("dailyVocabTitle")}</span></h4>
      <span class="cat-tag">${escapeHtml(item.dateLabel)}</span>
    </div>

    <div class="vocab-word-block">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
        <div>
          <div style="font-size:20px;font-weight:800;color:var(--primary);">${escapeHtml(item.word)}</div>
          <div style="font-size:11.5px;color:var(--text-muted);font-weight:600;">${escapeHtml(item.reading)} · ${escapeHtml(item.romaji)}</div>
        </div>
        <button class="btn btn-primary" style="padding:5px 10px;font-size:11.5px;" onclick="speakJapaneseText('${escapeHtml(item.word)}')">🔊</button>
      </div>
      <div style="font-size:12.5px;font-weight:700;margin-top:5px;">${escapeHtml(item.meaning)}</div>
    </div>

    <div class="vocab-phrase-block">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;">
        <span style="font-size:11px;font-weight:800;color:var(--primary);text-transform:uppercase;">🗣️ ${t("dailyPhraseLabel")}</span>
        <button class="btn btn-outline" style="padding:3px 8px;font-size:11px;" onclick="speakJapaneseText('${escapeHtml(item.phraseJa)}')">🔊 Speak</button>
      </div>
      <div style="font-size:13.5px;font-weight:800;line-height:1.35;">${escapeHtml(item.phraseJa)}</div>
      <div style="font-size:11px;color:var(--primary);font-weight:600;margin-top:2px;">${escapeHtml(item.phraseRomaji)}</div>
      <div style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">${escapeHtml(item.phraseEn)}</div>
    </div>
  `;
}

// UNIFIED SEARCH BAR (SEARCHES PROFILES AND POSTS)
function handleGlobalSearch() {
  const input = document.getElementById("globalSearch");
  const dropdown = document.getElementById("searchResultsDropdown");
  if (!input || !dropdown) return;

  const q = input.value.trim().toLowerCase();
  renderPosts();

  if (!q) {
    dropdown.classList.remove("show");
    dropdown.innerHTML = "";
    return;
  }

  const matchedUsers = allUsers.filter(u =>
    (u.username || "").toLowerCase().includes(q) ||
    (u.handle || "").toLowerCase().includes(q) ||
    (u.bio || "").toLowerCase().includes(q)
  ).slice(0, 5);

  const matchedPosts = allPosts.filter(p =>
    (p.title || "").toLowerCase().includes(q) ||
    (p.content || "").toLowerCase().includes(q) ||
    (p.authorName || "").toLowerCase().includes(q) ||
    (p.category || "").toLowerCase().includes(q)
  ).slice(0, 5);

  if (matchedUsers.length === 0 && matchedPosts.length === 0) {
    dropdown.innerHTML = `<div style="padding:14px;text-align:center;font-size:13px;color:var(--text-muted);">No matching profiles or posts found.</div>`;
    dropdown.classList.add("show");
    return;
  }

  let html = "";
  if (matchedUsers.length > 0) {
    html += `<div class="search-group-label">👤 Profiles (${matchedUsers.length})</div>`;
    html += matchedUsers.map(u => `
      <div class="search-result-item" onclick="selectSearchProfile(${u.id})">
        <div class="avatar" style="width:30px;height:30px;font-size:12px;flex-shrink:0;">${renderAvatarInner(u, u.avatarUrl)}</div>
        <div style="min-width:0;flex:1;">
          <strong style="font-size:13px;display:block;">${escapeHtml(u.username)}</strong>
          <span style="font-size:11.5px;color:var(--text-muted);">${escapeHtml(u.handle)} · ${escapeHtml(u.bio || "")}</span>
        </div>
      </div>
    `).join("");
  }

  if (matchedPosts.length > 0) {
    html += `<div class="search-group-label">📝 Posts (${matchedPosts.length})</div>`;
    html += matchedPosts.map(p => `
      <div class="search-result-item" onclick="selectSearchPost(${p.id})">
        <div style="font-size:18px;flex-shrink:0;">📄</div>
        <div style="min-width:0;flex:1;">
          <strong style="font-size:13px;display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${escapeHtml(p.title || p.category)}</strong>
          <span style="font-size:11.5px;color:var(--text-muted);display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">by ${escapeHtml(p.authorName)} · ${escapeHtml(p.content)}</span>
        </div>
      </div>
    `).join("");
  }

  dropdown.innerHTML = html;
  dropdown.classList.add("show");
}

function selectSearchProfile(userId) {
  document.getElementById("searchResultsDropdown").classList.remove("show");
  const user = allUsers.find(u => u.id === userId);
  if (user) openFacebookProfile(user);
}

function selectSearchPost(postId) {
  document.getElementById("searchResultsDropdown").classList.remove("show");
  switchTab("home");
  setTimeout(() => {
    const el = document.getElementById(`postCard-${postId}`);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
      el.style.outline = "2px solid var(--primary)";
      setTimeout(() => { el.style.outline = "none"; }, 2200);
    }
  }, 80);
}

// FACEBOOK-STYLE PROFILE SECTION WITH PHOTO & COVER UPLOAD
function openFacebookProfile(userObj) {
  const target = userObj || currentUser;
  if (!target) {
    showLoginModal();
    return;
  }
  document.getElementById("profileDropdown").classList.remove("show");
  viewedProfileUser = allUsers.find(u => u.id === target.id) || target;
  activeProfileSubTab = "posts";
  switchTab("profile");
  renderFacebookProfile();
}

function switchProfileSubTab(subTab) {
  activeProfileSubTab = subTab;
  document.getElementById("profTabPosts").classList.toggle("active", subTab === "posts");
  document.getElementById("profTabAbout").classList.toggle("active", subTab === "about");
  document.getElementById("profTabFriends").classList.toggle("active", subTab === "friends");
  renderFacebookProfile();
}

function toggleInlineProfileEdit(show) {
  if (!currentUser) return;
  const box = document.getElementById("fbInlineEditBox");
  if (!box) return;
  if (show) {
    document.getElementById("fbEditNameInput").value = currentUser.username || "";
    document.getElementById("fbEditBioInput").value = currentUser.bio || "";
    document.getElementById("fbEditAvatarUrl").value = currentUser.avatarUrl || "";
    document.getElementById("fbEditCoverUrl").value = currentUser.coverUrl || "";
    box.style.display = "block";
  } else {
    box.style.display = "none";
  }
}

function compressImageFile(file, maxWidth, callback) {
  const reader = new FileReader();
  reader.onload = (e) => {
    const img = new Image();
    img.onload = () => {
      const scale = Math.min(1, maxWidth / img.width);
      const canvas = document.createElement("canvas");
      canvas.width = Math.max(1, Math.round(img.width * scale));
      canvas.height = Math.max(1, Math.round(img.height * scale));
      const ctx = canvas.getContext("2d");
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      callback(canvas.toDataURL("image/jpeg", 0.78));
    };
    img.onerror = () => alert("Could not read image file. Try a JPG or PNG.");
    img.src = e.target.result;
  };
  reader.readAsDataURL(file);
}

async function handleProfileImageUpload(event, targetType, fromEditDrawer = false) {
  if (!currentUser) return;
  const inputEl = event.target;
  const file = inputEl.files && inputEl.files[0];
  if (!file) return;

  const maxW = targetType === "cover" ? 960 : 320;
  compressImageFile(file, maxW, async (dataUrl) => {
    inputEl.value = "";

    if (fromEditDrawer) {
      if (targetType === "avatar") {
        document.getElementById("fbEditAvatarUrl").value = dataUrl;
        currentUser.avatarUrl = dataUrl;
      }
      if (targetType === "cover") {
        document.getElementById("fbEditCoverUrl").value = dataUrl;
        currentUser.coverUrl = dataUrl;
      }
      viewedProfileUser = currentUser;
      refreshHeaderUserChrome();
      renderFacebookProfile();
      return;
    }

    if (targetType === "avatar") currentUser.avatarUrl = dataUrl;
    if (targetType === "cover") currentUser.coverUrl = dataUrl;
    viewedProfileUser = currentUser;
    refreshHeaderUserChrome();
    renderFacebookProfile();

    const payload = {
      username: currentUser.username,
      bio: currentUser.bio || "",
      preferredLanguage: currentLang,
      avatarUrl: currentUser.avatarUrl || "",
      coverUrl: currentUser.coverUrl || ""
    };

    try {
      const res = await fetch(`/api/users/${currentUser.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      if (!res.ok) {
        const errText = await res.text();
        alert("Failed to save photo to database. Make sure MySQL columns avatar_url & cover_url are LONGTEXT.\n" + errText);
        return;
      }

      currentUser = await res.json();
      viewedProfileUser = currentUser;
      localStorage.setItem("jc_user", JSON.stringify(currentUser));
      refreshHeaderUserChrome();
      renderFacebookProfile();
    } catch (err) {
      alert("Network error while saving photo: " + err.message);
    }
  });
}

async function saveInlineProfileEdit() {
  if (!currentUser) return;
  const username = document.getElementById("fbEditNameInput").value.trim();
  const bio = document.getElementById("fbEditBioInput").value.trim();
  const avatarUrl = document.getElementById("fbEditAvatarUrl").value.trim();
  const coverUrl = document.getElementById("fbEditCoverUrl").value.trim();
  if (!username) return alert("Please enter a display name.");

  try {
    const res = await fetch(`/api/users/${currentUser.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, bio, avatarUrl, coverUrl, preferredLanguage: currentLang })
    });

    if (!res.ok) {
      const errText = await res.text();
      alert("Could not save profile changes. Check MySQL LONGTEXT columns.\n" + errText);
      return;
    }

    currentUser = await res.json();
    viewedProfileUser = currentUser;
    localStorage.setItem("jc_user", JSON.stringify(currentUser));
    refreshHeaderUserChrome();
    toggleInlineProfileEdit(false);
    renderFacebookProfile();
    await loadAllFromDatabase();
  } catch (err) {
    alert("Error saving profile: " + err.message);
  }
}

function renderFacebookProfile() {
  const u = viewedProfileUser || currentUser;
  if (!u) return;

  const userPosts = allPosts.filter(p => p.authorHandle === u.handle);
  const isMe = currentUser && currentUser.id === u.id;
  const following = isFollowingUser(u.handle);

  const coverBox = document.getElementById("fbCoverPhotoBox");
  if (coverBox) {
    coverBox.style.backgroundImage = u.coverUrl
      ? `url('${u.coverUrl.replace(/'/g, "\\'")}')`
      : "linear-gradient(120deg, #1d4ed8, #4f46e5, #0f172a)";
  }

  document.getElementById("fbCoverUploadLabel").style.display = isMe ? "inline-flex" : "none";
  document.getElementById("fbAvatarUploadLabel").style.display = isMe ? "flex" : "none";

  document.getElementById("fbProfAvatar").innerHTML = renderAvatarInner(u, u.avatarUrl);
  document.getElementById("fbProfName").textContent = u.username;
  document.getElementById("fbProfHandle").textContent = u.handle;
  document.getElementById("fbProfStats").textContent = `${u.followersCount} ${t("followersLabel")} · ${userPosts.length} ${t("profTabPosts")}`;
  document.getElementById("fbProfBio").textContent = u.bio || "Member of Japan Connect";

  const actionsEl = document.getElementById("fbProfActions");
  if (isMe) {
    actionsEl.innerHTML = `<button class="btn btn-primary" onclick="toggleInlineProfileEdit(true)">✏️ ${t("editProfileTitle")}</button>`;
  } else {
    actionsEl.innerHTML = `
      <button class="btn ${following ? "btn-outline" : "btn-primary"}" onclick="followUser(${u.id})">
        ${following ? t("followingBtn") : t("followBtn")}
      </button>
      <button class="btn btn-outline" onclick="selectChatByUserId(${u.id});switchTab('chat')">💬 ${t("chat")}</button>
    `;
  }

  document.getElementById("fbProfIntroDetails").innerHTML = `
    <div>🌐 <strong>Language:</strong> ${u.preferredLanguage === "ja" ? "日本語 (Japanese)" : "English"}</div>
    <div>👥 <strong>${t("followersLabel")}:</strong> ${u.followersCount}</div>
    <div>📝 <strong>${t("profTabPosts")}:</strong> ${userPosts.length}</div>
    <div>📍 <strong>Community:</strong> Japan Connect</div>
  `;

  const mainCol = document.getElementById("fbProfMainContent");
  if (!mainCol) return;

  if (activeProfileSubTab === "about") {
    mainCol.innerHTML = `
      <div class="card">
        <h3 style="margin-bottom:12px;">ℹ️ ${t("profTabAbout")} — ${escapeHtml(u.username)}</h3>
        <div style="display:flex;flex-direction:column;gap:10px;font-size:14px;">
          <div><strong>Handle:</strong> ${escapeHtml(u.handle)}</div>
          <div><strong>Bio:</strong> ${escapeHtml(u.bio || "No bio added yet.")}</div>
          <div><strong>Preferred Language:</strong> ${u.preferredLanguage === "ja" ? "日本語 (Japanese)" : "English"}</div>
          <div><strong>Followers:</strong> ${u.followersCount}</div>
        </div>
      </div>
    `;
    return;
  }

  if (activeProfileSubTab === "friends") {
    const followingHandles = parseCsvSet(u.followingHandles);
    const followingUsers = allUsers.filter(member => followingHandles.has(member.handle));
    mainCol.innerHTML = `
      <div class="card">
        <h3 style="margin-bottom:12px;">👥 ${t("profTabFriends")} (${followingUsers.length})</h3>
        ${followingUsers.length === 0
          ? `<div class="empty-state">Not following anyone yet.</div>`
          : `<div class="members-grid">
              ${followingUsers.map(m => `
                <div class="member-card" style="cursor:pointer;" onclick="openFacebookProfile(allUsers.find(x => x.id === ${m.id}))">
                  <div style="display:flex;align-items:center;gap:10px;">
                    <div class="avatar">${renderAvatarInner(m, m.avatarUrl)}</div>
                    <div>
                      <strong>${escapeHtml(m.username)}</strong>
                      <div style="font-size:12px;color:var(--text-muted);">${escapeHtml(m.handle)}</div>
                    </div>
                  </div>
                </div>
              `).join("")}
            </div>`}
      </div>
    `;
    return;
  }

  if (userPosts.length === 0) {
    mainCol.innerHTML = `<div class="card"><div class="empty-state">No posts shared yet.</div></div>`;
  } else {
    mainCol.innerHTML = userPosts.map(p => renderSinglePostCard(p)).join("");
  }
}

// AUTH & GUEST MODE
function setAuthMode(mode) {
  authMode = mode;
  document.getElementById("tabLoginBtn").classList.toggle("active", mode === "login");
  document.getElementById("tabRegisterBtn").classList.toggle("active", mode === "register");
  document.getElementById("registerNameGroup").style.display = mode === "register" ? "block" : "none";
  document.getElementById("authSubmitBtn").textContent = mode === "login" ? t("tabLogin") : t("tabRegister");
  document.getElementById("authError").style.display = "none";
}

async function submitAuth() {
  const email = document.getElementById("authEmail").value.trim();
  const password = document.getElementById("authPassword").value;
  const username = document.getElementById("authUsername").value.trim();
  const errEl = document.getElementById("authError");
  errEl.style.display = "none";

  const endpoint = authMode === "login" ? "/api/auth/login" : "/api/auth/register";
  const payload = authMode === "login"
    ? { email, password }
    : { email, password, username, preferredLanguage: currentLang };

  try {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    const data = await res.json();
    if (!res.ok) {
      errEl.textContent = data.error || "Authentication failed.";
      errEl.style.display = "block";
      return;
    }
    currentUser = data;
    guestMode = false;
    localStorage.setItem("jc_user", JSON.stringify(currentUser));
    enterAppAfterAuth();
  } catch (e) {
    errEl.textContent = "Server connection error. Make sure Spring Boot is running.";
    errEl.style.display = "block";
  }
}

function enterGuestHelpMode() {
  guestMode = true;
  currentUser = null;
  document.getElementById("loginScreen").style.display = "none";
  document.getElementById("guestBanner").style.display = "flex";
  refreshHeaderUserChrome();
  switchTab("help");
  loadAllFromDatabase();
}

function showLoginModal() {
  document.getElementById("loginScreen").style.display = "flex";
}

function enterAppAfterAuth() {
  document.getElementById("loginScreen").style.display = "none";
  document.getElementById("guestBanner").style.display = "none";
  refreshHeaderUserChrome();
  if (currentUser.preferredLanguage) {
    changeLanguage(currentUser.preferredLanguage);
  }
  loadAllFromDatabase();
}

function requireAuth() {
  if (currentUser) return true;
  showLoginModal();
  return false;
}

function handleProfileClick() {
  if (!currentUser) {
    showLoginModal();
    return;
  }
  document.getElementById("notifDropdown").classList.remove("show");
  document.getElementById("profileDropdown").classList.toggle("show");
}

function logout() {
  currentUser = null;
  guestMode = false;
  localStorage.removeItem("jc_user");
  document.getElementById("profileDropdown").classList.remove("show");
  document.getElementById("loginScreen").style.display = "flex";
}

// NAVIGATION & MODALS
function switchTab(tab) {
  document.querySelectorAll(".section-view").forEach(v => v.classList.remove("active"));
  document.querySelectorAll(".nav-item").forEach(n => n.classList.remove("active"));
  const view = document.getElementById(`view-${tab}`);
  const nav = document.getElementById(`nav-${tab}`);
  if (view) view.classList.add("active");
  if (nav) nav.classList.add("active");
}

function closeModal(id) {
  const el = document.getElementById(id);
  if (el) el.classList.remove("show");
}

function openEmergencyModal() {
  document.getElementById("emergencyModal").classList.add("show");
}

// HELPERS
function escapeHtml(str) {
  if (str === null || str === undefined) return "";
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function getInitial(name) {
  return (name || "U").trim().charAt(0).toUpperCase();
}

function parseCsvSet(csv) {
  if (!csv) return new Set();
  return new Set(csv.split(",").map(s => s.trim()).filter(Boolean));
}

function formatDateTime(dtStr) {
  if (!dtStr) return "";
  const d = new Date(dtStr);
  if (isNaN(d.getTime())) return dtStr;
  return d.toLocaleString([], { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" });
}

// LOAD DATA FROM MYSQL
async function loadAllFromDatabase() {
  try {
    const reqs = [
      fetch("/api/posts").then(r => r.json()),
      fetch("/api/rooms").then(r => r.json()),
      fetch("/api/videos").then(r => r.json()),
      fetch("/api/events").then(r => r.json()),
      fetch("/api/chat").then(r => r.json()),
      fetch("/api/users").then(r => r.json()),
      fetch("/api/places").then(r => r.json())
    ];
    if (currentUser && currentUser.id) {
      reqs.push(fetch(`/api/notifications/daily?userId=${currentUser.id}`).then(r => r.json()));
    }
    const [posts, rooms, videos, events, messages, users, places, notifs] = await Promise.all(reqs);
    allPosts = posts || [];
    allRooms = rooms || [];
    allVideos = videos || [];
    allEvents = events || [];
    allMessages = messages || [];
    allUsers = users || [];
    allPlaces = places || [];
    allNotifications = notifs || [];

    if (currentUser) {
      const freshMe = allUsers.find(u => u.id === currentUser.id);
      if (freshMe) {
        currentUser = freshMe;
        localStorage.setItem("jc_user", JSON.stringify(currentUser));
        refreshHeaderUserChrome();
      }
    }

    if (viewedProfileUser) {
      viewedProfileUser = allUsers.find(u => u.id === viewedProfileUser.id) || viewedProfileUser;
    }

    renderAll();
  } catch (e) {
    renderRightDailyVocab();
    renderHelpGuides();
    renderPhrases();
    renderChecklist();
  }
}

function renderAll() {
  renderRightDailyVocab();
  renderHomePlacesStrip();
  renderPosts();
  if (document.getElementById("view-profile")?.classList.contains("active")) {
    renderFacebookProfile();
  }
  renderHelpGuides();
  renderPhrases();
  renderChecklist();
  renderPlaces();
  renderMembersSidebar();
  renderChat();
  renderRooms();
  renderVideos();
  renderEvents();
  renderNotifications();
}

// MULTI-SELECT CATEGORY FILTERS (POSTS)
function togglePostCategoryFilter(cat) {
  if (cat === "ALL") selectedPostCategories.clear();
  else if (selectedPostCategories.has(cat)) selectedPostCategories.delete(cat);
  else selectedPostCategories.add(cat);
  syncPostFilterChips();
  renderPosts();
}

function clearPostCategoryFilters() {
  selectedPostCategories.clear();
  syncPostFilterChips();
  renderPosts();
}

function syncPostFilterChips() {
  document.querySelectorAll("#categoryFilters .filter-chip").forEach(btn => {
    const cat = btn.getAttribute("data-cat");
    btn.classList.toggle("active", cat === "ALL" ? selectedPostCategories.size === 0 : selectedPostCategories.has(cat));
  });
}

// FACEBOOK-STYLE POSTS & THREADED COMMENTS
function parsePostComments(commentsJson) {
  if (!commentsJson) return [];
  const trimmed = commentsJson.trim();
  if (trimmed.startsWith("[")) {
    try {
      const parsed = JSON.parse(trimmed);
      return Array.isArray(parsed) ? parsed : [];
    } catch (_) {}
  }
  return trimmed.split("||").filter(Boolean).map((line, idx) => ({
    id: "legacy_" + idx,
    authorName: "Member",
    authorHandle: "@member",
    text: line,
    createdAt: "",
    replies: []
  }));
}

async function createPost() {
  if (!requireAuth()) return;
  const title = document.getElementById("postTitle").value.trim();
  const category = document.getElementById("postCategory").value;
  const content = document.getElementById("postContent").value.trim();
  const imageUrl = document.getElementById("postImage").value.trim();
  if (!title && !content) return alert("Please enter a title or message.");

  await fetch("/api/posts", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      authorName: currentUser.username,
      authorHandle: currentUser.handle,
      category,
      title: title || category,
      content,
      imageUrl,
      commentsJson: "[]"
    })
  });

  document.getElementById("postTitle").value = "";
  document.getElementById("postContent").value = "";
  document.getElementById("postImage").value = "";
  await loadAllFromDatabase();
}

async function toggleLikePost(id) {
  if (!requireAuth()) return;
  await fetch(`/api/posts/${id}/like`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ handle: currentUser.handle })
  });
  await loadAllFromDatabase();
}

async function addCommentToPost(postId) {
  if (!requireAuth()) return;
  const input = document.getElementById(`commentInput-${postId}`);
  const text = input ? input.value.trim() : "";
  if (!text) return;

  const post = allPosts.find(p => p.id === postId);
  if (!post) return;
  const comments = parsePostComments(post.commentsJson);
  comments.push({
    id: "c_" + Date.now(),
    authorName: currentUser.username,
    authorHandle: currentUser.handle,
    text,
    createdAt: new Date().toISOString(),
    replies: []
  });

  await fetch(`/api/posts/${postId}/comment`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ commentsJson: JSON.stringify(comments) })
  });
  await loadAllFromDatabase();
}

function toggleReplyBox(postId, commentId) {
  if (!requireAuth()) return;
  const box = document.getElementById(`replyBox-${postId}-${commentId}`);
  if (box) {
    box.style.display = box.style.display === "none" ? "flex" : "none";
    const inp = box.querySelector("input");
    if (inp) inp.focus();
  }
}

async function addReplyToComment(postId, commentId) {
  if (!requireAuth()) return;
  const input = document.getElementById(`replyInput-${postId}-${commentId}`);
  const text = input ? input.value.trim() : "";
  if (!text) return;

  const post = allPosts.find(p => p.id === postId);
  if (!post) return;
  const comments = parsePostComments(post.commentsJson);
  const target = comments.find(c => c.id === commentId);
  if (!target) return;
  if (!Array.isArray(target.replies)) target.replies = [];
  target.replies.push({
    id: "r_" + Date.now(),
    authorName: currentUser.username,
    authorHandle: currentUser.handle,
    text,
    createdAt: new Date().toISOString()
  });

  await fetch(`/api/posts/${postId}/comment`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ commentsJson: JSON.stringify(comments) })
  });
  await loadAllFromDatabase();
}

async function deletePost(id) {
  if (!requireAuth()) return;
  await fetch(`/api/posts/${id}`, { method: "DELETE" });
  await loadAllFromDatabase();
}

function focusPostComment(postId) {
  if (!requireAuth()) return;
  const inp = document.getElementById(`commentInput-${postId}`);
  if (inp) inp.focus();
}

function sharePost(postId) {
  const post = allPosts.find(p => p.id === postId);
  if (!post) return;
  const shareText = `${post.title} — ${post.content}`;
  if (navigator.clipboard) {
    navigator.clipboard.writeText(shareText);
    alert("Post copied to clipboard!");
  }
}

function renderSinglePostCard(p) {
  const likedSet = parseCsvSet(p.likedByHandles);
  const isLiked = currentUser && likedSet.has(currentUser.handle);
  const comments = parsePostComments(p.commentsJson);
  const totalReplies = comments.reduce((acc, c) => acc + (c.replies ? c.replies.length : 0), 0);
  const totalCommentsCount = comments.length + totalReplies;
  const isOwner = currentUser && currentUser.handle === p.authorHandle;
  const authorObj = allUsers.find(u => u.handle === p.authorHandle);

  return `
    <div class="card fb-post-card" id="postCard-${p.id}">
      <div class="post-header">
        <div class="post-author" onclick="openUserProfileByHandle('${escapeHtml(p.authorHandle)}')">
          <div class="avatar" style="width:40px;height:40px;font-size:15px;">${renderAvatarInner(p.authorName, authorObj?.avatarUrl)}</div>
          <div>
            <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
              <strong style="font-size:14.5px;">${escapeHtml(p.authorName)}</strong>
              <span class="cat-tag">${escapeHtml(p.category)}</span>
            </div>
            <div style="font-size:12px;color:var(--text-muted);">${escapeHtml(p.authorHandle)} · ${formatDateTime(p.createdAt)}</div>
          </div>
        </div>
        ${isOwner ? `<button class="btn-link" style="color:#ef4444;" onclick="deletePost(${p.id})">🗑️ ${t("deleteBtn")}</button>` : ""}
      </div>

      ${p.title ? `<h4 style="font-size:16px;margin-bottom:6px;">${escapeHtml(p.title)}</h4>` : ""}
      <p style="font-size:14px;line-height:1.5;white-space:pre-line;">${escapeHtml(p.content)}</p>
      ${p.imageUrl ? `<img src="${escapeHtml(p.imageUrl)}" class="post-img" alt="Post attachment" onerror="this.style.display='none'">` : ""}

      <div class="fb-stats-row">
        <span>👍 ${p.likesCount}</span>
        <span>${totalCommentsCount} ${t("commentBtn")}</span>
      </div>

      <div class="fb-action-bar">
        <button class="fb-action-btn ${isLiked ? "liked" : ""}" onclick="toggleLikePost(${p.id})">
          ${isLiked ? "👍 Liked" : `👍 ${t("likeBtn")}`}
        </button>
        <button class="fb-action-btn" onclick="focusPostComment(${p.id})">
          💬 ${t("commentBtn")}
        </button>
        <button class="fb-action-btn" onclick="sharePost(${p.id})">
          ↗️ ${t("shareBtn")}
        </button>
      </div>

      <div class="fb-comments-section">
        ${comments.map(c => `
          <div style="margin-bottom:8px;">
            <div class="fb-comment-row">
              <div class="avatar" style="width:28px;height:28px;font-size:11px;flex-shrink:0;">${escapeHtml(getInitial(c.authorName))}</div>
              <div style="flex:1;">
                <div class="fb-comment-bubble">
                  <strong style="font-size:12.5px;display:block;">${escapeHtml(c.authorName)}</strong>
                  <span style="font-size:13px;">${escapeHtml(c.text)}</span>
                </div>
                <div class="fb-comment-meta">
                  <button onclick="toggleReplyBox(${p.id}, '${escapeHtml(c.id)}')">Reply</button>
                  <span>${formatDateTime(c.createdAt)}</span>
                </div>
              </div>
            </div>

            ${Array.isArray(c.replies) && c.replies.length > 0 ? `
              <div class="fb-replies-list">
                ${c.replies.map(r => `
                  <div class="fb-comment-row">
                    <div class="avatar" style="width:24px;height:24px;font-size:10px;flex-shrink:0;">${escapeHtml(getInitial(r.authorName))}</div>
                    <div class="fb-comment-bubble">
                      <strong style="font-size:12px;display:block;">${escapeHtml(r.authorName)}</strong>
                      <span style="font-size:12.5px;">${escapeHtml(r.text)}</span>
                    </div>
                  </div>
                `).join("")}
              </div>
            ` : ""}

            <div id="replyBox-${p.id}-${escapeHtml(c.id)}" class="fb-comment-input-wrap" style="display:none;margin-left:36px;">
              <input type="text" id="replyInput-${p.id}-${escapeHtml(c.id)}" placeholder="Write a reply..." class="fb-comment-pill-input" onkeydown="if(event.key==='Enter')addReplyToComment(${p.id}, '${escapeHtml(c.id)}')">
              <button class="btn btn-primary" style="padding:6px 12px;font-size:12px;border-radius:999px;" onclick="addReplyToComment(${p.id}, '${escapeHtml(c.id)}')">Reply</button>
            </div>
          </div>
        `).join("")}

        <div class="fb-comment-input-wrap">
          <div class="avatar" style="width:28px;height:28px;font-size:11px;flex-shrink:0;">${currentUser ? renderAvatarInner(currentUser, currentUser.avatarUrl) : "G"}</div>
          <input type="text" id="commentInput-${p.id}" placeholder="Write a comment..." class="fb-comment-pill-input" onkeydown="if(event.key==='Enter')addCommentToPost(${p.id})">
          <button class="btn btn-primary" style="padding:6px 14px;font-size:12px;border-radius:999px;" onclick="addCommentToPost(${p.id})">Send</button>
        </div>
      </div>
    </div>
  `;
}

function renderPosts() {
  const container = document.getElementById("feedContainer");
  if (!container) return;

  const q = (document.getElementById("globalSearch")?.value || "").trim().toLowerCase();
  const filtered = allPosts.filter(p => {
    const matchesCat = selectedPostCategories.size === 0 || selectedPostCategories.has(p.category);
    const matchesSearch = !q ||
      (p.title || "").toLowerCase().includes(q) ||
      (p.content || "").toLowerCase().includes(q) ||
      (p.authorName || "").toLowerCase().includes(q) ||
      (p.authorHandle || "").toLowerCase().includes(q) ||
      (p.category || "").toLowerCase().includes(q);
    return matchesCat && matchesSearch;
  });

  if (filtered.length === 0) {
    container.innerHTML = `<div class="card"><div class="empty-state">No posts match your current filters. Try resetting filters or create the first post above!</div></div>`;
    return;
  }

  container.innerHTML = filtered.map(p => renderSinglePostCard(p)).join("");
}

// EMERGENCY & SURVIVAL GUIDES
function openHelpTopic(topic) {
  switchTab("help");
  selectedHelpTopics.clear();
  if (topic !== "all") selectedHelpTopics.add(topic);
  syncHelpTopicChips();
  renderHelpGuides();
}

function toggleHelpTopic(topic) {
  if (topic === "all") selectedHelpTopics.clear();
  else if (selectedHelpTopics.has(topic)) selectedHelpTopics.delete(topic);
  else selectedHelpTopics.add(topic);
  syncHelpTopicChips();
  renderHelpGuides();
}

function syncHelpTopicChips() {
  document.querySelectorAll("#helpTopicFilters .filter-chip").forEach(btn => {
    const tpc = btn.getAttribute("data-topic");
    btn.classList.toggle("active", tpc === "all" ? selectedHelpTopics.size === 0 : selectedHelpTopics.has(tpc));
  });
}

function renderHelpGuides() {
  const container = document.getElementById("helpGuidesContainer");
  if (!container) return;
  const list = selectedHelpTopics.size === 0
    ? HELP_GUIDES
    : HELP_GUIDES.filter(g => selectedHelpTopics.has(g.topic));

  container.innerHTML = list.map(g => `
    <div class="help-guide-card">
      <span class="cat-tag" style="align-self:flex-start;">${escapeHtml(g.badge)}</span>
      <h3 style="font-size:16px;">${escapeHtml(g.title)}</h3>
      <ol class="help-steps-list">
        ${g.steps.map(s => `<li>${escapeHtml(s)}</li>`).join("")}
      </ol>
    </div>
  `).join("");
}

// POINT & SPEAK SURVIVAL JAPANESE
function togglePhraseFilter(cat) {
  if (cat === "ALL") selectedPhraseCategories.clear();
  else if (selectedPhraseCategories.has(cat)) selectedPhraseCategories.delete(cat);
  else selectedPhraseCategories.add(cat);
  document.querySelectorAll("#phraseCategoryFilters .filter-chip").forEach(btn => {
    const c = btn.getAttribute("data-pcat");
    btn.classList.toggle("active", c === "ALL" ? selectedPhraseCategories.size === 0 : selectedPhraseCategories.has(c));
  });
  renderPhrases();
}

function speakJapaneseText(text) {
  if (!("speechSynthesis" in window)) {
    return alert("Text-to-speech is not supported in this browser.");
  }
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = "ja-JP";
  utter.rate = 0.92;
  window.speechSynthesis.speak(utter);
}

function openPhraseModal(idx) {
  const p = SURVIVAL_PHRASES[idx];
  if (!p) return;
  activeModalPhraseJa = p.ja;
  document.getElementById("phraseModalCategory").textContent = p.category;
  document.getElementById("phraseModalEnglish").textContent = p.en;
  document.getElementById("phraseModalJapanese").textContent = p.ja;
  document.getElementById("phraseModalRomaji").textContent = p.romaji;
  document.getElementById("phraseShowModal").classList.add("show");
}

function speakModalPhrase() {
  if (activeModalPhraseJa) speakJapaneseText(activeModalPhraseJa);
}

function renderPhrases() {
  const grid = document.getElementById("phrasesGrid");
  if (!grid) return;
  const q = (document.getElementById("phraseSearchInput")?.value || "").trim().toLowerCase();

  const list = SURVIVAL_PHRASES.map((p, idx) => ({ ...p, idx })).filter(p => {
    const matchesCat = selectedPhraseCategories.size === 0 || selectedPhraseCategories.has(p.category);
    const matchesSearch = !q ||
      p.en.toLowerCase().includes(q) ||
      p.ja.includes(q) ||
      p.romaji.toLowerCase().includes(q);
    return matchesCat && matchesSearch;
  });

  grid.innerHTML = list.map(p => `
    <div class="phrase-card">
      <span class="cat-tag" style="align-self:flex-start;">${escapeHtml(p.category)}</span>
      <div class="phrase-ja">${escapeHtml(p.ja)}</div>
      <div class="phrase-romaji">${escapeHtml(p.romaji)}</div>
      <div class="phrase-en">${escapeHtml(p.en)}</div>
      <div style="display:flex;gap:8px;margin-top:auto;padding-top:8px;">
        <button class="btn btn-primary" style="flex:1;padding:7px;font-size:12px;" onclick="speakJapaneseText('${escapeHtml(p.ja)}')">🔊 Speak</button>
        <button class="btn btn-outline" style="flex:1;padding:7px;font-size:12px;" onclick="openPhraseModal(${p.idx})">📱 Show Big</button>
      </div>
    </div>
  `).join("");
}

// FIRST-WEEK CHECKLIST
function getChecklistState() {
  try {
    return JSON.parse(localStorage.getItem("jc_checklist") || "{}");
  } catch (_) {
    return {};
  }
}

function toggleChecklistItem(id) {
  const state = getChecklistState();
  state[id] = !state[id];
  localStorage.setItem("jc_checklist", JSON.stringify(state));
  renderChecklist();
}

function renderChecklist() {
  const container = document.getElementById("checklistContainer");
  if (!container) return;
  const state = getChecklistState();
  const doneCount = FIRST_WEEK_CHECKLIST.filter(item => state[item.id]).length;
  const pct = Math.round((doneCount / FIRST_WEEK_CHECKLIST.length) * 100);

  const progText = document.getElementById("checklistProgressText");
  const progBar = document.getElementById("checklistProgressBar");
  if (progText) progText.textContent = `${doneCount} / ${FIRST_WEEK_CHECKLIST.length} Done (${pct}%)`;
  if (progBar) progBar.style.width = `${pct}%`;

  container.innerHTML = FIRST_WEEK_CHECKLIST.map(item => {
    const checked = Boolean(state[item.id]);
    return `
      <label class="checklist-item ${checked ? "done" : ""}">
        <input type="checkbox" ${checked ? "checked" : ""} onchange="toggleChecklistItem('${item.id}')">
        <div>
          <strong style="font-size:14.5px;display:block;margin-bottom:3px;${checked ? "text-decoration:line-through;color:#15803d;" : ""}">${escapeHtml(item.title)}</strong>
          <span style="font-size:12.5px;color:var(--text-muted);line-height:1.45;">${escapeHtml(item.desc)}</span>
        </div>
      </label>
    `;
  }).join("");
}

// POPULAR PLACES
function renderHomePlacesStrip() {
  const container = document.getElementById("homePlacesStrip");
  if (!container) return;
  const featured = allPlaces.slice(0, 4);
  if (featured.length === 0) {
    container.innerHTML = `<div style="font-size:12px;color:var(--text-muted);">Popular places load automatically when connected.</div>`;
    return;
  }
  container.innerHTML = featured.map(p => `
    <div class="place-mini-card" onclick="openPlaceFromHome(${p.id})">
      <div class="place-mini-banner">
        <span>${escapeHtml(p.emoji || "🗾")}</span>
        ${p.imageUrl ? `<img src="${escapeHtml(p.imageUrl)}" alt="${escapeHtml(p.name)}" onerror="this.style.display='none'">` : ""}
        <span class="place-region-badge">${escapeHtml(p.region)}</span>
      </div>
      <div style="padding:8px 10px;">
        <strong style="font-size:12.5px;display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${escapeHtml(p.name)}</strong>
        <div style="font-size:11px;color:var(--text-muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${escapeHtml(p.japaneseName || p.category)}</div>
      </div>
    </div>
  `).join("");
}

function openPlaceFromHome(placeId) {
  const place = allPlaces.find(p => p.id === placeId);
  switchTab("places");
  const searchEl = document.getElementById("placeSearchInput");
  if (searchEl && place) {
    searchEl.value = place.name;
    selectedPlaceCategories.clear();
    syncPlaceFilterChips();
    renderPlaces();
  }
}

function togglePlaceCategoryFilter(cat) {
  if (cat === "ALL") selectedPlaceCategories.clear();
  else if (selectedPlaceCategories.has(cat)) selectedPlaceCategories.delete(cat);
  else selectedPlaceCategories.add(cat);
  syncPlaceFilterChips();
  renderPlaces();
}

function syncPlaceFilterChips() {
  document.querySelectorAll("#placeCategoryFilters .filter-chip").forEach(btn => {
    const c = btn.getAttribute("data-placecat");
    btn.classList.toggle("active", c === "ALL" ? selectedPlaceCategories.size === 0 : selectedPlaceCategories.has(c));
  });
}

function toggleAddPlaceForm() {
  if (!requireAuth()) return;
  const card = document.getElementById("addPlaceCard");
  if (card) card.style.display = card.style.display === "none" ? "block" : "none";
}

async function addPopularPlace() {
  if (!requireAuth()) return;
  const name = document.getElementById("newPlaceName").value.trim();
  const japaneseName = document.getElementById("newPlaceJaName").value.trim();
  const region = document.getElementById("newPlaceRegion").value.trim();
  const category = document.getElementById("newPlaceCategory").value;
  const accessInfo = document.getElementById("newPlaceAccess").value.trim();
  const imageUrl = document.getElementById("newPlaceImage").value.trim();
  const description = document.getElementById("newPlaceDesc").value.trim();
  if (!name) return alert("Please enter a place name.");

  await fetch("/api/places", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, japaneseName, region, category, accessInfo, imageUrl, description })
  });

  ["newPlaceName", "newPlaceJaName", "newPlaceRegion", "newPlaceAccess", "newPlaceImage", "newPlaceDesc"].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.value = "";
  });
  document.getElementById("addPlaceCard").style.display = "none";
  await loadAllFromDatabase();
}

async function toggleLikePopularPlace(id) {
  if (!requireAuth()) return;
  await fetch(`/api/places/${id}/like`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ handle: currentUser.handle })
  });
  await loadAllFromDatabase();
}

function startPostForPlace(placeId) {
  if (!requireAuth()) return;
  const place = allPlaces.find(p => p.id === placeId);
  if (!place) return;
  switchTab("home");
  document.getElementById("postTitle").value = `${place.name} (${place.region}) — Tips & Thoughts`;
  document.getElementById("postCategory").value = "Daily Life & Culture";
  document.getElementById("postImage").value = place.imageUrl || "";
  document.getElementById("postContent").focus();
}

function renderPlaces() {
  const grid = document.getElementById("placesGrid");
  const countEl = document.getElementById("placesCount");
  if (!grid) return;

  const q = (document.getElementById("placeSearchInput")?.value || "").trim().toLowerCase();
  const list = allPlaces.filter(p => {
    const matchesSearch = !q ||
      (p.name || "").toLowerCase().includes(q) ||
      (p.japaneseName || "").toLowerCase().includes(q) ||
      (p.region || "").toLowerCase().includes(q) ||
      (p.description || "").toLowerCase().includes(q);
    const matchesCat = selectedPlaceCategories.size === 0 || selectedPlaceCategories.has(p.category);
    return matchesSearch && matchesCat;
  });

  if (countEl) countEl.textContent = `(${list.length})`;

  if (list.length === 0) {
    grid.innerHTML = `<div class="card" style="grid-column:1/-1;"><div class="empty-state">No matching popular places found. Try clearing filters or add one above!</div></div>`;
    return;
  }

  grid.innerHTML = list.map(p => {
    const likedSet = parseCsvSet(p.likedByHandles);
    const isLiked = currentUser && likedSet.has(currentUser.handle);
    return `
      <div class="place-card">
        <div class="place-card-banner">
          <span>${escapeHtml(p.emoji || "🗾")}</span>
          ${p.imageUrl ? `<img src="${escapeHtml(p.imageUrl)}" class="place-card-img" alt="${escapeHtml(p.name)}" onerror="this.style.display='none'">` : ""}
          <span class="place-region-badge">📍 ${escapeHtml(p.region)}</span>
        </div>
        <div class="place-card-body">
          <div>
            <span class="cat-tag" style="margin-bottom:4px;">${escapeHtml(p.category)}</span>
            <h4 style="font-size:16px;margin-bottom:2px;">${escapeHtml(p.name)}</h4>
            ${p.japaneseName ? `<div style="font-size:12px;color:var(--text-muted);font-weight:600;">${escapeHtml(p.japaneseName)}</div>` : ""}
          </div>
          <p style="font-size:13px;line-height:1.45;">${escapeHtml(p.description)}</p>
          ${p.accessInfo ? `<div style="font-size:11.5px;color:var(--text-muted);">🚃 <strong>Access:</strong> ${escapeHtml(p.accessInfo)}</div>` : ""}
          ${p.bestTime ? `<div style="font-size:11.5px;color:var(--text-muted);">🗓️ <strong>Best Time:</strong> ${escapeHtml(p.bestTime)}</div>` : ""}
          <div style="display:flex;gap:8px;margin-top:auto;padding-top:8px;border-top:1px solid var(--border-light);">
            <button class="btn ${isLiked ? "btn-primary" : "btn-outline"}" style="flex:1;padding:6px 10px;font-size:12px;" onclick="toggleLikePopularPlace(${p.id})">❤️ ${p.likesCount}</button>
            <button class="btn btn-outline" style="flex:1;padding:6px 10px;font-size:12px;" onclick="startPostForPlace(${p.id})">✍️ Post</button>
          </div>
        </div>
      </div>
    `;
  }).join("");
}

// LIVE ROOMS & APPOINTMENT BOOKING
async function createRoom() {
  if (!requireAuth()) return;
  const title = document.getElementById("newRoomTitle").value.trim();
  const topic = document.getElementById("newRoomTopic").value;
  const rawTime = document.getElementById("newRoomTime").value;
  const maxSeats = parseInt(document.getElementById("newRoomMaxSeats").value, 10) || 10;
  if (!title) return alert("Please enter a session topic.");

  const scheduledTime = rawTime ? formatDateTime(rawTime) : "Live Now";
  await fetch("/api/rooms", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      title,
      topic,
      scheduledTime,
      maxSeats,
      hostName: currentUser.username,
      hostHandle: currentUser.handle
    })
  });

  document.getElementById("newRoomTitle").value = "";
  document.getElementById("newRoomTime").value = "";
  await loadAllFromDatabase();
}

async function toggleBookRoom(roomId) {
  if (!requireAuth()) return;
  const res = await fetch(`/api/rooms/${roomId}/book`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ handle: currentUser.handle })
  });
  if (!res.ok) {
    const err = await res.json();
    alert(err.error || "Unable to book seat.");
  }
  await loadAllFromDatabase();
}

function joinAudioRoomModal(roomId) {
  const room = allRooms.find(r => r.id === roomId);
  if (!room) return;
  document.getElementById("modalRoomTitle").textContent = `${room.title} (${room.topic || "Q&A"})`;
  document.getElementById("modalRoomHost").textContent = `Hosted by ${room.hostName} (${room.hostHandle}) · ${room.scheduledTime || "Live Now"}`;
  const attendees = Array.from(parseCsvSet(room.bookedHandles));
  document.getElementById("modalRoomAttendees").textContent = attendees.length
    ? `Booked Participants (${attendees.length}/${room.maxSeats || 10}): ${attendees.join(", ")}`
    : "No participants booked yet.";
  document.getElementById("audioRoomModal").classList.add("show");
}

function toggleRaiseHand() {
  const btn = document.getElementById("raiseHandBtn");
  btn.textContent = btn.textContent.includes("Raised") ? "✋ Raise Hand" : "✋ Hand Raised!";
}

function toggleMic() {
  const btn = document.getElementById("micBtn");
  btn.textContent = btn.textContent.includes("ON") ? "🔇 Mic Muted" : "🎙️ Mic ON";
}

async function closeRoom(id) {
  if (!requireAuth()) return;
  await fetch(`/api/rooms/${id}`, { method: "DELETE" });
  await loadAllFromDatabase();
}

function renderRooms() {
  const grid = document.getElementById("allLiveRooms");
  if (!grid) return;

  if (allRooms.length === 0) {
    grid.innerHTML = `<div class="card" style="grid-column:1/-1;"><div class="empty-state">No Live sessions scheduled right now. Start one above to help newcomers!</div></div>`;
    return;
  }

  grid.innerHTML = allRooms.map(r => {
    const bookedSet = parseCsvSet(r.bookedHandles);
    const maxSeats = r.maxSeats || 10;
    const isBooked = currentUser && bookedSet.has(currentUser.handle);
    const isHost = currentUser && currentUser.handle === r.hostHandle;
    const isFull = bookedSet.size >= maxSeats;
    const pct = Math.min(100, Math.round((bookedSet.size / maxSeats) * 100));

    return `
      <div class="live-card">
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <span class="live-badge">● ${escapeHtml(r.scheduledTime || "LIVE NOW")}</span>
          <span style="font-size:11.5px;background:rgba(255,255,255,0.15);padding:2px 8px;border-radius:999px;">${escapeHtml(r.topic || "Q&A")}</span>
        </div>
        <h4 style="font-size:16px;">${escapeHtml(r.title)}</h4>
        <div style="font-size:12.5px;opacity:0.88;">Host: ${escapeHtml(r.hostName)} (${escapeHtml(r.hostHandle)})</div>
        <div style="font-size:12px;opacity:0.9;">Seats Booked: <strong>${bookedSet.size} / ${maxSeats}</strong></div>
        <div class="seat-bar"><div class="seat-bar-fill" style="width:${pct}%;"></div></div>
        <div style="display:flex;gap:8px;margin-top:8px;flex-wrap:wrap;">
          ${!isHost ? `
            <button class="btn ${isBooked ? "btn-outline" : "btn-primary"}" style="flex:1;font-size:12px;" ${!isBooked && isFull ? "disabled" : ""} onclick="toggleBookRoom(${r.id})">
              ${isBooked ? "✓ Seat Booked (Cancel)" : (isFull ? "Session Full" : "📅 Book Seat")}
            </button>
          ` : ""}
          <button class="btn btn-light" style="flex:1;font-size:12px;" onclick="joinAudioRoomModal(${r.id})">🎙️ Enter Live</button>
          ${isHost ? `<button class="btn btn-danger" style="font-size:12px;padding:7px 10px;" onclick="closeRoom(${r.id})">End</button>` : ""}
        </div>
      </div>
    `;
  }).join("");
}

// TIKTOK-STYLE SHORT VIDEOS & LOCAL VIDEO UPLOAD
function toggleVideoUploadBox() {
  if (!requireAuth()) return;
  const box = document.getElementById("videoUploadBox");
  if (box) box.style.display = box.style.display === "none" ? "block" : "none";
}

function handleVideoFileSelect(event) {
  const file = event.target.files && event.target.files[0];
  if (!file) return;
  if (file.size > 15 * 1024 * 1024) {
    alert("Please select a short video under 15MB, or paste a YouTube/MP4 URL.");
    return;
  }
  const label = document.getElementById("videoFileLabel");
  if (label) label.textContent = file.name.slice(0, 18);

  const reader = new FileReader();
  reader.onload = (e) => {
    pendingVideoDataUrl = e.target.result;
  };
  reader.readAsDataURL(file);
}

function renderTikTokMedia(url, title, description, tag) {
  if (url) {
    const ytMatch = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/shorts\/)([a-zA-Z0-9_-]{6,})/);
    if (ytMatch) {
      return `<iframe class="tiktok-media" src="https://www.youtube.com/embed/${ytMatch[1]}?loop=1&playlist=${ytMatch[1]}" allowfullscreen></iframe>`;
    }
    if (url.startsWith("data:video/") || url.match(/\.(mp4|webm|ogg)(\?.*)?$/i)) {
      return `<video class="tiktok-media" src="${escapeHtml(url)}" playsinline loop controls></video>`;
    }
  }
  return `
    <div class="tiktok-text-reel">
      <span class="cat-tag" style="align-self:flex-start;margin-bottom:12px;">${escapeHtml(tag || "#SurvivalTip")}</span>
      <h3 style="font-size:22px;line-height:1.3;margin-bottom:12px;">${escapeHtml(title)}</h3>
      <p style="font-size:14.5px;line-height:1.6;color:#e2e8f0;">${escapeHtml(description || "Swipe up for more Japan survival tips!")}</p>
    </div>
  `;
}

async function addShortVideo() {
  if (!requireAuth()) return;
  const title = document.getElementById("newVideoTitle").value.trim();
  const urlInput = document.getElementById("newVideoUrl").value.trim();
  const tag = document.getElementById("newVideoTag").value;
  const description = document.getElementById("newVideoDesc").value.trim();
  const finalVideoUrl = pendingVideoDataUrl || urlInput;

  if (!title) return alert("Please enter a video title.");

  await fetch("/api/videos", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      authorName: currentUser.username,
      authorHandle: currentUser.handle,
      title,
      videoUrl: finalVideoUrl,
      tag,
      description
    })
  });

  pendingVideoDataUrl = "";
  document.getElementById("newVideoTitle").value = "";
  document.getElementById("newVideoUrl").value = "";
  document.getElementById("newVideoDesc").value = "";
  const fileInp = document.getElementById("newVideoFile");
  if (fileInp) fileInp.value = "";
  const label = document.getElementById("videoFileLabel");
  if (label) label.textContent = t("chooseVideoFileBtn");
  document.getElementById("videoUploadBox").style.display = "none";

  await loadAllFromDatabase();
}

async function toggleLikeVideo(id) {
  if (!requireAuth()) return;
  await fetch(`/api/videos/${id}/like`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ handle: currentUser.handle })
  });
  await loadAllFromDatabase();
}

async function deleteVideo(id) {
  if (!requireAuth()) return;
  await fetch(`/api/videos/${id}`, { method: "DELETE" });
  await loadAllFromDatabase();
}

function shareVideoTip(title) {
  if (navigator.clipboard) {
    navigator.clipboard.writeText(`Japan Connect Short Tip: ${title}`);
    alert("Reel link/title copied!");
  }
}

function renderVideos() {
  const container = document.getElementById("videoFeedContainer");
  if (!container) return;

  if (allVideos.length === 0) {
    container.innerHTML = `<div style="padding:40px 20px;text-align:center;color:#cbd5e1;">No reels yet. Tap <strong>+ Upload Video</strong> above to share the first TikTok-style tip!</div>`;
    return;
  }

  container.innerHTML = allVideos.map(v => {
    const likedSet = parseCsvSet(v.likedByHandles);
    const isLiked = currentUser && likedSet.has(currentUser.handle);
    const isOwner = currentUser && currentUser.handle === v.authorHandle;

    return `
      <div class="tiktok-slide">
        ${renderTikTokMedia(v.videoUrl, v.title, v.description, v.tag)}

        <div class="tiktok-overlay-bottom">
          <div style="font-weight:700;font-size:14px;margin-bottom:3px;">${escapeHtml(v.authorHandle)} · <span style="color:#93c5fd;">${escapeHtml(v.tag || "#SurvivalTip")}</span></div>
          <div style="font-weight:800;font-size:15px;margin-bottom:2px;">${escapeHtml(v.title)}</div>
          ${v.description ? `<div style="font-size:12.5px;opacity:0.9;">${escapeHtml(v.description)}</div>` : ""}
        </div>

        <div class="tiktok-right-rail">
          <div class="avatar" style="width:42px;height:42px;border:2px solid #fff;cursor:pointer;" onclick="openUserProfileByHandle('${escapeHtml(v.authorHandle)}')">
            ${escapeHtml(getInitial(v.authorName))}
          </div>
          <button class="tiktok-rail-btn ${isLiked ? "liked" : ""}" onclick="toggleLikeVideo(${v.id})">❤️</button>
          <div class="tiktok-rail-count">${v.likesCount}</div>

          <button class="tiktok-rail-btn" onclick="shareVideoTip('${escapeHtml(v.title)}')">↗️</button>
          <div class="tiktok-rail-count">Share</div>

          ${isOwner ? `<button class="tiktok-rail-btn" style="background:rgba(220,38,38,0.8);" onclick="deleteVideo(${v.id})">🗑️</button>` : ""}
        </div>
      </div>
    `;
  }).join("");
}

// EVENTS & GOOGLE MAPS
async function createEvent() {
  if (!requireAuth()) return;
  const title = document.getElementById("evTitle").value.trim();
  const rawDate = document.getElementById("evDate").value;
  const location = document.getElementById("evLoc").value.trim();
  const description = document.getElementById("evDesc").value.trim();
  if (!title || !location) return alert("Please enter an event name and location.");

  const eventDate = rawDate ? formatDateTime(rawDate) : "Upcoming";
  await fetch("/api/events", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      title,
      eventDate,
      location,
      mapQuery: location,
      description
    })
  });

  document.getElementById("evTitle").value = "";
  document.getElementById("evDate").value = "";
  document.getElementById("evLoc").value = "";
  document.getElementById("evDesc").value = "";
  await loadAllFromDatabase();
}

async function toggleJoinEvent(id) {
  if (!requireAuth()) return;
  await fetch(`/api/events/${id}/join`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ handle: currentUser.handle })
  });
  await loadAllFromDatabase();
}

function renderEvents() {
  const container = document.getElementById("eventsContainer");
  if (!container) return;

  if (allEvents.length === 0) {
    container.innerHTML = `<div class="card"><div class="empty-state">No events yet. Create one above!</div></div>`;
    return;
  }

  container.innerHTML = allEvents.map(ev => {
    const joinedSet = parseCsvSet(ev.attendeeHandles);
    const isJoined = currentUser && joinedSet.has(currentUser.handle);
    const mapEncoded = encodeURIComponent(ev.mapQuery || ev.location || "Tokyo Japan");

    return `
      <div class="event-card-item">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;flex-wrap:wrap;">
          <div>
            <span class="cat-tag" style="margin-bottom:4px;">📅 ${escapeHtml(ev.eventDate)}</span>
            <h4 style="font-size:17px;margin-bottom:4px;">${escapeHtml(ev.title)}</h4>
            <div style="font-size:13px;color:var(--text-muted);margin-bottom:6px;">
              📍 <strong>${escapeHtml(ev.location)}</strong> ·
              <a href="https://www.google.com/maps/search/?api=1&query=${mapEncoded}" target="_blank" rel="noopener" style="color:var(--primary);font-weight:600;">Open in Google Maps ↗</a>
            </div>
            ${ev.description ? `<p style="font-size:13.5px;line-height:1.45;">${escapeHtml(ev.description)}</p>` : ""}
          </div>
          <button class="btn ${isJoined ? "btn-outline" : "btn-primary"}" onclick="toggleJoinEvent(${ev.id})">
            ${isJoined ? `✓ Going (${ev.attendeesCount})` : `🙋 Join Event (${ev.attendeesCount})`}
          </button>
        </div>
        <iframe
          class="event-map-frame"
          loading="lazy"
          referrerpolicy="no-referrer-when-downgrade"
          src="https://maps.google.com/maps?q=${mapEncoded}&t=&z=14&ie=UTF8&iwloc=&output=embed">
        </iframe>
      </div>
    `;
  }).join("");
}

// RIGHT SIDEBAR MEMBERS LIST
function isFollowingUser(targetHandle) {
  if (!currentUser || !currentUser.followingHandles) return false;
  return parseCsvSet(currentUser.followingHandles).has(targetHandle);
}

function renderMembersSidebar() {
  const listEl = document.getElementById("membersList");
  const countEl = document.getElementById("membersCount");
  if (!listEl) return;
  if (countEl) countEl.textContent = `(${allUsers.length})`;

  listEl.innerHTML = allUsers.slice(0, 6).map(u => {
    const isMe = currentUser && u.id === currentUser.id;
    const following = isFollowingUser(u.handle);
    return `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding:8px 0;border-bottom:1px solid var(--border-light);">
        <div style="display:flex;align-items:center;gap:8px;cursor:pointer;min-width:0;" onclick="openUserProfileById(${u.id})">
          <div class="avatar" style="width:32px;height:32px;font-size:12px;flex-shrink:0;">${renderAvatarInner(u, u.avatarUrl)}</div>
          <div style="min-width:0;">
            <div style="font-size:13px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${escapeHtml(u.username)}</div>
            <div style="font-size:11px;color:var(--text-muted);">${escapeHtml(u.handle)}</div>
          </div>
        </div>
        ${!isMe ? `
          <button class="btn ${following ? "btn-primary" : "btn-outline"}" style="padding:4px 9px;font-size:11.5px;" onclick="followUser(${u.id})">
            ${following ? t("followingBtn") : t("followBtn")}
          </button>
        ` : `<span style="font-size:11px;color:#16a34a;font-weight:700;">${t("youBadge")}</span>`}
      </div>
    `;
  }).join("");
}

function openUserProfileById(id) {
  const user = allUsers.find(u => u.id === id) || (currentUser && currentUser.id === id ? currentUser : null);
  if (user) openFacebookProfile(user);
}

function openUserProfileByHandle(handle) {
  const user = allUsers.find(u => u.handle === handle);
  if (user) openFacebookProfile(user);
}

function selectChatByUserId(id) {
  const user = allUsers.find(u => u.id === id);
  if (!user) return;
  activeChatTarget = user.handle;
  renderChat();
}

async function followUser(id) {
  if (!requireAuth()) return;
  await fetch(`/api/users/${id}/follow`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ followerHandle: currentUser.handle })
  });
  await loadAllFromDatabase();
}

// FACEBOOK MESSENGER-STYLE CHAT
function renderChat() {
  const contactsEl = document.getElementById("chatContacts");
  const chatBox = document.getElementById("chatBox");
  const activeHeader = document.getElementById("chatActiveHeader");
  if (!contactsEl || !chatBox) return;

  const searchQ = (document.getElementById("chatContactSearch")?.value || "").trim().toLowerCase();
  const others = (currentUser ? allUsers.filter(u => u.id !== currentUser.id) : allUsers).filter(u =>
    !searchQ ||
    (u.username || "").toLowerCase().includes(searchQ) ||
    (u.handle || "").toLowerCase().includes(searchQ)
  );

  contactsEl.innerHTML = `
    <div class="fb-chat-thread-item ${activeChatTarget === "ALL" ? "active" : ""}" onclick="activeChatTarget='ALL';renderChat()">
      <div class="avatar" style="width:40px;height:40px;flex-shrink:0;">🌏</div>
      <div style="min-width:0;flex:1;">
        <strong style="font-size:13.5px;display:block;">${t("loungeBtn")}</strong>
        <span style="font-size:12px;color:var(--text-muted);">Public group chat for all members</span>
      </div>
    </div>
    ${others.map(u => `
      <div class="fb-chat-thread-item ${activeChatTarget === u.handle ? "active" : ""}" onclick="selectChatByUserId(${u.id})">
        <div class="avatar" style="width:40px;height:40px;flex-shrink:0;">${renderAvatarInner(u, u.avatarUrl)}</div>
        <div style="min-width:0;flex:1;">
          <strong style="font-size:13.5px;display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${escapeHtml(u.username)}</strong>
          <span style="font-size:12px;color:var(--text-muted);">${escapeHtml(u.handle)}</span>
        </div>
      </div>
    `).join("")}
  `;

  if (activeHeader) {
    if (activeChatTarget === "ALL") {
      activeHeader.innerHTML = `
        <div class="avatar" style="width:38px;height:38px;">🌏</div>
        <div>
          <strong>${t("loungeBtn")}</strong>
          <div style="font-size:11.5px;color:#16a34a;font-weight:600;">● Active now</div>
        </div>
      `;
    } else {
      const targetUser = allUsers.find(u => u.handle === activeChatTarget);
      activeHeader.innerHTML = `
        <div class="avatar" style="width:38px;height:38px;">${renderAvatarInner(targetUser || activeChatTarget, targetUser?.avatarUrl)}</div>
        <div>
          <strong>${escapeHtml(targetUser ? targetUser.username : activeChatTarget)}</strong>
          <div style="font-size:11.5px;color:#16a34a;font-weight:600;">● Messenger · ${escapeHtml(activeChatTarget)}</div>
        </div>
      `;
    }
  }

  const myHandle = currentUser ? currentUser.handle : "";
  const filtered = allMessages.filter(m =>
    activeChatTarget === "ALL" ? m.receiverHandle === "ALL" :
    (m.senderHandle === myHandle && m.receiverHandle === activeChatTarget) ||
    (m.senderHandle === activeChatTarget && m.receiverHandle === myHandle)
  );

  if (filtered.length === 0) {
    chatBox.innerHTML = `<div style="color:var(--text-muted);text-align:center;margin:auto;">No messages yet. Say hello!</div>`;
    return;
  }

  chatBox.innerHTML = filtered.map(m => {
    const isMine = currentUser && m.senderHandle === currentUser.handle;
    return `
      <div class="fb-msg-row ${isMine ? "mine" : ""}">
        ${!isMine ? `<div class="avatar" style="width:28px;height:28px;font-size:11px;flex-shrink:0;">${escapeHtml(getInitial(m.senderName))}</div>` : ""}
        <div>
          ${!isMine && activeChatTarget === "ALL" ? `<div style="font-size:11px;color:var(--text-muted);margin-left:8px;margin-bottom:2px;">${escapeHtml(m.senderName)}</div>` : ""}
          <div class="fb-msg-bubble">${escapeHtml(m.messageText)}</div>
        </div>
      </div>
    `;
  }).join("");
  chatBox.scrollTop = chatBox.scrollHeight;
}

async function sendChatMessage() {
  if (!requireAuth()) return;
  const txt = document.getElementById("chatInput").value.trim();
  if (!txt) return;
  await fetch("/api/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      senderName: currentUser.username,
      senderHandle: currentUser.handle,
      receiverHandle: activeChatTarget,
      messageText: txt
    })
  });
  document.getElementById("chatInput").value = "";
  await loadAllFromDatabase();
}

// SETTINGS MODAL
function openSettingsModal() {
  if (!requireAuth()) return;
  document.getElementById("profileDropdown").classList.remove("show");
  document.getElementById("setDisplayName").value = currentUser.username;
  document.getElementById("setBio").value = currentUser.bio;
  document.getElementById("settingsModal").classList.add("show");
}

async function saveSettings() {
  if (!requireAuth()) return;
  const username = document.getElementById("setDisplayName").value.trim();
  const bio = document.getElementById("setBio").value.trim();
  const res = await fetch(`/api/users/${currentUser.id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      username,
      bio,
      avatarUrl: currentUser.avatarUrl || "",
      coverUrl: currentUser.coverUrl || "",
      preferredLanguage: currentLang
    })
  });
  currentUser = await res.json();
  refreshHeaderUserChrome();
  closeModal("settingsModal");
  await loadAllFromDatabase();
}

// DAILY NOTIFICATIONS
function toggleNotifDropdown() {
  document.getElementById("profileDropdown").classList.remove("show");
  document.getElementById("notifDropdown").classList.toggle("show");
}

function renderNotifications() {
  const unreadCount = allNotifications.filter(n => !n.readFlag).length;
  const badge = document.getElementById("notifBadge");
  if (badge) {
    badge.textContent = unreadCount;
    badge.style.display = unreadCount > 0 ? "inline-block" : "none";
  }

  const listEl = document.getElementById("notifList");
  if (!listEl) return;
  if (allNotifications.length === 0) {
    listEl.innerHTML = `<div style="padding:18px;text-align:center;color:var(--text-muted);font-size:13px;">No notifications yet.</div>`;
    return;
  }
  listEl.innerHTML = allNotifications.map(n => `
    <div class="notif-item ${n.readFlag ? "" : "unread"}" onclick="markNotificationRead(${n.id})">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;">
        <span class="cat-tag" style="margin:0;">${escapeHtml(n.category)}</span>
        <span style="font-size:11px;color:var(--text-muted);">${escapeHtml(n.notifyDate || "")}</span>
      </div>
      <div style="font-weight:700;font-size:13px;margin-bottom:2px;">${escapeHtml(n.title)}</div>
      <div style="font-size:12px;color:var(--text-muted);line-height:1.4;">${escapeHtml(n.message)}</div>
    </div>
  `).join("");
}

async function triggerRandomNotification() {
  if (!requireAuth()) return;
  const res = await fetch(`/api/notifications/daily/random?userId=${currentUser.id}`, { method: "POST" });
  if (!res.ok) return;
  const created = await res.json();
  shownToastNotificationIds.add(created.id);
  showDailyToast(created);
  await loadAllFromDatabase();
}

async function markNotificationRead(id) {
  if (!requireAuth()) return;
  await fetch(`/api/notifications/${id}/read`, { method: "POST" });
  await loadAllFromDatabase();
}

function enableBrowserNotifications() {
  if (!("Notification" in window)) {
    return alert("This browser does not support desktop notifications.");
  }
  Notification.requestPermission().then(perm => {
    if (perm === "granted") {
      new Notification("Japan Connect", { body: "Daily random notifications are now enabled!" });
    }
  });
}

function showDailyToast(n) {
  const toast = document.getElementById("dailyToast");
  if (toast) {
    toast.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:4px;">
        <span style="font-size:11px;font-weight:700;color:#93c5fd;">🔔 ${escapeHtml(n.category)}</span>
        <button style="background:none;border:none;color:#cbd5e1;cursor:pointer;font-size:14px;" onclick="document.getElementById('dailyToast').classList.remove('show')">✕</button>
      </div>
      <div style="font-weight:700;font-size:14px;margin-bottom:4px;">${escapeHtml(n.title)}</div>
      <div style="font-size:12px;opacity:0.9;line-height:1.4;">${escapeHtml(n.message)}</div>
    `;
    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 7000);
  }
  if ("Notification" in window && Notification.permission === "granted") {
    new Notification(`Japan Connect: ${n.title}`, { body: n.message });
  }
}

// CLOSE SEARCH DROPDOWN WHEN CLICKING OUTSIDE
document.addEventListener("click", (e) => {
  const searchWrap = document.getElementById("globalSearchWrapper");
  const searchDrop = document.getElementById("searchResultsDropdown");
  if (searchWrap && searchDrop && !searchWrap.contains(e.target)) {
    searchDrop.classList.remove("show");
  }
});

// INITIALIZATION
window.addEventListener("DOMContentLoaded", () => {
  const savedTheme = localStorage.getItem("jc_theme") || "light";
  applyTheme(savedTheme);

  const savedLang = localStorage.getItem("jc_lang") === "ja" ? "ja" : "en";
  currentLang = savedLang;

  const savedUserStr = localStorage.getItem("jc_user");
  if (savedUserStr) {
    try {
      currentUser = JSON.parse(savedUserStr);
      enterAppAfterAuth();
      return;
    } catch (_) {
      localStorage.removeItem("jc_user");
    }
  }
  changeLanguage(savedLang);
});
