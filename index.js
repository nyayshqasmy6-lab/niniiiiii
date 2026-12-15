/* =========================================
   نیایش و آرتین — جاوااسکریپت مشترک و همگام‌سازی ابری Supabase
========================================= */

const SUPABASE_URL = "https://iphipbaetcrftlnmhzre.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_Oew4Z3p9gPMoQ6ly9q1ocg_QWUfcJWz";
const SUPABASE_SPACE_ID = "niyayesh-artin-main";
const LOCAL_STORAGE_KEY = "niyayesh_artin_universe_v3";
const SESSION_USER_KEY = "niyayesh_artin_session_user_v3";

// عکس گوشه صفحه اصلی (در صورت وجود فایل محلی کنار index.html)
const HOME_CORNER_PHOTO_URL = "./photo_32062758340_x.jfif";

const THEME_CLASSES = [
  "theme-red-black",
  "theme-black-white",
  "theme-venice-merino",
  "theme-espresso-mocha",
  "theme-burgundy-night",
  "theme-cotton-mint",
  "theme-mob-neon",
  "theme-vampire-midnight",
  "theme-punchy-glow",
  "theme-pastel-silk"
];

const DEFAULT_DATA = {
  activeUser: "نیایش",
  togetherStartDate: "2026-04-27",
  nextAnniversaryDate: "2027-04-27",
  firstDateLabel: "۷ اردیبهشت",
  dailyTestGoal: 50,
  theme: "default",
  sparkleIntensity: 100,
  playlistRepeat: false,
  remindersMasterEnabled: true,
  koomanAlarm: {
    enabled: true,
    time: "21:00",
    lastTriggeredKey: ""
  },
  koomanMovies: [
    {
      id: "kooman-1",
      topic: "فیلم کومانِ اولین جمعه با هم",
      liked: "loved",
      date: "2026-05-01",
      who: "نیایش و آرتین",
      review: "خیلی چسبید! قرار همیشگی جمعه‌هامون شد ★",
      createdAt: "جمعه • ۷ اردیبهشت / شروع جمعه‌ها"
    }
  ],
  presence: {
    نیایش: { online: true, lastSeen: "همین الان", lastLogin: "ثبت‌شده", lastLogout: "—" },
    آرتین: { online: false, lastSeen: "منتظر ورود", lastLogin: "—", lastLogout: "—" }
  },
  memories: [
    {
      id: "mem-1",
      type: "photo",
      title: "خاطره اولین دیت تو ۷ اردیبهشت ★",
      caption: "شروع قشنگ‌ترین روزهامون با آرتین",
      date: "1405/02/07",
      url: "",
      starred: true,
      time: "۷ اردیبهشت"
    }
  ],
  timeline: [
    {
      id: "tl-1",
      date: "۷ اردیبهشت",
      title: "اولین دیت منو آرتین ★",
      text: "روزی که اولین دیت‌مون رقم خورد و همه‌چیز قشنگ‌تر شد."
    },
    {
      id: "tl-2",
      date: "۲۳ اردیبهشت",
      title: "تولد نیایش ✦",
      text: "تولد من که کنار آرتین همیشه خاصه."
    },
    {
      id: "tl-3",
      date: "۲۰ خرداد",
      title: "تولد آرتین ⚝",
      text: "تولد آرتینِ مهربون و دوست‌داشتنی."
    }
  ],
  firsts: [
    {
      id: "first-1",
      label: "اولین دیت در ۷ اردیبهشت",
      date: "۷ اردیبهشت",
      note: "پر از ذوق و لبخند و خاطره‌های موندگار.",
      time: "ثبت‌شده"
    }
  ],
  moodAlbum: [],
  childhood: {
    niyayesh: [],
    artin: []
  },
  letters: [
    {
      id: "let-1",
      from: "نیایش",
      title: "سلام به دنیای خودمون ★✦⚝✮",
      body: "★ این گوشه فقط مال منو آرتینه؛ هر وقت دلت خواست برام بنویس.",
      paper: "paper-lined",
      font: "font-sans-clean",
      ink: "#FFFFFF",
      time: "همین الان",
      replies: []
    }
  ],
  openWhen: [
    {
      id: "ow-1",
      trigger: "وقتی دلت برام تنگ شد",
      from: "نیایش",
      title: "من همین‌جام کنارتم ★",
      body: "هر چقدر هم فاصله یا مشغله باشه، قلبم همیشه کنارته آرتین.",
      time: "ثبت‌شده"
    }
  ],
  capsules: [],
  kisses: [],
  songs: [
    {
      id: "song-1",
      title: "آهنگ دونفره مورد علاقه‌مون",
      mood: "عاشقانه",
      url: "",
      lyrics: "یه آهنگ قشنگ برای شب‌های دونفره‌مون ★",
      time: "ثبت‌شده"
    }
  ],
  affectionLogs: [],
  makeupReminder: {
    note: "",
    done: false,
    updatedAt: ""
  },
  apologyHistory: [],
  safeNotes: [],
  jokes: [],
  challenges: [
    { id: "ch-1", text: "امشب یه ویس بوس یا پیام بامزه بفرست", done: false },
    { id: "ch-2", text: "فیلم کومان جمعه رو با نظر واقعی نقد کنیم", done: false }
  ],
  studyLogs: [],
  mySchedule: [],
  artinSchedule: [],
  classReminders: [],
  reminders: [
    {
      id: "rem-1",
      time: "21:00",
      target: "هر دو نفر",
      text: "یادآور فیلم کومان جمعه‌ها 🎬",
      enabled: true
    }
  ],
  periods: [],
  healthLogs: {
    study: [],
    game: [],
    sport: [],
    fiber: [],
    vitamin: [],
    shower: [],
    cry: []
  },
  privateState: {
    bedtimeClock: "23:30",
    sleepHours: "",
    waterCount: 0,
    lastWaterTime: "",
    mood: "",
    moodTime: "",
    dailyNote: "",
    dailyNoteTime: ""
  },
  achievements: [],
  promises: [],
  gifts: [],
  dreams: [],
  countdowns: [],
  activityLog: [],
  anniversaryChecklist: [
    { id: "ann-1", text: "انتخاب عکس‌های قشنگ برای آلبوم", done: false },
    { id: "ann-2", text: "نوشتن نامه پاکتی مخصوص", done: false }
  ],
  sharedPlans: [],
  foods: [],
  wishes: [],
  wedding: {
    date: "",
    venue: "",
    colors: "صورتی و مشکی",
    message: "",
    details: "",
    updatedAt: ""
  },
  about: {
    text: "نیایش و آرتین — دنیای صورتی و مشکی خودمونی‌مون ★✦⚝✮",
    updatedAt: ""
  }
};

const APOLOGY_WHEEL_OPTIONS = [
  { label: "مامان پناه", sub: "نتیجه چرخش: مامان پناه" },
  { label: "بابای پناه", sub: "نتیجه چرخش: بابای پناه" }
];

const PAGE_TITLES = {
  home: "خونه و تولدا",
  kooman: "فیلم‌های کومان (جمعه‌ها)",
  memories: "آلبوم خاطره‌ها",
  story: "داستان ما",
  firsts: "اولین‌های ما ★",
  moodalbum: "عکس‌های مود",
  childhood: "عکس‌های بچگی",
  letters: "نامه‌های پاکتی",
  openwhen: "وقتی اینجوری شدی بخون",
  capsule: "کپسول زمان",
  kisses: "ویس بوس",
  songs: "پلی‌لیست‌مون",
  affection: "بغل و بوس",
  wheels: "گردونه لجبازی",
  safe: "گوشه درد دل و قهر",
  jokes: "شوخی‌ها و سوتی‌ها",
  challenges: "چالش‌های دونفره",
  studyhub: "تست، صفحه و کلاسا",
  reminders: "یادآورها و آلارم",
  period: "تقویم پریود",
  health: "سلامتی و عادت‌ها",
  private: "خواب، آب و مود",
  achievements: "بردهای کوچیک",
  promises: "قول‌های قشنگ",
  gifts: "کادو و سورپرایز",
  dreams: "رویاهای مشترک",
  countdowns: "شمارش معکوس‌ها",
  activity: "گزارش کارها",
  plans: "برنامه‌ها و سالگرد",
  food: "آشپزخونه و هوس‌ها",
  wishes: "شیشه آرزوها",
  wedding: "عروسی رویایی‌مون",
  about: "ظاهر و بکاپ"
};

let state = loadLocalState();
let currentPageId = "home";
let memoryFilter = "all";
let koomanFilter = "all";
let songMoodFilter = "all";
let achievementFilter = "all";
let planOwnerFilter = "all";
let selectedInk = "#FFFFFF";
let wheelRotation = 0;
let isSpinningWheel = false;
let activeAudio = null;
let activeSongId = null;
let mediaRecorder = null;
let recordedChunks = [];
let cloudSyncTimer = null;
let cloudPollInterval = null;
let isApplyingRemoteState = false;
let lastCloudPayloadHash = "";

function deepClone(obj) {
  return JSON.parse(JSON.stringify(obj));
}

function normalizeState(raw) {
  const base = deepClone(DEFAULT_DATA);
  if (!raw || typeof raw !== "object") return base;
  const merged = {
    ...base,
    ...raw,
    koomanAlarm: { ...base.koomanAlarm, ...(raw.koomanAlarm || {}) },
    presence: {
      نیایش: { ...base.presence.نیایش, ...(raw.presence?.نیایش || {}) },
      آرتین: { ...base.presence.آرتین, ...(raw.presence?.آرتین || {}) }
    },
    childhood: {
      niyayesh: Array.isArray(raw.childhood?.niyayesh) ? raw.childhood.niyayesh : [],
      artin: Array.isArray(raw.childhood?.artin) ? raw.childhood.artin : []
    },
    makeupReminder: { ...base.makeupReminder, ...(raw.makeupReminder || {}) },
    healthLogs: { ...base.healthLogs, ...(raw.healthLogs || {}) },
    privateState: { ...base.privateState, ...(raw.privateState || {}) },
    wedding: { ...base.wedding, ...(raw.wedding || {}) },
    about: { ...base.about, ...(raw.about || {}) }
  };

  [
    "koomanMovies",
    "memories",
    "timeline",
    "firsts",
    "moodAlbum",
    "letters",
    "openWhen",
    "capsules",
    "kisses",
    "songs",
    "affectionLogs",
    "apologyHistory",
    "safeNotes",
    "jokes",
    "challenges",
    "studyLogs",
    "mySchedule",
    "artinSchedule",
    "classReminders",
    "reminders",
    "periods",
    "achievements",
    "promises",
    "gifts",
    "dreams",
    "countdowns",
    "activityLog",
    "anniversaryChecklist",
    "sharedPlans",
    "foods",
    "wishes"
  ].forEach((key) => {
    if (!Array.isArray(merged[key])) merged[key] = base[key];
  });

  ["study", "game", "sport", "fiber", "vitamin", "shower", "cry"].forEach((hKey) => {
    if (!Array.isArray(merged.healthLogs[hKey])) merged.healthLogs[hKey] = [];
  });

  return merged;
}

function loadLocalState() {
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (!raw) return deepClone(DEFAULT_DATA);
    return normalizeState(JSON.parse(raw));
  } catch {
    return deepClone(DEFAULT_DATA);
  }
}

function saveLocalState() {
  try {
    const lite = sanitizeStateForSync(state);
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(lite));
  } catch {
    const minimal = deepClone(state);
    minimal.memories = (minimal.memories || []).map((m) =>
      m.url && m.url.startsWith("data:") ? { ...m, url: "" } : m
    );
    minimal.moodAlbum = (minimal.moodAlbum || []).map((m) =>
      m.photo && m.photo.startsWith("data:") ? { ...m, photo: "" } : m
    );
    minimal.childhood.niyayesh = [];
    minimal.childhood.artin = [];
    minimal.kisses = [];
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(minimal));
  }
}

function sanitizeStateForSync(src) {
  const copy = deepClone(src);
  copy.memories = (copy.memories || []).map((m) =>
    m.url && m.url.startsWith("data:") ? { ...m, url: "" } : m
  );
  copy.moodAlbum = (copy.moodAlbum || []).map((m) =>
    m.photo && m.photo.startsWith("data:") ? { ...m, photo: "" } : m
  );
  copy.childhood.niyayesh = (copy.childhood.niyayesh || []).filter(
    (item) => !(typeof item === "string" && item.startsWith("data:")) && !(item?.url && item.url.startsWith("data:"))
  );
  copy.childhood.artin = (copy.childhood.artin || []).filter(
    (item) => !(typeof item === "string" && item.startsWith("data:")) && !(item?.url && item.url.startsWith("data:"))
  );
  copy.kisses = (copy.kisses || []).filter((k) => !(k.audio && k.audio.startsWith("data:")));
  copy.songs = (copy.songs || []).map((s) => (s.url && s.url.startsWith("data:") ? { ...s, url: "" } : s));
  return copy;
}

function hasSupabaseConfig() {
  return Boolean(SUPABASE_URL) && Boolean(SUPABASE_PUBLISHABLE_KEY);
}

function scheduleCloudPush() {
  if (isApplyingRemoteState || !hasSupabaseConfig()) return;
  clearTimeout(cloudSyncTimer);
  cloudSyncTimer = setTimeout(async () => {
    try {
      const payload = sanitizeStateForSync(state);
      const serialized = JSON.stringify(payload);
      if (serialized === lastCloudPayloadHash) return;

      const res = await fetch(
        `${SUPABASE_URL}/rest/v1/shared_universe?on_conflict=space_id`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            apikey: SUPABASE_PUBLISHABLE_KEY,
            Authorization: `Bearer ${SUPABASE_PUBLISHABLE_KEY}`,
            Prefer: "resolution=merge-duplicates,return=minimal"
          },
          body: JSON.stringify([
            {
              space_id: SUPABASE_SPACE_ID,
              payload,
              updated_at: new Date().toISOString()
            }
          ])
        }
      );

      if (res.ok) {
        lastCloudPayloadHash = serialized;
      }
    } catch {
      // خطای موقت شبکه نادیده گرفته می‌شود
    }
  }, 450);
}

async function pullCloudStateOnce() {
  if (!hasSupabaseConfig()) return;
  try {
    const res = await fetch(
      `${SUPABASE_URL}/rest/v1/shared_universe?space_id=eq.${encodeURIComponent(SUPABASE_SPACE_ID)}&select=payload`,
      {
        cache: "no-store",
        headers: {
          apikey: SUPABASE_PUBLISHABLE_KEY,
          Authorization: `Bearer ${SUPABASE_PUBLISHABLE_KEY}`
        }
      }
    );
    if (!res.ok) return;
    const rows = await res.json();
    const remote = rows?.[0]?.payload;
    if (!remote || typeof remote !== "object" || !Object.keys(remote).length) return;

    const normalizedRemote = normalizeState(remote);
    const remoteHash = JSON.stringify(sanitizeStateForSync(normalizedRemote));
    const currentHash = JSON.stringify(sanitizeStateForSync(state));

    if (remoteHash !== currentHash) {
      isApplyingRemoteState = true;
      state = normalizeState({ ...normalizedRemote, activeUser: state.activeUser });
      lastCloudPayloadHash = remoteHash;
      saveLocalState();
      applyThemeAndSparkles();
      renderAll();
      isApplyingRemoteState = false;
    }
  } catch {
    // خطای موقت شبکه نادیده گرفته می‌شود
  }
}

function startCloudSyncListener() {
  pullCloudStateOnce();
  clearInterval(cloudPollInterval);
  cloudPollInterval = setInterval(() => {
    if (!document.hidden) {
      pullCloudStateOnce();
    }
  }, 8000);

  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) {
      pullCloudStateOnce();
    }
  });
}

function saveAndSync(actionText = "") {
  if (actionText && !isApplyingRemoteState) {
    state.activityLog = state.activityLog || [];
    state.activityLog.unshift({
      id: "act-" + Date.now() + "-" + Math.random().toString(36).slice(2, 6),
      who: state.activeUser || "نیایش",
      text: actionText,
      time: nowStamp()
    });
    if (state.activityLog.length > 80) state.activityLog.length = 80;
  }
  saveLocalState();
  scheduleCloudPush();
}

function nowStamp() {
  const now = new Date();
  const timeStr = now.toLocaleTimeString("fa-IR", { hour: "2-digit", minute: "2-digit" });
  const dateStr = now.toLocaleDateString("fa-IR", { month: "short", day: "numeric" });
  return `${dateStr} • ${timeStr}`;
}

function todayKey() {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
}

function showToast(msg) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2600);
}

function escapeHtml(str) {
  return String(str ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function refreshIcons() {
  if (window.lucide && typeof window.lucide.createIcons === "function") {
    window.lucide.createIcons();
  }
}

/* ---------- ستاره‌ها و شاین‌های معلق و ذرات ریز ---------- */
function createFloatingStarsLayer() {
  const layer = document.getElementById("floatingStarsLayer");
  if (!layer) return;
  const isMobile = window.matchMedia && window.matchMedia("(max-width: 640px)").matches;
  const glyphs = ["★", "✦", "⚝", "✮", "✧"];
  const starsData = isMobile
    ? [
        { top: "12%", left: "10%", size: "14px", dur: "7.5s", delay: "0s", dx: "10px", dy: "-12px", g: "★" },
        { top: "28%", left: "84%", size: "15px", dur: "8.2s", delay: "-1.5s", dx: "-10px", dy: "10px", g: "✦" },
        { top: "58%", left: "12%", size: "14px", dur: "8s", delay: "-2.5s", dx: "10px", dy: "-10px", g: "⚝" },
        { top: "78%", left: "80%", size: "15px", dur: "7.8s", delay: "-1s", dx: "-10px", dy: "-10px", g: "✮" }
      ]
    : [
        { top: "9%", left: "8%", size: "15px", dur: "6.5s", delay: "0s", dx: "14px", dy: "-16px", g: "★" },
        { top: "16%", left: "86%", size: "18px", dur: "8s", delay: "-1.5s", dx: "-16px", dy: "14px", g: "✦" },
        { top: "28%", left: "22%", size: "13px", dur: "7.2s", delay: "-2.4s", dx: "12px", dy: "15px", g: "⚝" },
        { top: "36%", left: "73%", size: "16px", dur: "5.8s", delay: "-0.8s", dx: "-14px", dy: "-12px", g: "✮" },
        { top: "52%", left: "11%", size: "17px", dur: "7.8s", delay: "-3.1s", dx: "16px", dy: "-14px", g: "✦" },
        { top: "61%", left: "89%", size: "14px", dur: "6.2s", delay: "-2s", dx: "-12px", dy: "16px", g: "★" },
        { top: "74%", left: "34%", size: "16px", dur: "8.4s", delay: "-4s", dx: "15px", dy: "-15px", g: "✧" },
        { top: "82%", left: "67%", size: "18px", dur: "6.9s", delay: "-1.2s", dx: "-15px", dy: "-14px", g: "⚝" },
        { top: "90%", left: "18%", size: "14px", dur: "7.5s", delay: "-2.7s", dx: "13px", dy: "-12px", g: "✮" },
        { top: "45%", left: "50%", size: "13px", dur: "8.8s", delay: "-3.5s", dx: "-10px", dy: "14px", g: "✧" }
      ];

  const dustHtml = `<div class="glitter-dust-layer" aria-hidden="true"></div>`;
  const starsHtml = starsData
    .map((s) => {
      const symbol = s.g || glyphs[0];
      return `<span class="floating-star" style="top:${s.top};left:${s.left};font-size:${s.size};--dur:${s.dur};--delay:${s.delay};--dx:${s.dx};--dy:${s.dy}">${symbol}</span>`;
    })
    .join("");

  layer.innerHTML = dustHtml + starsHtml;
}

/* ---------- احراز هویت و حضور آنلاین ---------- */
function setupLogin() {
  const screen = document.getElementById("loginScreen");
  const form = document.getElementById("loginForm");
  const select = document.getElementById("loginUserSelect");
  const lockBtn = document.getElementById("lockUniverseBtn");

  const sessionUser = sessionStorage.getItem(SESSION_USER_KEY);
  if (sessionUser === "نیایش" || sessionUser === "آرتین") {
    state.activeUser = sessionUser;
    if (screen) screen.style.display = "none";
    markUserPresence(sessionUser, true, true);
  } else {
    if (screen) screen.style.display = "flex";
  }

  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    const chosen = select?.value === "آرتین" ? "آرتین" : "نیایش";
    state.activeUser = chosen;
    sessionStorage.setItem(SESSION_USER_KEY, chosen);
    if (screen) screen.style.display = "none";
    markUserPresence(chosen, true, true);
    updateUserBadges();
    showToast(`خوش اومدی ${chosen} جان ★`);
  });

  lockBtn?.addEventListener("click", () => {
    const who = state.activeUser || "نیایش";
    markUserPresence(who, false, false, true);
    sessionStorage.removeItem(SESSION_USER_KEY);
    if (select) select.value = who;
    if (screen) screen.style.display = "flex";
    showToast("قفل شد؛ هر وقت خواستی دوباره وارد شو.");
  });

  window.addEventListener("beforeunload", () => {
    const who = sessionStorage.getItem(SESSION_USER_KEY);
    if (who) {
      markUserPresence(who, false, false, true);
    }
  });
}

function markUserPresence(who, isOnline, isLogin = false, isLogout = false) {
  if (!state.presence[who]) {
    state.presence[who] = { online: false, lastSeen: "—", lastLogin: "—", lastLogout: "—" };
  }
  const stamp = nowStamp();
  state.presence[who].online = Boolean(isOnline);
  state.presence[who].lastSeen = isOnline ? "آنلاین الان" : stamp;
  if (isLogin) state.presence[who].lastLogin = stamp;
  if (isLogout) state.presence[who].lastLogout = stamp;
  saveAndSync(isLogin ? `${who} وارد سایت شد` : isLogout ? `${who} از سایت خارج شد` : "");
  renderPresenceBox();
}

function updateUserBadges() {
  const who = state.activeUser || "نیایش";
  const badge = document.getElementById("activeUserBadge");
  const safePreview = document.getElementById("safeAuthorPreview");
  const letterFrom = document.getElementById("letterFrom");
  const moodAlbumWho = document.getElementById("moodAlbumWho");
  const kissSender = document.getElementById("kissSender");
  if (badge) badge.textContent = `الان: ${who}`;
  if (safePreview) safePreview.textContent = who;
  if (letterFrom) letterFrom.value = who;
  if (moodAlbumWho) moodAlbumWho.value = who;
  if (kissSender) kissSender.value = who;
}

/* ---------- ناوبری صفحات و منو ---------- */
function setupNavigation() {
  const sidebar = document.getElementById("sidebar");
  const backdrop = document.getElementById("drawerBackdrop");
  const menuToggle = document.getElementById("menuToggle");
  const closeDrawerBtn = document.getElementById("closeDrawerBtn");

  function closeDrawer() {
    sidebar?.classList.remove("open");
    backdrop?.classList.remove("show");
  }

  menuToggle?.addEventListener("click", () => {
    sidebar?.classList.add("open");
    backdrop?.classList.add("show");
  });

  closeDrawerBtn?.addEventListener("click", closeDrawer);
  backdrop?.addEventListener("click", closeDrawer);

  document.querySelectorAll("[data-page]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.getAttribute("data-page");
      if (target) {
        switchPage(target);
        closeDrawer();
      }
    });
  });

  document.querySelectorAll("[data-go]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.getAttribute("data-go");
      if (target) {
        switchPage(target);
        closeDrawer();
      }
    });
  });
}

function switchPage(pageId) {
  if (!PAGE_TITLES[pageId]) return;
  currentPageId = pageId;

  document.querySelectorAll(".page").forEach((sec) => {
    sec.classList.toggle("active", sec.id === `page-${pageId}`);
  });

  document.querySelectorAll(".nav-item").forEach((item) => {
    item.classList.toggle("active", item.getAttribute("data-page") === pageId);
  });

  document.querySelectorAll(".bottom-tab").forEach((tab) => {
    tab.classList.toggle("active", tab.getAttribute("data-page") === pageId);
  });

  const titleEl = document.getElementById("currentPage");
  if (titleEl) titleEl.textContent = PAGE_TITLES[pageId];
  window.scrollTo({ top: 0, behavior: "smooth" });
}

/* ---------- ساعت زنده، شمارنده روزها، تولدها و عکس گوشه هوم ---------- */
function renderHomeCornerPhoto() {
  const wrap = document.getElementById("homeCornerPhotoWrap");
  if (!wrap) return;

  const firstChildPhoto = state.childhood?.niyayesh?.[0] || state.childhood?.artin?.[0];
  const childUrl = typeof firstChildPhoto === "string" ? firstChildPhoto : firstChildPhoto?.url;
  const chosenUrl = (HOME_CORNER_PHOTO_URL && HOME_CORNER_PHOTO_URL.trim()) || childUrl || "";

  if (!chosenUrl) {
    wrap.innerHTML = `<div style="width:100%;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:4px;text-align:center;font-size:0.65rem;color:var(--pink-pale);background:var(--bg-elevated)"><span>★ بچگی ★</span><span style="font-size:0.58rem;opacity:0.8">نیایش و آرتین</span></div>`;
    return;
  }

  let img = wrap.querySelector("img");
  if (!img) {
    img = document.createElement("img");
    img.id = "homeCornerPhoto";
    img.alt = "عکس گوشه نیایش و آرتین";
    img.loading = "eager";
    wrap.innerHTML = "";
    wrap.appendChild(img);
  }

  img.onerror = () => {
    if (childUrl && img.src !== childUrl) {
      img.src = childUrl;
    } else {
      wrap.innerHTML = `<div style="width:100%;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:4px;text-align:center;font-size:0.65rem;color:var(--pink-pale);background:var(--bg-elevated)"><span>★ بچگی ★</span><span style="font-size:0.58rem;opacity:0.8">عکس گوشه</span></div>`;
    }
  };

  if (img.getAttribute("src") !== chosenUrl) {
    img.src = chosenUrl;
  }
}

function startLiveClocks() {
  function tick() {
    const now = new Date();
    const h = String(now.getHours()).padStart(2, "0");
    const m = String(now.getMinutes()).padStart(2, "0");
    const s = String(now.getSeconds()).padStart(2, "0");
    const liveEl = document.getElementById("liveClockTimer");
    if (liveEl) liveEl.textContent = `${h}:${m}:${s}`;

    const start = new Date(`${state.togetherStartDate || "2026-04-27"}T00:00:00`);
    const diffMs = Math.max(0, now - start);
    const totalMins = Math.floor(diffMs / 60000);
    const days = Math.floor(totalMins / 1440);
    const remHours = Math.floor((totalMins % 1440) / 60);
    const remMins = totalMins % 60;

    const exactEl = document.getElementById("exactTogetherClock");
    if (exactEl) {
      exactEl.textContent = `${days} روز • ${remHours} ساعت • ${remMins} دقیقه کنار هم`;
    }

    const daysTogetherEl = document.getElementById("daysTogetherCount");
    if (daysTogetherEl) daysTogetherEl.textContent = `${days} روز با هم`;

    const anniv = new Date(`${state.nextAnniversaryDate || "2027-04-27"}T00:00:00`);
    const annivDiffDays = Math.max(0, Math.ceil((anniv - now) / 86400000));
    const daysToAnnivEl = document.getElementById("daysToAnniversaryCount");
    if (daysToAnnivEl) daysToAnnivEl.textContent = `${annivDiffDays} روز`;

    checkKoomanAndScheduledAlarms(now);
  }

  tick();
  setInterval(tick, 1000);
}

function renderHomeStats() {
  renderHomeCornerPhoto();

  const memCountEl = document.getElementById("memoryCount");
  const letCountEl = document.getElementById("letterCount");
  if (memCountEl) memCountEl.textContent = String((state.memories || []).length);
  if (letCountEl) letCountEl.textContent = String((state.letters || []).length);

  const alertsBox = document.getElementById("specialDateAlertsBox");
  if (alertsBox) {
    alertsBox.innerHTML = `
      <div>★ <strong>اولین دیت ما:</strong> ۷ اردیبهشت — شروعی که هیچ‌وقت فراموش نمی‌شه.</div>
      <div style="margin-top:4px">✦ <strong>تولدها:</strong> نیایش (۲۳ اردیبهشت) • آرتین (۲۰ خرداد) • <strong>قرار هفتگی:</strong> فیلم کومان هر جمعه 🎬</div>
    `;
  }

  const artinAgeEl = document.getElementById("artinExactAge");
  const artinBdayEl = document.getElementById("artinBdayCountdown");
  const niyayeshAgeEl = document.getElementById("niyayeshExactAge");
  const niyayeshBdayEl = document.getElementById("niyayeshBdayCountdown");

  if (artinAgeEl) artinAgeEl.textContent = "متولد ۲۰ خرداد ۱۳۸۵ ★";
  if (artinBdayEl) artinBdayEl.textContent = "هر سال ۲۰ خرداد جشن تولد آرتین رو داریم ⚝";
  if (niyayeshAgeEl) niyayeshAgeEl.textContent = "متولد ۲۳ اردیبهشت ۱۳۸۸ ✦";
  if (niyayeshBdayEl) niyayeshBdayEl.textContent = "هر سال ۲۳ اردیبهشت تولد نیایشه ✮";

  const homeMemory = document.getElementById("homeMemory");
  if (homeMemory) {
    const latest = (state.memories || [])[0];
    if (!latest) {
      homeMemory.innerHTML = `<p class="muted">هنوز خاطره‌ای ثبت نشده؛ اولین خاطره رو بگذار ★</p>`;
    } else {
      homeMemory.innerHTML = `
        <div class="row-item">
          <div>
            <strong>${escapeHtml(latest.title)}</strong>
            <p class="muted">${escapeHtml(latest.caption || "")}</p>
          </div>
          <span class="time-stamp-pill">${escapeHtml(latest.time || "")}</span>
        </div>
      `;
    }
  }

  const pinnedList = document.getElementById("pinnedHomeList");
  if (pinnedList) {
    const latestKooman = (state.koomanMovies || [])[0];
    pinnedList.innerHTML = `
      <div class="row-item"><span>★ اولین دیت: ۷ اردیبهشت</span><span class="badge-red">ثابت</span></div>
      <div class="row-item"><span>🎬 آخرین فیلم کومان: ${escapeHtml(latestKooman ? latestKooman.topic : "هنوز ثبت نشده")}</span><span class="badge-red">جمعه</span></div>
    `;
  }

  renderHomeKoomanSummary();
  renderPresenceBox();
}

function renderPresenceBox() {
  const wrap = document.getElementById("presenceLogList");
  if (!wrap) return;
  const n = state.presence?.نیایش || {};
  const a = state.presence?.آرتین || {};
  wrap.innerHTML = `
    <div class="presence-item">
      <div class="panel-head">
        <strong>نیایش</strong>
        <span class="badge-red">${n.online ? "آنلاین الان" : "آفلاین"}</span>
      </div>
      <p class="muted" style="margin-top:5px">آخرین حضور: ${escapeHtml(n.lastSeen || "—")}</p>
      <p class="muted">ورود: ${escapeHtml(n.lastLogin || "—")} • خروج: ${escapeHtml(n.lastLogout || "—")}</p>
    </div>
    <div class="presence-item">
      <div class="panel-head">
        <strong>آرتین</strong>
        <span class="badge-red">${a.online ? "آنلاین الان" : "آفلاین"}</span>
      </div>
      <p class="muted" style="margin-top:5px">آخرین حضور: ${escapeHtml(a.lastSeen || "—")}</p>
      <p class="muted">ورود: ${escapeHtml(a.lastLogin || "—")} • خروج: ${escapeHtml(a.lastLogout || "—")}</p>
    </div>
  `;
}

function setupHomeCounterSettings() {
  const toggleBtn = document.getElementById("toggleCounterSettings");
  const box = document.getElementById("counterSettingsBox");
  const startInput = document.getElementById("togetherStartDate");
  const annivInput = document.getElementById("nextAnniversaryDate");
  const saveBtn = document.getElementById("saveCounterDatesBtn");
  const previewBtn = document.getElementById("previewAnniversaryBtn");
  const resetPreviewBtn = document.getElementById("resetPreviewCelebrationBtn");

  if (startInput) startInput.value = state.togetherStartDate || "2026-04-27";
  if (annivInput) annivInput.value = state.nextAnniversaryDate || "2027-04-27";

  toggleBtn?.addEventListener("click", () => {
    if (!box) return;
    box.style.display = box.style.display === "none" ? "block" : "none";
  });

  saveBtn?.addEventListener("click", () => {
    if (startInput?.value) state.togetherStartDate = startInput.value;
    if (annivInput?.value) state.nextAnniversaryDate = annivInput.value;
    saveAndSync("تاریخ‌های شروع و سالگرد را آپدیت کرد");
    renderHomeStats();
    if (box) box.style.display = "none";
    showToast("تاریخ‌ها ذخیره شد ★");
  });

  previewBtn?.addEventListener("click", () => {
    document.body.classList.add("anniversary-celebration");
    if (resetPreviewBtn) resetPreviewBtn.style.display = "inline-flex";
    showToast("پیش‌نمایش جشن ماهگرد فعال شد ★✦⚝✮");
  });

  resetPreviewBtn?.addEventListener("click", () => {
    document.body.classList.remove("anniversary-celebration");
    resetPreviewBtn.style.display = "none";
  });
}

/* ---------- فیلم‌های کومان (جمعه‌ها) و آلارم جمعه ---------- */
function getLikedBadgeText(liked) {
  if (liked === "loved") return "دوست داشتیم ❤️";
  if (liked === "okay") return "بد نبود 🙂";
  return "دوست نداشتیم 👎";
}

function renderHomeKoomanSummary() {
  const box = document.getElementById("homeKoomanSummary");
  if (!box) return;
  const alarm = state.koomanAlarm || { enabled: true, time: "21:00" };
  const latest = (state.koomanMovies || [])[0];
  box.innerHTML = `
    <div class="row-item">
      <div>
        <strong>آلارم جمعه: ${alarm.enabled ? `روشن (${escapeHtml(alarm.time)})` : "خاموش"}</strong>
        <p class="muted">${
          latest
            ? `آخرین فیلم: «${escapeHtml(latest.topic)}» — ${getLikedBadgeText(latest.liked)}`
            : "هنوز فیلم جمعه‌ای ثبت نکردید؛ همین جمعه ثبتش کنید!"
        }</p>
      </div>
      <span class="badge-red">هر جمعه 🎬</span>
    </div>
  `;
}

function playAlarmTone() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.08, ctx.currentTime + idx * 0.16);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + idx * 0.16 + 0.35);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(ctx.currentTime + idx * 0.16);
      osc.stop(ctx.currentTime + idx * 0.16 + 0.36);
    });
  } catch {
    // نادیده گرفته می‌شود
  }
}

function triggerKoomanAlarmNotification(isTest = false) {
  playAlarmTone();
  const msg = isTest
    ? "تست آلارم جمعه: وقت تماشای فیلم کومان با آرتینه 🎬★"
    : "جمعه شد! وقت فیلم کومان منو آرتینه 🎬❤️";
  showToast(msg);
  if ("Notification" in window && Notification.permission === "granted") {
    try {
      new Notification("فیلم کومان جمعه 🎬", { body: msg });
    } catch {
      // نادیده گرفته می‌شود
    }
  }
}

function checkKoomanAndScheduledAlarms(now) {
  const hhmm = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
  const kAlarm = state.koomanAlarm;
  if (kAlarm?.enabled && now.getDay() === 5 && kAlarm.time === hhmm) {
    const key = `${todayKey()}-${hhmm}`;
    if (kAlarm.lastTriggeredKey !== key) {
      kAlarm.lastTriggeredKey = key;
      saveLocalState();
      triggerKoomanAlarmNotification(false);
    }
  }
}

function renderKoomanPage() {
  const timeInput = document.getElementById("koomanAlarmTime");
  const toggleBtn = document.getElementById("toggleKoomanAlarmBtn");
  const statusEl = document.getElementById("koomanAlarmStatus");
  const grid = document.getElementById("koomanGrid");

  const alarm = state.koomanAlarm || { enabled: true, time: "21:00" };
  if (timeInput && document.activeElement !== timeInput) {
    timeInput.value = alarm.time || "21:00";
  }
  if (toggleBtn) {
    toggleBtn.textContent = alarm.enabled ? "آلارم جمعه: روشن" : "آلارم جمعه: خاموش";
    toggleBtn.classList.toggle("active-mode", Boolean(alarm.enabled));
  }
  if (statusEl) {
    statusEl.textContent = alarm.enabled
      ? `آلارم هر جمعه ساعت ${alarm.time} فعاله تا فیلم کومان رو از دست ندین.`
      : "آلارم جمعه الان خاموشه.";
  }

  if (!grid) return;
  const list = (state.koomanMovies || []).filter((item) =>
    koomanFilter === "all" ? true : item.liked === koomanFilter
  );

  if (!list.length) {
    grid.innerHTML = `<div class="panel"><p class="muted">تو این دسته‌بندی هنوز فیلمی ثبت نشده.</p></div>`;
    return;
  }

  grid.innerHTML = list
    .map(
      (item) => `
      <div class="vault-card">
        <div class="panel-head">
          <span class="badge-red">${escapeHtml(getLikedBadgeText(item.liked))}</span>
          <span class="time-stamp-pill">${escapeHtml(item.date || item.createdAt || "")}</span>
        </div>
        <h3 style="margin-top:8px;font-size:1.02rem">${escapeHtml(item.topic)}</h3>
        <p class="muted" style="margin-top:4px">ثبت‌شده توسط: ${escapeHtml(item.who || "نیایش و آرتین")}</p>
        <p style="margin-top:8px;font-size:0.88rem">${escapeHtml(item.review || "")}</p>
        <div style="margin-top:10px;display:flex;justify-content:flex-end">
          <button type="button" class="delete-btn" data-del-kooman="${escapeHtml(item.id)}">حذف</button>
        </div>
      </div>
    `
    )
    .join("");

  grid.querySelectorAll("[data-del-kooman]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-del-kooman");
      state.koomanMovies = (state.koomanMovies || []).filter((x) => x.id !== id);
      saveAndSync("یک فیلم کومان را حذف کرد");
      renderKoomanPage();
      renderHomeKoomanSummary();
      showToast("حذف شد.");
    });
  });
}

function setupKoomanPage() {
  const toggleBtn = document.getElementById("toggleKoomanAlarmBtn");
  const saveAlarmBtn = document.getElementById("saveKoomanAlarmBtn");
  const testAlarmBtn = document.getElementById("testKoomanAlarmBtn");
  const timeInput = document.getElementById("koomanAlarmTime");
  const saveMovieBtn = document.getElementById("saveKoomanBtn");

  toggleBtn?.addEventListener("click", () => {
    state.koomanAlarm.enabled = !state.koomanAlarm.enabled;
    saveAndSync(state.koomanAlarm.enabled ? "آلارم فیلم کومان جمعه را روشن کرد" : "آلارم فیلم کومان جمعه را خاموش کرد");
    renderKoomanPage();
    renderHomeKoomanSummary();
  });

  saveAlarmBtn?.addEventListener("click", () => {
    if (timeInput?.value) {
      state.koomanAlarm.time = timeInput.value;
      state.koomanAlarm.enabled = true;
      saveAndSync(`ساعت آلارم فیلم کومان جمعه را روی ${timeInput.value} تنظیم کرد`);
      renderKoomanPage();
      renderHomeKoomanSummary();
      showToast(`ساعت آلارم جمعه روی ${timeInput.value} تنظیم شد 🎬`);
    }
  });

  testAlarmBtn?.addEventListener("click", () => {
    triggerKoomanAlarmNotification(true);
  });

  saveMovieBtn?.addEventListener("click", () => {
    const topicEl = document.getElementById("koomanTopicInput");
    const likedEl = document.getElementById("koomanLikedSelect");
    const dateEl = document.getElementById("koomanDateInput");
    const whoEl = document.getElementById("koomanWhoInput");
    const reviewEl = document.getElementById("koomanReviewInput");

    const topic = topicEl?.value.trim();
    if (!topic) {
      showToast("اول موضوع یا اسم فیلم کومان رو بنویس.");
      return;
    }

    state.koomanMovies = state.koomanMovies || [];
    state.koomanMovies.unshift({
      id: "kooman-" + Date.now(),
      topic,
      liked: likedEl?.value || "loved",
      date: dateEl?.value || todayKey(),
      who: whoEl?.value || state.activeUser || "نیایش",
      review: reviewEl?.value.trim() || "",
      createdAt: nowStamp()
    });

    if (topicEl) topicEl.value = "";
    if (reviewEl) reviewEl.value = "";

    saveAndSync(`فیلم کومان «${topic}» را ثبت کرد`);
    renderKoomanPage();
    renderHomeKoomanSummary();
    showToast("فیلم کومان ثبت شد 🎬★");
  });

  document.querySelectorAll("[data-kooman-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-kooman-filter]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      koomanFilter = btn.getAttribute("data-kooman-filter") || "all";
      renderKoomanPage();
    });
  });
}

/* ---------- مودال عمومی ---------- */
function openModal(html) {
  const modal = document.getElementById("modal");
  const content = document.getElementById("modalContent");
  if (!modal || !content) return;
  content.innerHTML = html;
  modal.classList.add("open");
}

function closeModal() {
  const modal = document.getElementById("modal");
  if (modal) modal.classList.remove("open");
}

function setupModal() {
  document.getElementById("modalClose")?.addEventListener("click", closeModal);
  document.getElementById("modal")?.addEventListener("click", (e) => {
    if (e.target.id === "modal") closeModal();
  });
}

/* ---------- آلبوم خاطره‌ها ---------- */
function renderMemories() {
  const grid = document.getElementById("memoryGrid");
  if (!grid) return;

  const list = (state.memories || []).filter((m) => {
    if (memoryFilter === "photo") return m.type === "photo";
    if (memoryFilter === "video") return m.type === "video";
    if (memoryFilter === "starred") return Boolean(m.starred);
    return true;
  });

  if (!list.length) {
    grid.innerHTML = `<div class="panel"><p class="muted">هنوز خاطره‌ای تو این بخش نیست.</p></div>`;
    return;
  }

  grid.innerHTML = list
    .map((m) => {
      const mediaHtml = m.url
        ? m.type === "video"
          ? `<video src="${escapeHtml(m.url)}" controls></video>`
          : `<img src="${escapeHtml(m.url)}" alt="${escapeHtml(m.title)}">`
        : `<div style="height:120px;display:flex;align-items:center;justify-content:center;background:var(--bg-elevated);color:var(--text-muted);font-size:0.8rem;padding:12px;text-align:center">خاطره متنی / بدون لینک عکس</div>`;
      return `
        <div class="memory-card">
          ${mediaHtml}
          <div class="memory-body">
            <div class="panel-head">
              <strong>${escapeHtml(m.title)}</strong>
              <button type="button" class="small-btn ${m.starred ? "active-mode" : ""}" data-star-mem="${escapeHtml(m.id)}">${m.starred ? "★" : "☆"}</button>
            </div>
            <p class="muted" style="margin-top:6px">${escapeHtml(m.caption || "")}</p>
            <div class="panel-head" style="margin-top:10px">
              <span class="time-stamp-pill">${escapeHtml(m.date || m.time || "")}</span>
              <button type="button" class="delete-btn" data-del-mem="${escapeHtml(m.id)}">حذف</button>
            </div>
          </div>
        </div>
      `;
    })
    .join("");

  grid.querySelectorAll("[data-star-mem]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-star-mem");
      const target = (state.memories || []).find((x) => x.id === id);
      if (target) {
        target.starred = !target.starred;
        saveAndSync(`ستاره خاطره «${target.title}» را تغییر داد`);
        renderMemories();
      }
    });
  });

  grid.querySelectorAll("[data-del-mem]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-del-mem");
      state.memories = (state.memories || []).filter((x) => x.id !== id);
      saveAndSync("یک خاطره را حذف کرد");
      renderMemories();
      renderHomeStats();
      showToast("خاطره حذف شد.");
    });
  });
}

function setupMemories() {
  document.querySelectorAll("[data-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-filter]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      memoryFilter = btn.getAttribute("data-filter") || "all";
      renderMemories();
    });
  });

  document.getElementById("addMemoryBtn")?.addEventListener("click", () => {
    openModal(`
      <h3>خاطره جدید منو آرتین ★</h3>
      <p class="muted" style="margin-top:4px">برای اینکه آرتین هم روی گوشی خودش ببینه، لینک مستقیم عکس/فیلم رو بذار یا از فایل‌های داخل گیت‌هاب لینک بده.</p>
      <div style="margin-top:12px;display:flex;flex-direction:column;gap:9px">
        <input id="modalMemTitle" placeholder="عنوان خاطره...">
        <select id="modalMemType">
          <option value="photo">عکس</option>
          <option value="video">فیلم</option>
        </select>
        <input id="modalMemUrl" placeholder="لینک مستقیم عکس یا فیلم...">
        <input id="modalMemFile" type="file" accept="image/*,video/*">
        <input id="modalMemDate" placeholder="تاریخ (مثلاً ۷ اردیبهشت یا ۱۴۰۵/۰۲/۰۷)">
        <textarea id="modalMemCaption" rows="3" placeholder="توضیح خاطره..."></textarea>
        <button type="button" class="primary-btn" id="modalSaveMemBtn">ثبت خاطره</button>
      </div>
    `);

    document.getElementById("modalSaveMemBtn")?.addEventListener("click", () => {
      const title = document.getElementById("modalMemTitle")?.value.trim();
      if (!title) {
        showToast("عنوان خاطره رو بنویس.");
        return;
      }
      const type = document.getElementById("modalMemType")?.value || "photo";
      const directUrl = document.getElementById("modalMemUrl")?.value.trim() || "";
      const date = document.getElementById("modalMemDate")?.value.trim() || nowStamp();
      const caption = document.getElementById("modalMemCaption")?.value.trim() || "";
      const file = document.getElementById("modalMemFile")?.files?.[0];

      const commit = (finalUrl) => {
        state.memories.unshift({
          id: "mem-" + Date.now(),
          type,
          title,
          url: finalUrl,
          date,
          caption,
          starred: false,
          time: nowStamp()
        });
        saveAndSync(`خاطره «${title}» را ثبت کرد`);
        renderMemories();
        renderHomeStats();
        closeModal();
        showToast("خاطره اضافه شد ★");
      };

      if (file && !directUrl) {
        const reader = new FileReader();
        reader.onload = () => commit(String(reader.result || ""));
        reader.readAsDataURL(file);
      } else {
        commit(directUrl);
      }
    });
  });
}

/* ---------- داستان ما ---------- */
function renderTimeline() {
  const el = document.getElementById("timeline");
  if (!el) return;
  el.innerHTML = (state.timeline || [])
    .map(
      (item) => `
      <div class="story-node">
        <div class="panel-head">
          <strong>${escapeHtml(item.title)}</strong>
          <span class="badge-red">${escapeHtml(item.date)}</span>
        </div>
        <p class="muted" style="margin-top:6px">${escapeHtml(item.text)}</p>
      </div>
    `
    )
    .join("");
}

function setupTimeline() {
  document.getElementById("addTimelineBtn")?.addEventListener("click", () => {
    openModal(`
      <h3>اتفاق مهم جدید تو داستان ما</h3>
      <div style="margin-top:12px;display:flex;flex-direction:column;gap:9px">
        <input id="tlTitleInput" placeholder="عنوان اتفاق مهم...">
        <input id="tlDateInput" placeholder="تاریخ (مثلاً ۷ اردیبهشت)">
        <textarea id="tlTextInput" rows="3" placeholder="توضیح این لحظه..."></textarea>
        <button type="button" class="primary-btn" id="tlSaveBtn">ذخیره تو داستان ما</button>
      </div>
    `);

    document.getElementById("tlSaveBtn")?.addEventListener("click", () => {
      const title = document.getElementById("tlTitleInput")?.value.trim();
      const date = document.getElementById("tlDateInput")?.value.trim() || nowStamp();
      const text = document.getElementById("tlTextInput")?.value.trim() || "";
      if (!title) return;
      state.timeline.push({ id: "tl-" + Date.now(), title, date, text });
      saveAndSync(`اتفاق مهم «${title}» را به داستان اضافه کرد`);
      renderTimeline();
      closeModal();
      showToast("به داستان‌تون اضافه شد ★");
    });
  });
}

/* ---------- اولین‌های ما و عکس‌های مود ---------- */
function renderFirsts() {
  const grid = document.getElementById("firstsGrid");
  if (!grid) return;
  grid.innerHTML = (state.firsts || [])
    .map(
      (f) => `
      <div class="vault-card">
        <div class="panel-head">
          <span class="badge-red">${escapeHtml(f.date || "اولین بار")}</span>
          <button type="button" class="delete-btn" data-del-first="${escapeHtml(f.id)}">حذف</button>
        </div>
        <h3 style="margin-top:8px;font-size:1rem">${escapeHtml(f.label)}</h3>
        <p class="muted" style="margin-top:6px">${escapeHtml(f.note || "")}</p>
      </div>
    `
    )
    .join("");

  grid.querySelectorAll("[data-del-first]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-del-first");
      state.firsts = (state.firsts || []).filter((x) => x.id !== id);
      saveAndSync("یک مورد از اولین‌ها را حذف کرد");
      renderFirsts();
    });
  });
}

function setupFirsts() {
  document.getElementById("saveFirstBtn")?.addEventListener("click", () => {
    const labelEl = document.getElementById("firstLabelInput");
    const dateEl = document.getElementById("firstDateInput");
    const noteEl = document.getElementById("firstNoteInput");
    const label = labelEl?.value.trim();
    if (!label) return;
    state.firsts.unshift({
      id: "first-" + Date.now(),
      label,
      date: dateEl?.value.trim() || nowStamp(),
      note: noteEl?.value.trim() || "",
      time: nowStamp()
    });
    if (labelEl) labelEl.value = "";
    if (dateEl) dateEl.value = "";
    if (noteEl) noteEl.value = "";
    saveAndSync(`اولین خاطره «${label}» را ثبت کرد`);
    renderFirsts();
    showToast("ثبت شد ★");
  });
}

function renderMoodAlbum() {
  const grid = document.getElementById("moodAlbumGrid");
  if (!grid) return;
  if (!state.moodAlbum?.length) {
    grid.innerHTML = `<div class="panel"><p class="muted">هنوز عکس مودی ثبت نشده.</p></div>`;
    return;
  }
  grid.innerHTML = state.moodAlbum
    .map(
      (item) => `
      <div class="memory-card">
        ${item.photo ? `<img src="${escapeHtml(item.photo)}" alt="${escapeHtml(item.vibe)}">` : ""}
        <div class="memory-body">
          <div class="panel-head">
            <span class="badge-red">${escapeHtml(item.who)}</span>
            <span class="time-stamp-pill">${escapeHtml(item.time)}</span>
          </div>
          <strong style="display:block;margin-top:6px">${escapeHtml(item.vibe)}</strong>
          <p class="muted" style="margin-top:4px">${escapeHtml(item.note || "")}</p>
        </div>
      </div>
    `
    )
    .join("");
}

function setupMoodAlbum() {
  document.getElementById("saveMoodAlbumBtn")?.addEventListener("click", () => {
    const who = document.getElementById("moodAlbumWho")?.value || state.activeUser || "نیایش";
    const vibe = document.getElementById("moodAlbumVibe")?.value.trim();
    const note = document.getElementById("moodAlbumNote")?.value.trim() || "";
    const urlInput = document.getElementById("moodAlbumPhotoUrl")?.value.trim() || "";
    const file = document.getElementById("moodAlbumPhoto")?.files?.[0];
    if (!vibe) {
      showToast("مود الان رو بنویس.");
      return;
    }
    const pushItem = (photoSrc) => {
      state.moodAlbum.unshift({
        id: "mood-" + Date.now(),
        who,
        vibe,
        note,
        photo: photoSrc,
        time: nowStamp()
      });
      saveAndSync(`${who} مود «${vibe}» را ثبت کرد`);
      renderMoodAlbum();
      showToast("ثبت شد ★");
    };
    if (file && !urlInput) {
      const reader = new FileReader();
      reader.onload = () => pushItem(String(reader.result || ""));
      reader.readAsDataURL(file);
    } else {
      pushItem(urlInput);
    }
  });
}

/* ---------- عکس‌های بچگی ---------- */
function renderChildGalleries() {
  ["niyayesh", "artin"].forEach((key) => {
    const container = document.getElementById(key === "niyayesh" ? "childGalleryN" : "childGalleryA");
    if (!container) return;
    const list = state.childhood?.[key] || [];
    container.innerHTML = list
      .map((item, idx) => {
        const url = typeof item === "string" ? item : item.url;
        const time = typeof item === "object" && item.time ? item.time : "";
        return `
          <div class="child-photo-item">
            <img src="${escapeHtml(url)}" alt="عکس بچگی">
            ${time ? `<span class="photo-time-badge">${escapeHtml(time)}</span>` : ""}
            <button type="button" class="child-photo-del" data-child-del="${key}:${idx}" aria-label="حذف">&times;</button>
          </div>
        `;
      })
      .join("");

    container.querySelectorAll("[data-child-del]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const [k, iStr] = (btn.getAttribute("data-child-del") || "").split(":");
        const idx = Number(iStr);
        if (state.childhood[k]) {
          state.childhood[k].splice(idx, 1);
          saveAndSync("یک عکس بچگی را حذف کرد");
          renderChildGalleries();
          renderHomeCornerPhoto();
        }
      });
    });
  });
}

function setupChildhood() {
  document.getElementById("childUploadN")?.addEventListener("change", (e) => {
    Array.from(e.target.files || []).forEach((file) => {
      const reader = new FileReader();
      reader.onload = () => {
        state.childhood.niyayesh.unshift({ url: String(reader.result || ""), time: nowStamp() });
        saveAndSync("عکس بچگی نیایش را اضافه کرد");
        renderChildGalleries();
      };
      reader.readAsDataURL(file);
    });
  });

  document.getElementById("childUploadA")?.addEventListener("change", (e) => {
    Array.from(e.target.files || []).forEach((file) => {
      const reader = new FileReader();
      reader.onload = () => {
        state.childhood.artin.unshift({ url: String(reader.result || ""), time: nowStamp() });
        saveAndSync("عکس بچگی آرتین را اضافه کرد");
        renderChildGalleries();
      };
      reader.readAsDataURL(file);
    });
  });

  document.getElementById("addChildUrlNBtn")?.addEventListener("click", () => {
    const inp = document.getElementById("childUrlN");
    const val = inp?.value.trim();
    if (!val) return;
    state.childhood.niyayesh.unshift({ url: val, time: nowStamp() });
    if (inp) inp.value = "";
    saveAndSync("لینک عکس بچگی نیایش را اضافه کرد");
    renderChildGalleries();
    renderHomeCornerPhoto();
  });

  document.getElementById("addChildUrlABtn")?.addEventListener("click", () => {
    const inp = document.getElementById("childUrlA");
    const val = inp?.value.trim();
    if (!val) return;
    state.childhood.artin.unshift({ url: val, time: nowStamp() });
    if (inp) inp.value = "";
    saveAndSync("لینک عکس بچگی آرتین را اضافه کرد");
    renderChildGalleries();
    renderHomeCornerPhoto();
  });
}

/* ---------- نامه‌های پاکتی ---------- */
function renderLetters() {
  const grid = document.getElementById("letterGrid");
  if (!grid) return;

  grid.innerHTML = (state.letters || [])
    .map((letItem) => {
      const repliesHtml = (letItem.replies || [])
        .map(
          (r) => `
          <div class="reply-bubble ${r.from === "آرتین" ? "from-artin" : ""}">
            <div>
              <strong>${escapeHtml(r.from)}:</strong> ${escapeHtml(r.text)}
              <span class="reply-time">${escapeHtml(r.time || "")}</span>
            </div>
          </div>
        `
        )
        .join("");

      return `
        <div class="envelope-card" data-letter-id="${escapeHtml(letItem.id)}">
          <div class="envelope-cover">
            <div>
              <span class="eyebrow">از طرف ${escapeHtml(letItem.from)}</span>
              <h3 style="font-size:1rem;margin-top:2px">${escapeHtml(letItem.title)}</h3>
              <span class="muted">${escapeHtml(letItem.time || "")}</span>
            </div>
            <div class="envelope-wax">★</div>
          </div>
          <div class="envelope-letter-inner">
            <div class="paper-sheet ${escapeHtml(letItem.paper || "paper-lined")} ${escapeHtml(letItem.font || "font-sans-clean")}" style="color:${escapeHtml(letItem.ink || "#FFFFFF")};white-space:pre-line">${escapeHtml(letItem.body)}</div>
            <div class="replies-box">${repliesHtml}</div>
            <form class="reply-form-pill" data-reply-form="${escapeHtml(letItem.id)}">
              <select>
                <option value="نیایش" ${state.activeUser === "نیایش" ? "selected" : ""}>نیایش</option>
                <option value="آرتین" ${state.activeUser === "آرتین" ? "selected" : ""}>آرتین</option>
              </select>
              <input placeholder="جواب بنویس...">
              <button type="submit" class="small-btn">ارسال</button>
            </form>
            <div style="margin-top:10px;display:flex;justify-content:flex-end">
              <button type="button" class="delete-btn" data-del-letter="${escapeHtml(letItem.id)}">حذف نامه</button>
            </div>
          </div>
        </div>
      `;
    })
    .join("");

  grid.querySelectorAll(".envelope-cover").forEach((cov) => {
    cov.addEventListener("click", () => {
      cov.closest(".envelope-card")?.classList.toggle("opened");
    });
  });

  grid.querySelectorAll("[data-reply-form]").forEach((form) => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const id = form.getAttribute("data-reply-form");
      const from = form.querySelector("select")?.value || state.activeUser || "نیایش";
      const inp = form.querySelector("input");
      const text = inp?.value.trim();
      if (!text) return;
      const target = (state.letters || []).find((x) => x.id === id);
      if (target) {
        target.replies = target.replies || [];
        target.replies.push({ from, text, time: nowStamp() });
        saveAndSync(`${from} زیر نامه «${target.title}» جواب نوشت`);
        renderLetters();
        document.querySelector(`[data-letter-id="${id}"]`)?.classList.add("opened");
      }
    });
  });

  grid.querySelectorAll("[data-del-letter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-del-letter");
      state.letters = (state.letters || []).filter((x) => x.id !== id);
      saveAndSync("یک نامه را حذف کرد");
      renderLetters();
      renderHomeStats();
    });
  });
}

function setupLetters() {
  const paperTypeSel = document.getElementById("letterPaperType");
  const fontTypeSel = document.getElementById("letterFontType");
  const editorSheet = document.getElementById("letterPaperEditor");
  const bodyEl = document.getElementById("letterBody");
  const counterEl = document.getElementById("letterWordCounter");

  function updateEditorStyle() {
    if (!editorSheet || !bodyEl) return;
    editorSheet.className = `paper-sheet ${paperTypeSel?.value || "paper-lined"} ${fontTypeSel?.value || "font-sans-clean"}`;
    bodyEl.style.color = selectedInk;
  }

  function updateCounter() {
    if (!bodyEl || !counterEl) return;
    const text = bodyEl.value.trim();
    const words = text ? text.split(/\s+/).length : 0;
    counterEl.textContent = `${bodyEl.value.length} حرف • ${words} کلمه`;
  }

  paperTypeSel?.addEventListener("change", updateEditorStyle);
  fontTypeSel?.addEventListener("change", updateEditorStyle);
  bodyEl?.addEventListener("input", updateCounter);

  document.querySelectorAll("#letterInkSwatches .ink-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#letterInkSwatches .ink-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      selectedInk = btn.getAttribute("data-ink") || "#FFFFFF";
      updateEditorStyle();
    });
  });

  document.querySelectorAll("[data-insert-mark]").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (!bodyEl) return;
      const mark = btn.getAttribute("data-insert-mark") || "★";
      bodyEl.value += (bodyEl.value ? " " : "") + mark;
      updateCounter();
    });
  });

  document.getElementById("frameLetterMarksBtn")?.addEventListener("click", () => {
    if (!bodyEl) return;
    const val = bodyEl.value.trim();
    bodyEl.value = `★ ✦ ⚝ ✮\n${val}\n✮ ⚝ ✦ ★`;
    updateCounter();
  });

  document.getElementById("saveLetterBtn")?.addEventListener("click", () => {
    const from = document.getElementById("letterFrom")?.value || state.activeUser || "نیایش";
    const title = document.getElementById("letterTitle")?.value.trim();
    const body = bodyEl?.value.trim();
    if (!title || !body) {
      showToast("موضوع و متن نامه رو بنویس.");
      return;
    }
    state.letters.unshift({
      id: "let-" + Date.now(),
      from,
      title,
      body,
      paper: paperTypeSel?.value || "paper-lined",
      font: fontTypeSel?.value || "font-sans-clean",
      ink: selectedInk,
      time: nowStamp(),
      replies: []
    });
    if (document.getElementById("letterTitle")) document.getElementById("letterTitle").value = "";
    if (bodyEl) bodyEl.value = "";
    updateCounter();
    saveAndSync(`${from} نامه «${title}» را فرستاد`);
    renderLetters();
    renderHomeStats();
    showToast("نامه مهر و ارسال شد 💌");
  });
}

/* ---------- وقتی اینجوری شدی بخون و کپسول زمان ---------- */
function renderOpenWhen() {
  const grid = document.getElementById("openWhenGrid");
  if (!grid) return;
  grid.innerHTML = (state.openWhen || [])
    .map(
      (item) => `
      <div class="vault-card">
        <span class="badge-red">${escapeHtml(item.trigger)}</span>
        <h3 style="margin-top:8px;font-size:1rem">${escapeHtml(item.title || "یادداشت مخصوص")}</h3>
        <p style="margin-top:6px;font-size:0.88rem;white-space:pre-line">${escapeHtml(item.body)}</p>
        <div class="panel-head" style="margin-top:10px">
          <span class="muted">از طرف ${escapeHtml(item.from)}</span>
          <button type="button" class="delete-btn" data-del-ow="${escapeHtml(item.id)}">حذف</button>
        </div>
      </div>
    `
    )
    .join("");

  grid.querySelectorAll("[data-del-ow]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-del-ow");
      state.openWhen = (state.openWhen || []).filter((x) => x.id !== id);
      saveAndSync("یک نامه «وقتی اینجوری شدی» را حذف کرد");
      renderOpenWhen();
    });
  });
}

function setupOpenWhen() {
  document.getElementById("saveOpenWhenBtn")?.addEventListener("click", () => {
    const trigger = document.getElementById("openWhenTrigger")?.value || "";
    const from = document.getElementById("openWhenFrom")?.value || state.activeUser || "نیایش";
    const title = document.getElementById("openWhenTitle")?.value.trim() || "";
    const body = document.getElementById("openWhenBody")?.value.trim() || "";
    if (!body) return;
    state.openWhen.unshift({ id: "ow-" + Date.now(), trigger, from, title, body, time: nowStamp() });
    if (document.getElementById("openWhenTitle")) document.getElementById("openWhenTitle").value = "";
    if (document.getElementById("openWhenBody")) document.getElementById("openWhenBody").value = "";
    saveAndSync(`نامه «${trigger}» را ذخیره کرد`);
    renderOpenWhen();
    showToast("ذخیره شد ★");
  });
}

function renderCapsules() {
  const grid = document.getElementById("capsuleGrid");
  if (!grid) return;
  const nowDate = todayKey();
  grid.innerHTML = (state.capsules || [])
    .map((cap) => {
      const unlocked = !cap.unlockDate || cap.unlockDate <= nowDate;
      return `
        <div class="vault-card">
          <div class="panel-head">
            <span class="badge-red">${unlocked ? "باز شده ★" : `قفل تا ${escapeHtml(cap.unlockDate)}`}</span>
            <span class="muted">از ${escapeHtml(cap.from)}</span>
          </div>
          <h3 style="margin-top:8px;font-size:1rem">${escapeHtml(cap.title)}</h3>
          <p style="margin-top:6px;font-size:0.88rem">${unlocked ? escapeHtml(cap.body) : "هنوز وقتش نرسیده؛ صبر کن تا باز شه 🔒"}</p>
          <div style="margin-top:10px;display:flex;justify-content:flex-end">
            <button type="button" class="delete-btn" data-del-cap="${escapeHtml(cap.id)}">حذف</button>
          </div>
        </div>
      `;
    })
    .join("");

  grid.querySelectorAll("[data-del-cap]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-del-cap");
      state.capsules = (state.capsules || []).filter((x) => x.id !== id);
      saveAndSync("یک کپسول زمان را حذف کرد");
      renderCapsules();
    });
  });
}

function setupCapsules() {
  document.getElementById("saveCapsuleBtn")?.addEventListener("click", () => {
    const from = document.getElementById("capsuleFrom")?.value || state.activeUser || "نیایش";
    const unlockDate = document.getElementById("capsuleUnlockDate")?.value || "";
    const title = document.getElementById("capsuleTitle")?.value.trim();
    const body = document.getElementById("capsuleBody")?.value.trim();
    if (!title || !body) return;
    state.capsules.unshift({ id: "cap-" + Date.now(), from, unlockDate, title, body, time: nowStamp() });
    if (document.getElementById("capsuleTitle")) document.getElementById("capsuleTitle").value = "";
    if (document.getElementById("capsuleBody")) document.getElementById("capsuleBody").value = "";
    saveAndSync(`کپسول زمان «${title}» را ثبت کرد`);
    renderCapsules();
    showToast("کپسول زمان ثبت شد ⏳");
  });
}

/* ---------- ویس بوس و پلی‌لیست ---------- */
function renderKisses() {
  const grid = document.getElementById("kissGrid");
  if (!grid) return;
  if (!state.kisses?.length) {
    grid.innerHTML = `<div class="panel"><p class="muted">هنوز ویس بوسی ضبط نشده.</p></div>`;
    return;
  }
  grid.innerHTML = state.kisses
    .map(
      (k) => `
      <div class="vault-card">
        <div class="panel-head">
          <span class="badge-red">${escapeHtml(k.sender)}</span>
          <span class="time-stamp-pill">${escapeHtml(k.time)}</span>
        </div>
        <h3 style="margin-top:8px;font-size:1rem">${escapeHtml(k.title)}</h3>
        ${k.audio ? `<audio controls src="${escapeHtml(k.audio)}" style="width:100%;margin-top:10px"></audio>` : ""}
        <div style="margin-top:10px;display:flex;justify-content:flex-end">
          <button type="button" class="delete-btn" data-del-kiss="${escapeHtml(k.id)}">حذف</button>
        </div>
      </div>
    `
    )
    .join("");

  grid.querySelectorAll("[data-del-kiss]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-del-kiss");
      state.kisses = (state.kisses || []).filter((x) => x.id !== id);
      saveAndSync("یک ویس بوس را حذف کرد");
      renderKisses();
    });
  });
}

function setupKisses() {
  const recBtn = document.getElementById("recordKissBtn");
  const stopBtn = document.getElementById("stopKissBtn");
  const statusEl = document.getElementById("kissRecordStatus");

  recBtn?.addEventListener("click", async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      recordedChunks = [];
      mediaRecorder = new MediaRecorder(stream);
      mediaRecorder.ondataavailable = (e) => {
        if (e.data.size > 0) recordedChunks.push(e.data);
      };
      mediaRecorder.onstop = () => {
        stream.getTracks().forEach((t) => t.stop());
        const blob = new Blob(recordedChunks, { type: "audio/webm" });
        const reader = new FileReader();
        reader.onload = () => {
          const sender = document.getElementById("kissSender")?.value || state.activeUser || "نیایش";
          const title = document.getElementById("kissTitle")?.value.trim() || `ویس بوس ${sender}`;
          state.kisses.unshift({
            id: "kiss-" + Date.now(),
            sender,
            title,
            audio: String(reader.result || ""),
            time: nowStamp()
          });
          if (document.getElementById("kissTitle")) document.getElementById("kissTitle").value = "";
          saveAndSync(`${sender} ویس بوس «${title}» را ضبط کرد`);
          renderKisses();
          showToast("ویس بوس ذخیره شد 😘");
        };
        reader.readAsDataURL(blob);
      };
      mediaRecorder.start();
      recBtn.style.display = "none";
      if (stopBtn) stopBtn.style.display = "inline-flex";
      if (statusEl) statusEl.textContent = "در حال ضبط ویس...";
    } catch {
      showToast("دسترسی میکروفون داده نشد یا پشتیبانی نمی‌شود.");
    }
  });

  stopBtn?.addEventListener("click", () => {
    if (mediaRecorder && mediaRecorder.state !== "inactive") {
      mediaRecorder.stop();
    }
    if (recBtn) recBtn.style.display = "inline-flex";
    stopBtn.style.display = "none";
    if (statusEl) statusEl.textContent = "میکروفون آماده است";
  });
}

function renderSongs() {
  const grid = document.getElementById("favSongGrid");
  if (!grid) return;

  const list = (state.songs || []).filter((s) =>
    songMoodFilter === "all" ? true : s.mood === songMoodFilter
  );

  if (!list.length) {
    grid.innerHTML = `<div class="panel"><p class="muted">تو این مود آهنگی ثبت نشده.</p></div>`;
    return;
  }

  grid.innerHTML = list
    .map((s, idx) => {
      const isPlaying = activeSongId === s.id;
      return `
        <div class="playlist-row ${isPlaying ? "playing" : ""}" data-song-row="${escapeHtml(s.id)}">
          <div class="playlist-row-main">
            <div class="playlist-track-info">
              <span class="track-number">${idx + 1}</span>
              <div>
                <strong>${escapeHtml(s.title)}</strong>
                <div style="margin-top:3px"><span class="song-mood-tag">${escapeHtml(s.mood || "عاشقانه")}</span></div>
              </div>
            </div>
            <div class="inline-form">
              ${s.url ? `<button type="button" class="small-btn" data-play-song="${escapeHtml(s.id)}">${isPlaying ? "توقف" : "پخش"}</button>` : `<span class="muted">بدون فایل صوتی</span>`}
              <button type="button" class="delete-btn" data-del-song="${escapeHtml(s.id)}">حذف</button>
            </div>
          </div>
          ${s.url ? `<div class="custom-player-bar"><span class="song-cur">0:00</span><input type="range" class="song-seek" min="0" max="100" value="0"><span class="song-dur">0:00</span></div>` : ""}
          ${s.lyrics ? `<div class="lyrics-sheet">${escapeHtml(s.lyrics)}</div>` : ""}
        </div>
      `;
    })
    .join("");

  grid.querySelectorAll("[data-play-song]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-play-song");
      const song = (state.songs || []).find((x) => x.id === id);
      if (!song?.url) return;

      if (activeSongId === id && activeAudio) {
        activeAudio.pause();
        activeAudio = null;
        activeSongId = null;
        renderSongs();
        return;
      }

      if (activeAudio) activeAudio.pause();
      activeAudio = new Audio(song.url);
      activeSongId = id;
      renderSongs();

      const row = grid.querySelector(`[data-song-row="${id}"]`);
      const seek = row?.querySelector(".song-seek");
      const curEl = row?.querySelector(".song-cur");
      const durEl = row?.querySelector(".song-dur");

      const fmt = (sec) => {
        if (!Number.isFinite(sec)) return "0:00";
        const m = Math.floor(sec / 60);
        const r = Math.floor(sec % 60);
        return `${m}:${String(r).padStart(2, "0")}`;
      };

      activeAudio.addEventListener("timeupdate", () => {
        if (!activeAudio) return;
        if (seek && activeAudio.duration) {
          seek.value = String((activeAudio.currentTime / activeAudio.duration) * 100);
        }
        if (curEl) curEl.textContent = fmt(activeAudio.currentTime);
        if (durEl) durEl.textContent = fmt(activeAudio.duration);
      });

      seek?.addEventListener("input", () => {
        if (activeAudio && activeAudio.duration) {
          activeAudio.currentTime = (Number(seek.value) / 100) * activeAudio.duration;
        }
      });

      activeAudio.addEventListener("ended", () => {
        if (state.playlistRepeat) {
          activeAudio.currentTime = 0;
          activeAudio.play();
        } else {
          activeSongId = null;
          activeAudio = null;
          renderSongs();
        }
      });

      activeAudio.play().catch(() => showToast("پخش این لینک در مرورگر ممکن نشد."));
    });
  });

  grid.querySelectorAll("[data-del-song]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-del-song");
      if (activeSongId === id && activeAudio) {
        activeAudio.pause();
        activeAudio = null;
        activeSongId = null;
      }
      state.songs = (state.songs || []).filter((x) => x.id !== id);
      saveAndSync("یک آهنگ را از پلی‌لیست حذف کرد");
      renderSongs();
    });
  });
}

function setupSongs() {
  document.querySelectorAll("[data-song-mood]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-song-mood]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      songMoodFilter = btn.getAttribute("data-song-mood") || "all";
      renderSongs();
    });
  });

  const repBtn = document.getElementById("togglePlaylistRepeatBtn");
  repBtn?.addEventListener("click", () => {
    state.playlistRepeat = !state.playlistRepeat;
    repBtn.classList.toggle("active-mode", Boolean(state.playlistRepeat));
    saveLocalState();
    showToast(state.playlistRepeat ? "تکرار خودکار روشن شد" : "تکرار خودکار خاموش شد");
  });

  document.getElementById("saveFavSongBtn")?.addEventListener("click", () => {
    const titleEl = document.getElementById("favSongTitle");
    const moodEl = document.getElementById("favSongMood");
    const linkEl = document.getElementById("favSongLink");
    const fileEl = document.getElementById("favSongFile");
    const lyricsEl = document.getElementById("favSongLyrics");

    const title = titleEl?.value.trim();
    if (!title) {
      showToast("اسم آهنگ رو بنویس.");
      return;
    }

    const pushSong = (audioUrl) => {
      state.songs.unshift({
        id: "song-" + Date.now(),
        title,
        mood: moodEl?.value || "عاشقانه",
        url: audioUrl,
        lyrics: lyricsEl?.value.trim() || "",
        time: nowStamp()
      });
      if (titleEl) titleEl.value = "";
      if (linkEl) linkEl.value = "";
      if (lyricsEl) lyricsEl.value = "";
      saveAndSync(`آهنگ «${title}» را به پلی‌لیست اضافه کرد`);
      renderSongs();
      showToast("آهنگ اضافه شد 🎵");
    };

    const linkVal = linkEl?.value.trim() || "";
    const file = fileEl?.files?.[0];
    if (file && !linkVal) {
      const reader = new FileReader();
      reader.onload = () => pushSong(String(reader.result || ""));
      reader.readAsDataURL(file);
    } else {
      pushSong(linkVal);
    }
  });
}

/* ---------- بغل و بوس و گردونه ۲ گزینه‌ای ---------- */
function renderAffection() {
  const countersEl = document.getElementById("affectionCounters");
  const logGrid = document.getElementById("affectionLogGrid");
  const makeupStatus = document.getElementById("makeupReminderStatus");

  const logs = state.affectionLogs || [];
  const hugs = logs.filter((x) => x.kind === "hug").length;
  const kisses = logs.filter((x) => x.kind === "kiss").length;

  if (countersEl) {
    countersEl.innerHTML = `
      <span class="pill-badge">بغل‌ها: ${hugs} ★</span>
      <span class="pill-badge">بوس‌ها: ${kisses} ✦</span>
    `;
  }

  if (makeupStatus) {
    if (!state.makeupReminder?.note) {
      makeupStatus.textContent = "یادآور بعد آشتی فعلاً خالیه.";
    } else {
      makeupStatus.textContent = state.makeupReminder.done
        ? `انجام شد: «${state.makeupReminder.note}»`
        : `در انتظار: «${state.makeupReminder.note}» (${state.makeupReminder.updatedAt || ""})`;
    }
  }

  if (logGrid) {
    logGrid.innerHTML = `<div class="stack-list">${
      logs.length
        ? logs
            .slice(0, 20)
            .map(
              (item) => `
              <div class="row-item">
                <div>
                  <strong>${escapeHtml(item.from)}</strong> ${item.kind === "hug" ? "یه بغل فرستاد 🤗" : "یه بوس فرستاد 😘"}
                  ${item.note ? `<span class="muted"> — ${escapeHtml(item.note)}</span>` : ""}
                </div>
                <span class="time-stamp-pill">${escapeHtml(item.time)}</span>
              </div>
            `
            )
            .join("")
        : `<p class="muted">هنوز بغل یا بوسی ثبت نشده.</p>`
    }</div>`;
  }
}

function setupAffection() {
  const stageTitle = document.getElementById("embraceStageTitle");
  const stageDesc = document.getElementById("embraceStageDesc");

  document.getElementById("sendVirtualHugBtn")?.addEventListener("click", () => {
    const from = document.getElementById("hugFrom")?.value || state.activeUser || "نیایش";
    const note = document.getElementById("hugNote")?.value.trim() || "";
    state.affectionLogs.unshift({ id: "aff-" + Date.now(), kind: "hug", from, note, time: nowStamp() });
    if (document.getElementById("hugNote")) document.getElementById("hugNote").value = "";
    if (stageTitle) stageTitle.textContent = `${from} یه بغل سفت فرستاد 🤗★`;
    if (stageDesc) stageDesc.textContent = note || "بغلِ گرم و صمیمی رسید آن‌ور خط!";
    saveAndSync(`${from} بغل فرستاد`);
    renderAffection();
    showToast("بغل فرستاده شد 🤗");
  });

  document.getElementById("sendVirtualKissBtn")?.addEventListener("click", () => {
    const from = document.getElementById("kissAffFrom")?.value || state.activeUser || "نیایش";
    const note = document.getElementById("kissAffNote")?.value.trim() || "";
    state.affectionLogs.unshift({ id: "aff-" + Date.now(), kind: "kiss", from, note, time: nowStamp() });
    if (document.getElementById("kissAffNote")) document.getElementById("kissAffNote").value = "";
    if (stageTitle) stageTitle.textContent = `${from} یه بوس فرستاد 😘✦`;
    if (stageDesc) stageDesc.textContent = note || "یه بوس قشنگ و بامزه ثبت شد!";
    saveAndSync(`${from} بوس فرستاد`);
    renderAffection();
    showToast("بوس فرستاده شد 😘");
  });

  document.getElementById("setMakeupReminderBtn")?.addEventListener("click", () => {
    const inp = document.getElementById("makeupNoteInput");
    const note = inp?.value.trim();
    if (!note) return;
    state.makeupReminder = { note, done: false, updatedAt: nowStamp() };
    if (inp) inp.value = "";
    saveAndSync("یادآور بعد آشتی را ثبت کرد");
    renderAffection();
    showToast("یادآور ثبت شد.");
  });

  document.getElementById("completeMakeupReminderBtn")?.addEventListener("click", () => {
    if (state.makeupReminder?.note) {
      state.makeupReminder.done = true;
      state.makeupReminder.updatedAt = nowStamp();
      saveAndSync("یادآور بعد آشتی را انجام‌شده زد");
      renderAffection();
      showToast("عالیه، انجام شد ★");
    }
  });
}

function renderApologyWheel() {
  const disc = document.getElementById("apologyWheelDisc");
  const histEl = document.getElementById("apologyWheelHistory");

  if (disc) {
    disc.style.background = `conic-gradient(var(--accent) 0deg 180deg, var(--accent-soft) 180deg 360deg)`;
    disc.style.transition = "transform 2.4s cubic-bezier(0.18, 0.86, 0.22, 1)";
    disc.style.transform = `rotate(${wheelRotation}deg)`;

    disc.innerHTML = `
      <span class="wheel-two-choice-label top-choice">مامان پناه</span>
      <span class="wheel-two-choice-label bottom-choice">بابای پناه</span>
    `;
  }

  if (histEl) {
    const validHistory = (state.apologyHistory || []).filter(
      (h) => h === "مامان پناه" || h === "بابای پناه"
    );
    histEl.innerHTML = validHistory
      .slice(0, 8)
      .map((h) => `<span class="history-pill">${escapeHtml(h)}</span>`)
      .join("");
  }
}

function setupApologyWheel() {
  const spinBtn = document.getElementById("spinApologyWheelBtn");
  const instantBtn = document.getElementById("instantApologyPickBtn");
  const resEl = document.getElementById("apologyWheelResult");
  const subEl = document.getElementById("apologyWheelSub");

  function applyPick(idx, animate) {
    const safeIdx = idx === 1 ? 1 : 0;
    const opt = APOLOGY_WHEEL_OPTIONS[safeIdx];

    if (animate) {
      const targetAngle = safeIdx === 0 ? 0 : 180;
      wheelRotation += 1080 + targetAngle;
      renderApologyWheel();
      setTimeout(() => {
        isSpinningWheel = false;
        if (resEl) resEl.textContent = opt.label;
        if (subEl) subEl.textContent = opt.sub;
        state.apologyHistory.unshift(opt.label);
        saveAndSync(`گردونه را چرخاند: ${opt.label}`);
        renderApologyWheel();
      }, 2450);
    } else {
      if (resEl) resEl.textContent = opt.label;
      if (subEl) subEl.textContent = opt.sub;
      state.apologyHistory.unshift(opt.label);
      saveAndSync(`نتیجه گردونه: ${opt.label}`);
      renderApologyWheel();
    }
  }

  spinBtn?.addEventListener("click", () => {
    if (isSpinningWheel) return;
    isSpinningWheel = true;
    const idx = Math.floor(Math.random() * 2);
    applyPick(idx, true);
  });

  instantBtn?.addEventListener("click", () => {
    const idx = Math.floor(Math.random() * 2);
    applyPick(idx, false);
  });
}

/* ---------- درد دل، شوخی‌ها، چالش‌ها ---------- */
function renderSafeNotes() {
  const listEl = document.getElementById("safeNotes");
  if (!listEl) return;
  if (!state.safeNotes?.length) {
    listEl.innerHTML = `<div class="panel"><p class="muted">هنوز یادداشتی تو گوشه درد دل ثبت نشده.</p></div>`;
    return;
  }
  listEl.innerHTML = state.safeNotes
    .map(
      (n) => `
      <div class="row-item">
        <div>
          <span class="badge-red">${escapeHtml(n.type)}</span>
          <strong style="margin-right:6px">${escapeHtml(n.author)}</strong>
          <p style="margin-top:6px;white-space:pre-line">${escapeHtml(n.body)}</p>
        </div>
        <div style="display:flex;flex-direction:column;align-items:flex-end;gap:6px">
          <span class="time-stamp-pill">${escapeHtml(n.time)}</span>
          <button type="button" class="delete-btn" data-del-safe="${escapeHtml(n.id)}">حذف</button>
        </div>
      </div>
    `
    )
    .join("");

  listEl.querySelectorAll("[data-del-safe]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-del-safe");
      state.safeNotes = (state.safeNotes || []).filter((x) => x.id !== id);
      saveAndSync("یک یادداشت درد دل را حذف کرد");
      renderSafeNotes();
    });
  });
}

function setupSafeNotes() {
  document.getElementById("saveSafeBtn")?.addEventListener("click", () => {
    const type = document.getElementById("safeMoodType")?.value || "درد دل";
    const body = document.getElementById("safeBody")?.value.trim();
    if (!body) return;
    state.safeNotes.unshift({
      id: "safe-" + Date.now(),
      type,
      author: state.activeUser || "نیایش",
      body,
      time: nowStamp()
    });
    if (document.getElementById("safeBody")) document.getElementById("safeBody").value = "";
    saveAndSync(`یادداشت «${type}» را ثبت کرد`);
    renderSafeNotes();
    showToast("یادداشت ذخیره شد.");
  });
}

function renderJokes() {
  const grid = document.getElementById("jokesGrid");
  if (!grid) return;
  if (!state.jokes?.length) {
    grid.innerHTML = `<div class="panel"><p class="muted">هنوز شوخی یا سوتی ثبت نشده.</p></div>`;
    return;
  }
  grid.innerHTML = state.jokes
    .map(
      (j) => `
      <div class="vault-card">
        <div class="panel-head">
          <span class="badge-red">${escapeHtml(j.tag)}</span>
          <span class="muted">${escapeHtml(j.person)}</span>
        </div>
        <p style="margin-top:8px">${escapeHtml(j.text)}</p>
        <div class="panel-head" style="margin-top:10px">
          <span class="time-stamp-pill">${escapeHtml(j.time)}</span>
          <button type="button" class="delete-btn" data-del-joke="${escapeHtml(j.id)}">حذف</button>
        </div>
      </div>
    `
    )
    .join("");

  grid.querySelectorAll("[data-del-joke]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-del-joke");
      state.jokes = (state.jokes || []).filter((x) => x.id !== id);
      saveAndSync("یک شوخی/سوتی را حذف کرد");
      renderJokes();
    });
  });
}

function setupJokes() {
  document.getElementById("saveJokeBtn")?.addEventListener("click", () => {
    const person = document.getElementById("jokePerson")?.value || state.activeUser || "نیایش";
    const tag = document.getElementById("jokeTag")?.value || "شوخی خودمون";
    const text = document.getElementById("jokeText")?.value.trim();
    if (!text) return;
    state.jokes.unshift({ id: "joke-" + Date.now(), person, tag, text, time: nowStamp() });
    if (document.getElementById("jokeText")) document.getElementById("jokeText").value = "";
    saveAndSync(`شوخی/سوتی «${tag}» را ثبت کرد`);
    renderJokes();
    showToast("تو آرشیو خنده‌ها ثبت شد 😂");
  });
}

function renderChallenges() {
  const listEl = document.getElementById("challengesList");
  if (!listEl) return;
  listEl.innerHTML = (state.challenges || [])
    .map(
      (ch) => `
      <label class="check-item ${ch.done ? "done" : ""}">
        <input type="checkbox" ${ch.done ? "checked" : ""} data-ch-id="${escapeHtml(ch.id)}">
        <span>${escapeHtml(ch.text)}</span>
      </label>
    `
    )
    .join("");

  listEl.querySelectorAll("[data-ch-id]").forEach((inp) => {
    inp.addEventListener("change", () => {
      const id = inp.getAttribute("data-ch-id");
      const target = (state.challenges || []).find((x) => x.id === id);
      if (target) {
        target.done = inp.checked;
        saveAndSync(`چالش «${target.text}» را ${target.done ? "انجام‌شده" : "باز"} زد`);
        renderChallenges();
      }
    });
  });
}

function setupChallenges() {
  document.getElementById("addChallengeBtn")?.addEventListener("click", () => {
    const inp = document.getElementById("challengeInput");
    const text = inp?.value.trim();
    if (!text) return;
    state.challenges.unshift({ id: "ch-" + Date.now(), text, done: false });
    if (inp) inp.value = "";
    saveAndSync(`چالش «${text}» را اضافه کرد`);
    renderChallenges();
  });

  document.getElementById("pickRandomChallengeBtn")?.addEventListener("click", () => {
    const pool = state.challenges || [];
    if (!pool.length) return;
    const picked = pool[Math.floor(Math.random() * pool.length)];
    showToast(`چالش شانسی: ${picked.text} 🔥`);
  });
}

/* ---------- تست، صفحه، کلاسا و یادآورها ---------- */
function renderStudyHub() {
  const goal = Number(state.dailyTestGoal || 50);
  const goalInput = document.getElementById("dailyTestGoalInput");
  if (goalInput && document.activeElement !== goalInput) goalInput.value = String(goal);

  const today = todayKey();
  const todayTests = (state.studyLogs || [])
    .filter((x) => x.dayKey === today)
    .reduce((acc, cur) => acc + Number(cur.tests || 0), 0);

  const pct = Math.min(100, Math.round((todayTests / Math.max(1, goal)) * 100));
  const bar = document.getElementById("testGoalProgressFill");
  const statusEl = document.getElementById("testGoalStatusText");
  const digestEl = document.getElementById("weeklyStudyDigestBox");

  if (bar) bar.style.width = `${pct}%`;
  if (statusEl) statusEl.textContent = `${todayTests} / ${goal} تست امروز (${pct}٪)`;

  const totalPages = (state.studyLogs || []).reduce((acc, cur) => acc + Number(cur.pages || 0), 0);
  const totalTestsAll = (state.studyLogs || []).reduce((acc, cur) => acc + Number(cur.tests || 0), 0);
  if (digestEl) {
    digestEl.textContent = `جمع کل ثبت‌شده: ${totalTestsAll} تست و ${totalPages} صفحه مطالعه ★`;
  }

  const tpList = document.getElementById("testPageList");
  if (tpList) {
    tpList.innerHTML = (state.studyLogs || [])
      .slice(0, 12)
      .map(
        (item) => `
        <div class="row-item">
          <div>
            <strong>${escapeHtml(item.subject || "مطالعه")}</strong>
            <p class="muted">${escapeHtml(String(item.tests || 0))} تست • ${escapeHtml(String(item.pages || 0))} صفحه</p>
          </div>
          <span class="time-stamp-pill">${escapeHtml(item.time || "")}</span>
        </div>
      `
      )
      .join("");
  }

  const mySchedEl = document.getElementById("myScheduleList");
  if (mySchedEl) {
    mySchedEl.innerHTML = (state.mySchedule || [])
      .map(
        (item) => `
        <label class="check-item ${item.done ? "done" : ""}">
          <input type="checkbox" ${item.done ? "checked" : ""} data-my-sched="${escapeHtml(item.id)}">
          <span>${item.time ? `${escapeHtml(item.time)} — ` : ""}${escapeHtml(item.title)}</span>
        </label>
      `
      )
      .join("");
    mySchedEl.querySelectorAll("[data-my-sched]").forEach((cb) => {
      cb.addEventListener("change", () => {
        const id = cb.getAttribute("data-my-sched");
        const row = state.mySchedule.find((x) => x.id === id);
        if (row) {
          row.done = cb.checked;
          saveAndSync("وضعیت برنامه روزانه را تغییر داد");
          renderStudyHub();
        }
      });
    });
  }

  const artinSchedEl = document.getElementById("artinScheduleList");
  if (artinSchedEl) {
    artinSchedEl.innerHTML = (state.artinSchedule || [])
      .map(
        (item) => `
        <label class="check-item ${item.done ? "done" : ""}">
          <input type="checkbox" ${item.done ? "checked" : ""} data-artin-sched="${escapeHtml(item.id)}">
          <span><span class="badge-red">${escapeHtml(item.type)}</span> ${item.time ? `${escapeHtml(item.time)} — ` : ""}${escapeHtml(item.title)}</span>
        </label>
      `
      )
      .join("");
    artinSchedEl.querySelectorAll("[data-artin-sched]").forEach((cb) => {
      cb.addEventListener("change", () => {
        const id = cb.getAttribute("data-artin-sched");
        const row = state.artinSchedule.find((x) => x.id === id);
        if (row) {
          row.done = cb.checked;
          saveAndSync("برنامه آرتین را آپدیت کرد");
          renderStudyHub();
        }
      });
    });
  }

  const classRemEl = document.getElementById("classRemindersList");
  if (classRemEl) {
    classRemEl.innerHTML = (state.classReminders || [])
      .map(
        (r) => `
        <div class="row-item">
          <span><strong>${escapeHtml(r.time)}</strong> — ${escapeHtml(r.text)}</span>
          <button type="button" class="delete-btn" data-del-crem="${escapeHtml(r.id)}">حذف</button>
        </div>
      `
      )
      .join("");
    classRemEl.querySelectorAll("[data-del-crem]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-del-crem");
        state.classReminders = state.classReminders.filter((x) => x.id !== id);
        saveAndSync("یادآور کلاس را حذف کرد");
        renderStudyHub();
      });
    });
  }
}

function setupStudyHub() {
  document.getElementById("saveTestGoalBtn")?.addEventListener("click", () => {
    const val = Number(document.getElementById("dailyTestGoalInput")?.value || 50);
    if (val > 0) {
      state.dailyTestGoal = val;
      saveAndSync(`هدف تست روزانه را روی ${val} گذاشت`);
      renderStudyHub();
      showToast("هدف تست ذخیره شد.");
    }
  });

  document.getElementById("addTestPageBtn")?.addEventListener("click", () => {
    const tests = Number(document.getElementById("testCountInput")?.value || 0);
    const pages = Number(document.getElementById("pagesCountInput")?.value || 0);
    const subject = document.getElementById("studySubjectInput")?.value.trim() || "مطالعه روزانه";
    if (!tests && !pages) return;
    state.studyLogs.unshift({
      id: "st-" + Date.now(),
      tests,
      pages,
      subject,
      dayKey: todayKey(),
      time: nowStamp()
    });
    if (document.getElementById("testCountInput")) document.getElementById("testCountInput").value = "";
    if (document.getElementById("pagesCountInput")) document.getElementById("pagesCountInput").value = "";
    if (document.getElementById("studySubjectInput")) document.getElementById("studySubjectInput").value = "";
    saveAndSync(`${tests} تست و ${pages} صفحه (${subject}) را ثبت کرد`);
    renderStudyHub();
    showToast("گزارش درس ثبت شد ★");
  });

  document.getElementById("addMyScheduleBtn")?.addEventListener("click", () => {
    const time = document.getElementById("myClassTimeInput")?.value || "";
    const title = document.getElementById("myClassTitleInput")?.value.trim();
    if (!title) return;
    state.mySchedule.unshift({ id: "ms-" + Date.now(), time, title, done: false });
    if (document.getElementById("myClassTitleInput")) document.getElementById("myClassTitleInput").value = "";
    saveAndSync(`برنامه «${title}» را اضافه کرد`);
    renderStudyHub();
  });

  document.getElementById("addArtinScheduleBtn")?.addEventListener("click", () => {
    const type = document.getElementById("artinSchedType")?.value || "کلاس";
    const time = document.getElementById("artinSchedTimeInput")?.value.trim() || "";
    const title = document.getElementById("artinSchedTitleInput")?.value.trim();
    if (!title) return;
    state.artinSchedule.unshift({ id: "as-" + Date.now(), type, time, title, done: false });
    if (document.getElementById("artinSchedTitleInput")) document.getElementById("artinSchedTitleInput").value = "";
    saveAndSync(`برنامه ${type} آرتین («${title}») را اضافه کرد`);
    renderStudyHub();
  });

  document.getElementById("addClassReminderBtn")?.addEventListener("click", () => {
    const time = document.getElementById("classReminderTime")?.value || "18:00";
    const text = document.getElementById("classReminderText")?.value.trim();
    if (!text) return;
    state.classReminders.unshift({ id: "cr-" + Date.now(), time, text });
    if (document.getElementById("classReminderText")) document.getElementById("classReminderText").value = "";
    saveAndSync(`یادآور ساعت ${time} را ثبت کرد`);
    renderStudyHub();
  });
}

function renderReminders() {
  const listEl = document.getElementById("remindersList");
  const permEl = document.getElementById("notifPermissionStatus");
  const masterBtn = document.getElementById("toggleRemindersMasterBtn");

  if (masterBtn) {
    masterBtn.textContent = state.remindersMasterEnabled ? "آلارم‌ها: روشن" : "آلارم‌ها: خاموش";
    masterBtn.classList.toggle("active-mode", Boolean(state.remindersMasterEnabled));
  }

  if (permEl) {
    if (!("Notification" in window)) {
      permEl.textContent = "مرورگر شما از نوتیفیکیشن سیستم پشتیبانی نمی‌کند؛ آلارم‌های داخل صفحه فعال‌اند.";
    } else if (Notification.permission === "granted") {
      permEl.textContent = "نوتیفیکیشن مرورگر/گوشی فعاله ★";
    } else {
      permEl.textContent = "برای دریافت نوتیفیکیشن روی دکمه «فعال‌سازی نوتیفیکیشن گوشی/مرورگر» بزن.";
    }
  }

  if (!listEl) return;
  const reminders = state.reminders || [];
  if (!reminders.length) {
    listEl.innerHTML = `<div class="panel"><p class="muted">هنوز یادآوری ثبت نشده.</p></div>`;
    return;
  }

  listEl.innerHTML = reminders
    .map(
      (r) => `
      <div class="row-item">
        <div>
          <strong>${escapeHtml(r.time)}</strong> • <span class="badge-red">${escapeHtml(r.target)}</span>
          <p style="margin-top:4px">${escapeHtml(r.text)}</p>
        </div>
        <div class="inline-form">
          <button type="button" class="small-btn ${r.enabled !== false ? "active-mode" : ""}" data-toggle-rem="${escapeHtml(r.id)}">${r.enabled !== false ? "فعال" : "غیرفعال"}</button>
          <button type="button" class="delete-btn" data-del-rem="${escapeHtml(r.id)}">حذف</button>
        </div>
      </div>
    `
    )
    .join("");

  listEl.querySelectorAll("[data-toggle-rem]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-toggle-rem");
      const target = (state.reminders || []).find((x) => x.id === id);
      if (target) {
        target.enabled = target.enabled === false ? true : false;
        saveAndSync(`وضعیت یادآور «${target.text}» را تغییر داد`);
        renderReminders();
      }
    });
  });

  listEl.querySelectorAll("[data-del-rem]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-del-rem");
      state.reminders = (state.reminders || []).filter((x) => x.id !== id);
      saveAndSync("یک یادآور را حذف کرد");
      renderReminders();
    });
  });
}

function setupReminders() {
  document.getElementById("enableBrowserNotifBtn")?.addEventListener("click", async () => {
    if (!("Notification" in window)) {
      showToast("مرورگر شما از نوتیفیکیشن پشتیبانی نمی‌کند.");
      return;
    }
    const perm = await Notification.requestPermission();
    renderReminders();
    showToast(perm === "granted" ? "نوتیفیکیشن فعال شد ★" : "اجازه نوتیفیکیشن داده نشد.");
  });

  document.getElementById("testNotifBtn")?.addEventListener("click", () => {
    playAlarmTone();
    showToast("تست آلارم و نوتیفیکیشن ★");
    if ("Notification" in window && Notification.permission === "granted") {
      try {
        new Notification("یادآور نیایش و آرتین ★", { body: "این یک تست آلارم است." });
      } catch {
        // نادیده گرفته می‌شود
      }
    }
  });

  document.getElementById("toggleRemindersMasterBtn")?.addEventListener("click", () => {
    state.remindersMasterEnabled = !state.remindersMasterEnabled;
    saveAndSync(state.remindersMasterEnabled ? "همه آلارم‌ها را روشن کرد" : "همه آلارم‌ها را خاموش کرد");
    renderReminders();
  });

  document.getElementById("addReminderBtn")?.addEventListener("click", () => {
    const time = document.getElementById("reminderTimeInput")?.value || "20:00";
    const target = document.getElementById("reminderTargetInput")?.value || "هر دو نفر";
    const text = document.getElementById("reminderTextInput")?.value.trim();
    if (!text) return;
    state.reminders.unshift({
      id: "rem-" + Date.now(),
      time,
      target,
      text,
      enabled: true
    });
    if (document.getElementById("reminderTextInput")) document.getElementById("reminderTextInput").value = "";
    saveAndSync(`یادآور «${text}» را برای ساعت ${time} ثبت کرد`);
    renderReminders();
    showToast("یادآور اضافه شد ★");
  });
}

/* ---------- تقویم پریود، سلامتی و خواب/آب/مود ---------- */
function renderPeriod() {
  const resEl = document.getElementById("periodResult");
  const histEl = document.getElementById("periodHistory");
  const cycles = state.periods || [];

  if (resEl) {
    if (!cycles.length) {
      resEl.textContent = "هنوز دوره‌ای ثبت نشده.";
    } else {
      const latest = cycles[0];
      const cycleLen = Number(latest.cycleLength || 28);
      const pms = Number(latest.pmsDays || 5);
      const startObj = new Date(`${latest.start}T00:00:00`);
      const nextObj = new Date(startObj.getTime() + cycleLen * 86400000);
      const pmsStartObj = new Date(nextObj.getTime() - pms * 86400000);
      resEl.innerHTML = `
        <div><strong>آخرین شروع:</strong> ${escapeHtml(latest.start)} ${latest.end ? `• <strong>پایان:</strong> ${escapeHtml(latest.end)}` : ""}</div>
        <div style="margin-top:4px"><strong>تخمین دوره بعدی:</strong> ${nextObj.toISOString().slice(0, 10)} • <strong>بازه PMS:</strong> از ${pmsStartObj.toISOString().slice(0, 10)}</div>
      `;
    }
  }

  if (histEl) {
    histEl.innerHTML = cycles
      .map(
        (c) => `
        <div class="row-item">
          <div>
            <strong>شروع: ${escapeHtml(c.start)}</strong>
            <span class="muted">${c.end ? ` — پایان: ${escapeHtml(c.end)}` : ""} (${escapeHtml(String(c.cycleLength || 28))} روزه)</span>
          </div>
          <button type="button" class="delete-btn" data-del-period="${escapeHtml(c.id)}">حذف</button>
        </div>
      `
      )
      .join("");

    histEl.querySelectorAll("[data-del-period]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-del-period");
        state.periods = (state.periods || []).filter((x) => x.id !== id);
        saveAndSync("یک دوره پریود را حذف کرد");
        renderPeriod();
      });
    });
  }
}

function setupPeriod() {
  document.getElementById("savePeriod")?.addEventListener("click", () => {
    const cycleLength = Number(document.getElementById("cycleLength")?.value || 28);
    const pmsDays = Number(document.getElementById("pmsDays")?.value || 5);
    const start = document.getElementById("periodStart")?.value;
    const end = document.getElementById("periodEnd")?.value || "";
    if (!start) {
      showToast("تاریخ شروع را انتخاب کن.");
      return;
    }
    state.periods.unshift({
      id: "per-" + Date.now(),
      cycleLength,
      pmsDays,
      start,
      end,
      time: nowStamp()
    });
    saveAndSync("دوره پریود را ثبت کرد");
    renderPeriod();
    showToast("دوره ثبت شد.");
  });
}

function renderHealth() {
  const today = todayKey();
  const h = state.healthLogs || {};

  const topMap = [
    { key: "study", listId: "studyLogList", badgeId: "studyTodayBadge" },
    { key: "game", listId: "gameLogList", badgeId: "gameTodayBadge" },
    { key: "sport", listId: "sportLogList", badgeId: "sportTodayBadge" }
  ];

  topMap.forEach(({ key, listId, badgeId }) => {
    const items = h[key] || [];
    const todayCount = items.filter((x) => x.dayKey === today).length;
    const badge = document.getElementById(badgeId);
    if (badge) badge.textContent = `امروز: ${todayCount} ثبت`;

    const listEl = document.getElementById(listId);
    if (listEl) {
      listEl.innerHTML = items
        .slice(0, 6)
        .map(
          (item) => `
          <div class="row-item">
            <div>
              <strong>${escapeHtml(item.amount)}</strong>
              ${item.note ? `<p class="muted">${escapeHtml(item.note)}</p>` : ""}
            </div>
            <span class="time-stamp-pill">${escapeHtml(item.time)}</span>
          </div>
        `
        )
        .join("");
    }
  });

  const subMap = [
    { key: "fiber", listId: "fiberList", renderText: (x) => `${x.person}: ${x.grams} گرم ${x.notes ? `— ${x.notes}` : ""}` },
    { key: "vitamin", listId: "vitaminList", renderText: (x) => `${x.person}: ${x.name}` },
    { key: "shower", listId: "showerList", renderText: (x) => `${x.person} — ${x.timeSlot || "ثبت‌شده"}` },
    { key: "cry", listId: "cryList", renderText: (x) => `${x.person} (${x.mood}) ${x.reason ? `— ${x.reason}` : ""}` }
  ];

  subMap.forEach(({ key, listId, renderText }) => {
    const listEl = document.getElementById(listId);
    if (!listEl) return;
    listEl.innerHTML = (h[key] || [])
      .slice(0, 6)
      .map(
        (item) => `
        <div class="row-item">
          <span>${escapeHtml(renderText(item))}</span>
          <span class="time-stamp-pill">${escapeHtml(item.time)}</span>
        </div>
      `
      )
      .join("");
  });
}

function setupHealth() {
  document.getElementById("saveStudyBtn")?.addEventListener("click", () => {
    const amount = document.getElementById("studyAmountInput")?.value.trim();
    const note = document.getElementById("studyNoteInput")?.value.trim() || "";
    if (!amount) return;
    state.healthLogs.study.unshift({ id: "hst-" + Date.now(), amount, note, dayKey: todayKey(), time: nowStamp() });
    if (document.getElementById("studyAmountInput")) document.getElementById("studyAmountInput").value = "";
    if (document.getElementById("studyNoteInput")) document.getElementById("studyNoteInput").value = "";
    saveAndSync(`گزارش درس «${amount}» را ثبت کرد`);
    renderHealth();
  });

  document.getElementById("saveGameBtn")?.addEventListener("click", () => {
    const amount = document.getElementById("gameAmountInput")?.value.trim();
    const note = document.getElementById("gameNoteInput")?.value.trim() || "";
    if (!amount) return;
    state.healthLogs.game.unshift({ id: "hgm-" + Date.now(), amount, note, dayKey: todayKey(), time: nowStamp() });
    if (document.getElementById("gameAmountInput")) document.getElementById("gameAmountInput").value = "";
    if (document.getElementById("gameNoteInput")) document.getElementById("gameNoteInput").value = "";
    saveAndSync(`گزارش گیم «${amount}» را ثبت کرد`);
    renderHealth();
  });

  document.getElementById("saveSportBtn")?.addEventListener("click", () => {
    const amount = document.getElementById("sportAmountInput")?.value.trim();
    const note = document.getElementById("sportNoteInput")?.value.trim() || "";
    if (!amount) return;
    state.healthLogs.sport.unshift({ id: "hsp-" + Date.now(), amount, note, dayKey: todayKey(), time: nowStamp() });
    if (document.getElementById("sportAmountInput")) document.getElementById("sportAmountInput").value = "";
    if (document.getElementById("sportNoteInput")) document.getElementById("sportNoteInput").value = "";
    saveAndSync(`گزارش ورزش «${amount}» را ثبت کرد`);
    renderHealth();
  });

  document.getElementById("saveFiberBtn")?.addEventListener("click", () => {
    const person = document.getElementById("fiberPerson")?.value || "نیایش";
    const grams = document.getElementById("fiberGrams")?.value.trim();
    const notes = document.getElementById("fiberNotes")?.value.trim() || "";
    if (!grams) return;
    state.healthLogs.fiber.unshift({ id: "hfb-" + Date.now(), person, grams, notes, time: nowStamp() });
    if (document.getElementById("fiberGrams")) document.getElementById("fiberGrams").value = "";
    if (document.getElementById("fiberNotes")) document.getElementById("fiberNotes").value = "";
    saveAndSync(`فیبر ${person} (${grams} گرم) را ثبت کرد`);
    renderHealth();
  });

  document.getElementById("saveVitamin")?.addEventListener("click", () => {
    const person = document.getElementById("vitaminPerson")?.value || "نیایش";
    const name = document.getElementById("vitaminName")?.value.trim();
    if (!name) return;
    state.healthLogs.vitamin.unshift({ id: "hvt-" + Date.now(), person, name, time: nowStamp() });
    if (document.getElementById("vitaminName")) document.getElementById("vitaminName").value = "";
    saveAndSync(`مورد مغذی ${person} را ثبت کرد`);
    renderHealth();
  });

  document.getElementById("saveShower")?.addEventListener("click", () => {
    const person = document.getElementById("showerPerson")?.value || "نیایش";
    const timeSlot = document.getElementById("showerTime")?.value.trim() || "امروز";
    state.healthLogs.shower.unshift({ id: "hsh-" + Date.now(), person, timeSlot, time: nowStamp() });
    if (document.getElementById("showerTime")) document.getElementById("showerTime").value = "";
    saveAndSync(`دوش گرفتن ${person} را ثبت کرد`);
    renderHealth();
  });

  document.getElementById("saveCry")?.addEventListener("click", () => {
    const person = document.getElementById("cryPerson")?.value || "نیایش";
    const mood = document.getElementById("cryMood")?.value || "احساساتی";
    const reason = document.getElementById("cryReason")?.value.trim() || "";
    state.healthLogs.cry.unshift({ id: "hcr-" + Date.now(), person, mood, reason, time: nowStamp() });
    if (document.getElementById("cryReason")) document.getElementById("cryReason").value = "";
    saveAndSync(`حال احساسی ${person} (${mood}) را ثبت کرد`);
    renderHealth();
  });
}

function renderPrivateState() {
  const p = state.privateState || {};
  const bedEl = document.getElementById("bedtimeClock");
  const hrsEl = document.getElementById("sleepHours");
  const sleepSum = document.getElementById("sleepScheduleSummary");
  const waterCountEl = document.getElementById("waterCount");
  const waterBars = document.getElementById("waterVisualBars");
  const waterLast = document.getElementById("waterLastTime");
  const moodSel = document.getElementById("moodSelect");
  const moodStamp = document.getElementById("moodTimeStamp");
  const dailyNoteEl = document.getElementById("dailyNote");
  const noteStamp = document.getElementById("dailyNoteTimeStamp");

  if (bedEl && document.activeElement !== bedEl) bedEl.value = p.bedtimeClock || "23:30";
  if (hrsEl && document.activeElement !== hrsEl) hrsEl.value = p.sleepHours || "";
  if (sleepSum) {
    sleepSum.textContent = p.sleepHours
      ? `آخرین خواب ثبت‌شده: ${p.sleepHours} ساعت (ساعت خواب ${p.bedtimeClock || "—"})`
      : "هنوز ساعت خواب امروز ثبت نشده.";
  }

  const cups = Math.max(0, Math.min(8, Number(p.waterCount || 0)));
  if (waterCountEl) waterCountEl.textContent = `${cups} / ۸`;
  if (waterBars) {
    waterBars.innerHTML = Array.from({ length: 8 }, (_, idx) => {
      const filled = idx < cups;
      return `<button type="button" class="water-cup-btn ${filled ? "filled" : ""}" data-water-cup="${idx + 1}">${idx + 1}</button>`;
    }).join("");
    waterBars.querySelectorAll("[data-water-cup]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const val = Number(btn.getAttribute("data-water-cup") || 0);
        state.privateState.waterCount = state.privateState.waterCount === val ? val - 1 : val;
        state.privateState.lastWaterTime = nowStamp();
        saveAndSync(`تعداد لیوان آب را روی ${state.privateState.waterCount} گذاشت`);
        renderPrivateState();
      });
    });
  }
  if (waterLast) {
    waterLast.textContent = p.lastWaterTime ? `آخرین ثبت آب: ${p.lastWaterTime}` : "";
  }

  if (moodSel && document.activeElement !== moodSel) moodSel.value = p.mood || "";
  if (moodStamp) moodStamp.textContent = p.moodTime ? `ثبت‌شده در: ${p.moodTime}` : "";

  if (dailyNoteEl && document.activeElement !== dailyNoteEl) dailyNoteEl.value = p.dailyNote || "";
  if (noteStamp) noteStamp.textContent = p.dailyNoteTime ? `آخرین ذخیره: ${p.dailyNoteTime}` : "";
}

function setupPrivateState() {
  document.getElementById("saveSleepBtn")?.addEventListener("click", () => {
    const bedtimeClock = document.getElementById("bedtimeClock")?.value || "";
    const sleepHours = document.getElementById("sleepHours")?.value.trim() || "";
    state.privateState.bedtimeClock = bedtimeClock;
    state.privateState.sleepHours = sleepHours;
    saveAndSync(`خواب (${sleepHours || "—"} ساعت) را ثبت کرد`);
    renderPrivateState();
    showToast("خواب ثبت شد.");
  });

  document.getElementById("waterMinus")?.addEventListener("click", () => {
    state.privateState.waterCount = Math.max(0, Number(state.privateState.waterCount || 0) - 1);
    state.privateState.lastWaterTime = nowStamp();
    saveAndSync(`لیوان آب را به ${state.privateState.waterCount} رساند`);
    renderPrivateState();
  });

  document.getElementById("waterPlus")?.addEventListener("click", () => {
    state.privateState.waterCount = Math.min(8, Number(state.privateState.waterCount || 0) + 1);
    state.privateState.lastWaterTime = nowStamp();
    saveAndSync(`یک لیوان آب خورد (${state.privateState.waterCount}/۸)`);
    renderPrivateState();
  });

  document.getElementById("saveMoodBtn")?.addEventListener("click", () => {
    const mood = document.getElementById("moodSelect")?.value || "";
    if (!mood) return;
    state.privateState.mood = mood;
    state.privateState.moodTime = nowStamp();
    saveAndSync(`مود امروز را «${mood}» ثبت کرد`);
    renderPrivateState();
    showToast("مود ثبت شد ★");
  });

  document.getElementById("saveDailyBtn")?.addEventListener("click", () => {
    const note = document.getElementById("dailyNote")?.value.trim() || "";
    state.privateState.dailyNote = note;
    state.privateState.dailyNoteTime = nowStamp();
    saveAndSync("یادداشت کوتاه امروز را ذخیره کرد");
    renderPrivateState();
    showToast("یادداشت ذخیره شد.");
  });
}

/* ---------- بردهای کوچیک، قول‌ها، کادوها، رویاها و شمارش معکوس ---------- */
function renderAchievements() {
  const grid = document.getElementById("achievementGrid");
  if (!grid) return;
  const list = (state.achievements || []).filter((a) =>
    achievementFilter === "all" ? true : a.person === achievementFilter
  );
  if (!list.length) {
    grid.innerHTML = `<div class="panel"><p class="muted">هنوز بردی ثبت نشده.</p></div>`;
    return;
  }
  grid.innerHTML = list
    .map(
      (a) => `
      <div class="trophy-card">
        <div class="panel-head">
          <span class="badge-red">${escapeHtml(a.person)}</span>
          <span class="time-stamp-pill">${escapeHtml(a.date || "")}</span>
        </div>
        <h3 style="margin-top:8px;font-size:1rem">${escapeHtml(a.title)}</h3>
        <p class="muted" style="margin-top:6px">${escapeHtml(a.desc || "")}</p>
        <div style="margin-top:10px;display:flex;justify-content:flex-end">
          <button type="button" class="delete-btn" data-del-ach="${escapeHtml(a.id)}">حذف</button>
        </div>
      </div>
    `
    )
    .join("");

  grid.querySelectorAll("[data-del-ach]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-del-ach");
      state.achievements = (state.achievements || []).filter((x) => x.id !== id);
      saveAndSync("یک برد را حذف کرد");
      renderAchievements();
    });
  });
}

function setupAchievements() {
  document.querySelectorAll("[data-achievement-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-achievement-filter]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      achievementFilter = btn.getAttribute("data-achievement-filter") || "all";
      renderAchievements();
    });
  });

  document.getElementById("saveAchievement")?.addEventListener("click", () => {
    const person = document.getElementById("achievementPerson")?.value || "نیایش";
    const date = document.getElementById("achievementDate")?.value || todayKey();
    const title = document.getElementById("achievementTitle")?.value.trim();
    const desc = document.getElementById("achievementDescription")?.value.trim() || "";
    if (!title) return;
    state.achievements.unshift({ id: "ach-" + Date.now(), person, date, title, desc });
    if (document.getElementById("achievementTitle")) document.getElementById("achievementTitle").value = "";
    if (document.getElementById("achievementDescription")) document.getElementById("achievementDescription").value = "";
    saveAndSync(`موفقیت «${title}» را ثبت کرد`);
    renderAchievements();
    showToast("موفقیت ثبت شد ★");
  });
}

function renderPromises() {
  const grid = document.getElementById("promiseGrid");
  if (!grid) return;
  if (!state.promises?.length) {
    grid.innerHTML = `<div class="panel"><p class="muted">هنوز قولی ثبت نشده.</p></div>`;
    return;
  }
  grid.innerHTML = state.promises
    .map(
      (p) => `
      <div class="vow-card">
        <div class="panel-head">
          <span class="badge-red">${escapeHtml(p.who)}</span>
          <span class="time-stamp-pill">${escapeHtml(p.date || "")}</span>
        </div>
        <h3 style="margin-top:8px;font-size:1rem">${escapeHtml(p.title)}</h3>
        <p style="margin-top:6px;font-size:0.88rem">${escapeHtml(p.body)}</p>
        <div style="margin-top:10px;display:flex;justify-content:flex-end">
          <button type="button" class="delete-btn" data-del-pr="${escapeHtml(p.id)}">حذف</button>
        </div>
      </div>
    `
    )
    .join("");

  grid.querySelectorAll("[data-del-pr]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-del-pr");
      state.promises = (state.promises || []).filter((x) => x.id !== id);
      saveAndSync("یک قول را حذف کرد");
      renderPromises();
    });
  });
}

function setupPromises() {
  document.getElementById("savePromiseBtn")?.addEventListener("click", () => {
    const who = document.getElementById("promiseWho")?.value || "قول دونفره";
    const date = document.getElementById("promiseDate")?.value || todayKey();
    const title = document.getElementById("promiseTitle")?.value.trim();
    const body = document.getElementById("promiseBody")?.value.trim();
    if (!title || !body) return;
    state.promises.unshift({ id: "pr-" + Date.now(), who, date, title, body });
    if (document.getElementById("promiseTitle")) document.getElementById("promiseTitle").value = "";
    if (document.getElementById("promiseBody")) document.getElementById("promiseBody").value = "";
    saveAndSync(`قول «${title}» را ثبت کرد`);
    renderPromises();
    showToast("قول ثبت شد ★");
  });
}

function renderGifts() {
  const grid = document.getElementById("giftsGrid");
  if (!grid) return;
  if (!state.gifts?.length) {
    grid.innerHTML = `<div class="panel"><p class="muted">هنوز ایده کادویی ثبت نشده.</p></div>`;
    return;
  }
  grid.innerHTML = state.gifts
    .map(
      (g) => `
      <div class="vault-card">
        <span class="badge-red">${escapeHtml(g.forWho)}</span>
        <h3 style="margin-top:8px;font-size:1rem">${escapeHtml(g.title)}</h3>
        <p class="muted" style="margin-top:6px">${escapeHtml(g.note || "")}</p>
        <div style="margin-top:10px;display:flex;justify-content:flex-end">
          <button type="button" class="delete-btn" data-del-gift="${escapeHtml(g.id)}">حذف</button>
        </div>
      </div>
    `
    )
    .join("");

  grid.querySelectorAll("[data-del-gift]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-del-gift");
      state.gifts = (state.gifts || []).filter((x) => x.id !== id);
      saveAndSync("یک ایده کادو را حذف کرد");
      renderGifts();
    });
  });
}

function setupGifts() {
  document.getElementById("saveGiftBtn")?.addEventListener("click", () => {
    const forWho = document.getElementById("giftForSelect")?.value || "برای آرتین";
    const title = document.getElementById("giftTitleInput")?.value.trim();
    const note = document.getElementById("giftNoteInput")?.value.trim() || "";
    if (!title) return;
    state.gifts.unshift({ id: "gift-" + Date.now(), forWho, title, note });
    if (document.getElementById("giftTitleInput")) document.getElementById("giftTitleInput").value = "";
    if (document.getElementById("giftNoteInput")) document.getElementById("giftNoteInput").value = "";
    saveAndSync(`ایده هدیه «${title}» را ثبت کرد`);
    renderGifts();
  });
}

function renderDreams() {
  const grid = document.getElementById("dreamsGrid");
  if (!grid) return;
  if (!state.dreams?.length) {
    grid.innerHTML = `<div class="panel"><p class="muted">هنوز رویای مشترکی ثبت نشده.</p></div>`;
    return;
  }
  grid.innerHTML = state.dreams
    .map(
      (d) => `
      <div class="vault-card">
        <span class="badge-red">رویای مشترک ★</span>
        <h3 style="margin-top:8px;font-size:1rem">${escapeHtml(d.title)}</h3>
        <p class="muted" style="margin-top:6px">${escapeHtml(d.desc || "")}</p>
        <div style="margin-top:10px;display:flex;justify-content:flex-end">
          <button type="button" class="delete-btn" data-del-dream="${escapeHtml(d.id)}">حذف</button>
        </div>
      </div>
    `
    )
    .join("");

  grid.querySelectorAll("[data-del-dream]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-del-dream");
      state.dreams = (state.dreams || []).filter((x) => x.id !== id);
      saveAndSync("یک رویا را حذف کرد");
      renderDreams();
    });
  });
}

function setupDreams() {
  document.getElementById("saveDreamBtn")?.addEventListener("click", () => {
    const title = document.getElementById("dreamTitleInput")?.value.trim();
    const desc = document.getElementById("dreamDescInput")?.value.trim() || "";
    if (!title) return;
    state.dreams.unshift({ id: "dr-" + Date.now(), title, desc });
    if (document.getElementById("dreamTitleInput")) document.getElementById("dreamTitleInput").value = "";
    if (document.getElementById("dreamDescInput")) document.getElementById("dreamDescInput").value = "";
    saveAndSync(`رویای مشترک «${title}» را ثبت کرد`);
    renderDreams();
  });
}

function renderCountdowns() {
  const grid = document.getElementById("countdownsGrid");
  if (!grid) return;
  const now = new Date();
  if (!state.countdowns?.length) {
    grid.innerHTML = `<div class="panel"><p class="muted">هنوز شمارش معکوسی ثبت نشده.</p></div>`;
    return;
  }
  grid.innerHTML = state.countdowns
    .map((c) => {
      const target = new Date(`${c.date}T00:00:00`);
      const daysLeft = Math.ceil((target - now) / 86400000);
      const statusText = daysLeft > 0 ? `${daysLeft} روز مانده` : daysLeft === 0 ? "امروزه! ★" : `${Math.abs(daysLeft)} روز گذشته`;
      return `
        <div class="vault-card">
          <span class="badge-red">${escapeHtml(c.date)}</span>
          <h3 style="margin-top:8px;font-size:1rem">${escapeHtml(c.title)}</h3>
          <p style="margin-top:6px;font-weight:700;color:var(--pink-soft)">${escapeHtml(statusText)}</p>
          <div style="margin-top:10px;display:flex;justify-content:flex-end">
            <button type="button" class="delete-btn" data-del-cd="${escapeHtml(c.id)}">حذف</button>
          </div>
        </div>
      `;
    })
    .join("");

  grid.querySelectorAll("[data-del-cd]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-del-cd");
      state.countdowns = (state.countdowns || []).filter((x) => x.id !== id);
      saveAndSync("یک شمارش معکوس را حذف کرد");
      renderCountdowns();
    });
  });
}

function setupCountdowns() {
  document.getElementById("saveCountdownBtn")?.addEventListener("click", () => {
    const title = document.getElementById("countdownTitleInput")?.value.trim();
    const date = document.getElementById("countdownDateInput")?.value;
    if (!title || !date) return;
    state.countdowns.unshift({ id: "cd-" + Date.now(), title, date });
    if (document.getElementById("countdownTitleInput")) document.getElementById("countdownTitleInput").value = "";
    saveAndSync(`شمارش معکوس «${title}» را ثبت کرد`);
    renderCountdowns();
  });
}

/* ---------- گزارش کارها، برنامه‌ها و سالگرد، غذاها، آرزوها، عروسی ---------- */
function renderActivityLog() {
  const listEl = document.getElementById("activityLogList");
  if (!listEl) return;
  const logs = state.activityLog || [];
  if (!logs.length) {
    listEl.innerHTML = `<p class="muted">هنوز فعالیتی ثبت نشده.</p>`;
    return;
  }
  listEl.innerHTML = logs
    .slice(0, 40)
    .map(
      (item) => `
      <div class="row-item">
        <span><strong>${escapeHtml(item.who)}</strong> ${escapeHtml(item.text)}</span>
        <span class="time-stamp-pill">${escapeHtml(item.time)}</span>
      </div>
    `
    )
    .join("");
}

function setupActivityLog() {
  document.getElementById("clearActivityBtn")?.addEventListener("click", () => {
    state.activityLog = [];
    saveLocalState();
    scheduleCloudPush();
    renderActivityLog();
    showToast("گزارش فعالیت‌ها پاک شد.");
  });
}

function renderPlansAndAnniversary() {
  const annListEl = document.getElementById("anniversaryList");
  const annProg = document.getElementById("anniversaryProgress");
  const annPct = document.getElementById("anniversaryPercent");
  const annItems = state.anniversaryChecklist || [];

  const doneCount = annItems.filter((x) => x.done).length;
  const pct = annItems.length ? Math.round((doneCount / annItems.length) * 100) : 0;
  if (annProg) annProg.style.width = `${pct}%`;
  if (annPct) annPct.textContent = `${pct}٪ انجام‌شده`;

  if (annListEl) {
    annListEl.innerHTML = annItems
      .map(
        (item) => `
        <label class="check-item ${item.done ? "done" : ""}">
          <input type="checkbox" ${item.done ? "checked" : ""} data-ann-id="${escapeHtml(item.id)}">
          <span>${escapeHtml(item.text)}</span>
        </label>
      `
      )
      .join("");
    annListEl.querySelectorAll("[data-ann-id]").forEach((cb) => {
      cb.addEventListener("change", () => {
        const id = cb.getAttribute("data-ann-id");
        const target = annItems.find((x) => x.id === id);
        if (target) {
          target.done = cb.checked;
          saveAndSync("چک‌لیست سالگرد را آپدیت کرد");
          renderPlansAndAnniversary();
        }
      });
    });
  }

  const planListEl = document.getElementById("planList");
  if (planListEl) {
    const filtered = (state.sharedPlans || []).filter((p) =>
      planOwnerFilter === "all" ? true : p.owner === planOwnerFilter
    );
    planListEl.innerHTML = filtered.length
      ? filtered
          .map(
            (p) => `
            <label class="check-item ${p.done ? "done" : ""}">
              <input type="checkbox" ${p.done ? "checked" : ""} data-plan-id="${escapeHtml(p.id)}">
              <span><span class="badge-red">${escapeHtml(p.owner)}</span> ${escapeHtml(p.text)}</span>
            </label>
          `
          )
          .join("")
      : `<p class="muted">برنامه‌ای تو این فیلتر نیست.</p>`;

    planListEl.querySelectorAll("[data-plan-id]").forEach((cb) => {
      cb.addEventListener("change", () => {
        const id = cb.getAttribute("data-plan-id");
        const target = (state.sharedPlans || []).find((x) => x.id === id);
        if (target) {
          target.done = cb.checked;
          saveAndSync("وضعیت برنامه مشترک را تغییر داد");
          renderPlansAndAnniversary();
        }
      });
    });
  }
}

function setupPlansAndAnniversary() {
  document.getElementById("addAnniversaryBtn")?.addEventListener("click", () => {
    const inp = document.getElementById("anniversaryInput");
    const text = inp?.value.trim();
    if (!text) return;
    state.anniversaryChecklist.push({ id: "ann-" + Date.now(), text, done: false });
    if (inp) inp.value = "";
    saveAndSync(`مورد «${text}» را به کارهای سالگرد اضافه کرد`);
    renderPlansAndAnniversary();
  });

  document.querySelectorAll("[data-plan-owner]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-plan-owner]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      planOwnerFilter = btn.getAttribute("data-plan-owner") || "all";
      renderPlansAndAnniversary();
    });
  });

  document.getElementById("addPlanBtn")?.addEventListener("click", () => {
    const owner = document.getElementById("planOwnerSelect")?.value || "هر دو نفر";
    const inp = document.getElementById("planInput");
    const text = inp?.value.trim();
    if (!text) return;
    state.sharedPlans.unshift({ id: "pl-" + Date.now(), owner, text, done: false });
    if (inp) inp.value = "";
    saveAndSync(`برنامه «${text}» (${owner}) را اضافه کرد`);
    renderPlansAndAnniversary();
  });
}

function renderFoods() {
  const grid = document.getElementById("foodGrid");
  if (!grid) return;
  if (!state.foods?.length) {
    grid.innerHTML = `<div class="panel"><p class="muted">هنوز غذایی ثبت نشده.</p></div>`;
    return;
  }
  grid.innerHTML = state.foods
    .map(
      (f) => `
      <div class="vault-card">
        <span class="badge-red">غذا و هوس ★</span>
        <h3 style="margin-top:8px;font-size:1rem">${escapeHtml(f.name)}</h3>
        <p class="muted" style="margin-top:6px;white-space:pre-line">${escapeHtml(f.recipe || "")}</p>
        <div style="margin-top:10px;display:flex;justify-content:flex-end">
          <button type="button" class="delete-btn" data-del-food="${escapeHtml(f.id)}">حذف</button>
        </div>
      </div>
    `
    )
    .join("");

  grid.querySelectorAll("[data-del-food]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-del-food");
      state.foods = (state.foods || []).filter((x) => x.id !== id);
      saveAndSync("یک غذا را حذف کرد");
      renderFoods();
    });
  });
}

function setupFoods() {
  document.getElementById("addFoodBtn")?.addEventListener("click", () => {
    openModal(`
      <h3>غذا یا هوس جدید</h3>
      <div style="margin-top:12px;display:flex;flex-direction:column;gap:9px">
        <input id="modalFoodName" placeholder="اسم غذا یا خوراکی...">
        <textarea id="modalFoodRecipe" rows="4" placeholder="دستور پخت یا توضیح..."></textarea>
        <button type="button" class="primary-btn" id="modalSaveFoodBtn">ذخیره غذا</button>
      </div>
    `);

    document.getElementById("modalSaveFoodBtn")?.addEventListener("click", () => {
      const name = document.getElementById("modalFoodName")?.value.trim();
      const recipe = document.getElementById("modalFoodRecipe")?.value.trim() || "";
      if (!name) return;
      state.foods.unshift({ id: "fd-" + Date.now(), name, recipe });
      saveAndSync(`غذای «${name}» را اضافه کرد`);
      renderFoods();
      closeModal();
    });
  });
}

function renderWishes() {
  const grid = document.getElementById("wishGrid");
  const totalEl = document.getElementById("wishTotal");
  const wishes = state.wishes || [];
  if (totalEl) totalEl.textContent = `${wishes.length} آرزو تو شیشه`;
  if (!grid) return;

  if (!wishes.length) {
    grid.innerHTML = `<div class="panel"><p class="muted">شیشه آرزوها هنوز خالیه؛ یه آرزو بینداز توش ★</p></div>`;
    return;
  }

  grid.innerHTML = wishes
    .map(
      (w) => `
      <div class="wish-pill-card">
        <p>${escapeHtml(w.text)}</p>
        <div class="panel-head" style="margin-top:10px">
          <span class="time-stamp-pill">${escapeHtml(w.time)}</span>
          <button type="button" class="delete-btn" data-del-wish="${escapeHtml(w.id)}">حذف</button>
        </div>
      </div>
    `
    )
    .join("");

  grid.querySelectorAll("[data-del-wish]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-del-wish");
      state.wishes = (state.wishes || []).filter((x) => x.id !== id);
      saveAndSync("یک آرزو را حذف کرد");
      renderWishes();
    });
  });
}

function setupWishes() {
  document.getElementById("addWishBtn")?.addEventListener("click", () => {
    const inp = document.getElementById("wishInput");
    const text = inp?.value.trim();
    if (!text) return;
    state.wishes.unshift({ id: "wish-" + Date.now(), text, time: nowStamp() });
    if (inp) inp.value = "";
    saveAndSync(`آرزوی «${text}» را تو شیشه انداخت`);
    renderWishes();
    showToast("آرزوت رفت تو شیشه ★");
  });
}

function renderWedding() {
  const w = state.wedding || {};
  const dEl = document.getElementById("weddingDate");
  const vEl = document.getElementById("weddingVenue");
  const cEl = document.getElementById("weddingColors");
  const mEl = document.getElementById("weddingMessage");
  const detEl = document.getElementById("weddingDetails");
  const stEl = document.getElementById("weddingUpdatedStamp");

  if (dEl && document.activeElement !== dEl) dEl.value = w.date || "";
  if (vEl && document.activeElement !== vEl) vEl.value = w.venue || "";
  if (cEl && document.activeElement !== cEl) cEl.value = w.colors || "";
  if (mEl && document.activeElement !== mEl) mEl.value = w.message || "";
  if (detEl && document.activeElement !== detEl) detEl.value = w.details || "";
  if (stEl) stEl.textContent = w.updatedAt ? `آخرین ذخیره: ${w.updatedAt}` : "";
}

function setupWedding() {
  document.getElementById("saveWeddingBtn")?.addEventListener("click", () => {
    state.wedding = {
      date: document.getElementById("weddingDate")?.value || "",
      venue: document.getElementById("weddingVenue")?.value.trim() || "",
      colors: document.getElementById("weddingColors")?.value.trim() || "",
      message: document.getElementById("weddingMessage")?.value.trim() || "",
      details: document.getElementById("weddingDetails")?.value.trim() || "",
      updatedAt: nowStamp()
    };
    saveAndSync("یادداشت‌های مراسم را ذخیره کرد");
    renderWedding();
    showToast("ذخیره شد ★");
  });
}

/* ---------- پالت‌های رنگی آرتین، شاین، بکاپ، جستجو و حریم خصوصی ---------- */
function applyThemeAndSparkles() {
  const chosenTheme = state.theme || "default";
  document.body.classList.remove(...THEME_CLASSES);
  if (chosenTheme !== "default" && THEME_CLASSES.includes(chosenTheme)) {
    document.body.classList.add(chosenTheme);
  }

  document.querySelectorAll(".theme-palette-select").forEach((sel) => {
    if (document.activeElement !== sel) {
      sel.value = chosenTheme;
    }
  });

  const intensity = Math.max(0, Math.min(100, Number(state.sparkleIntensity ?? 100)));
  document.documentElement.style.setProperty("--sparkle-opacity", String(intensity / 100));

  const rangeEl = document.getElementById("sparkleIntensityRange");
  const labelEl = document.getElementById("sparkleIntensityLabel");
  if (rangeEl && document.activeElement !== rangeEl) rangeEl.value = String(intensity);
  if (labelEl) labelEl.textContent = `${intensity}٪ شاین`;
}

function renderAbout() {
  applyThemeAndSparkles();
  const aboutEl = document.getElementById("aboutText");
  const stampEl = document.getElementById("aboutTimeStamp");
  if (aboutEl && document.activeElement !== aboutEl) aboutEl.value = state.about?.text || "";
  if (stampEl) stampEl.textContent = state.about?.updatedAt ? `آخرین ذخیره: ${state.about.updatedAt}` : "";
}

function setupAboutAndBackup() {
  document.querySelectorAll(".theme-palette-select").forEach((sel) => {
    sel.addEventListener("change", () => {
      const nextTheme = sel.value || "default";
      state.theme = nextTheme;
      document.querySelectorAll(".theme-palette-select").forEach((other) => {
        other.value = nextTheme;
      });
      applyThemeAndSparkles();
      saveAndSync(`پالت رنگی را به «${sel.options[sel.selectedIndex]?.text || nextTheme}» تغییر داد`);
      showToast("رنگ سایت برای هر دو نفر آپدیت شد ★");
    });
  });

  const rangeEl = document.getElementById("sparkleIntensityRange");
  rangeEl?.addEventListener("input", () => {
    const val = Number(rangeEl.value || 100);
    state.sparkleIntensity = val;
    applyThemeAndSparkles();
    saveLocalState();
    scheduleCloudPush();
  });

  document.getElementById("saveAboutBtn")?.addEventListener("click", () => {
    const txt = document.getElementById("aboutText")?.value.trim() || "";
    state.about = { text: txt, updatedAt: nowStamp() };
    saveAndSync("توضیحات درباره ما را ذخیره کرد");
    renderAbout();
    showToast("توضیحات ذخیره شد.");
  });

  document.getElementById("exportDataBtn")?.addEventListener("click", () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `niyayesh-artin-backup-${todayKey()}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast("فایل پشتیبان دانلود شد.");
  });

  document.getElementById("importDataInput")?.addEventListener("change", (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || "{}"));
        state = normalizeState(parsed);
        saveAndSync("نسخه پشتیبان را بازیابی کرد");
        applyThemeAndSparkles();
        renderAll();
        showToast("اطلاعات بازیابی شد ★");
      } catch {
        showToast("فایل پشتیبان معتبر نیست.");
      }
    };
    reader.readAsText(file);
  });
}

function setupGlobalSearchAndPrivacy() {
  const input = document.getElementById("globalSearchInput");
  const panel = document.getElementById("globalSearchResults");
  const listEl = document.getElementById("globalSearchList");
  const closeBtn = document.getElementById("closeSearchResultsBtn");
  const clearBtn = document.getElementById("clearFiltersGlobalBtn");
  const privBtn = document.getElementById("privacyToggleBtn");

  input?.addEventListener("input", () => {
    const q = input.value.trim().toLowerCase();
    if (!q) {
      panel?.classList.remove("show");
      return;
    }

    const matches = [];
    (state.letters || []).forEach((l) => {
      if (`${l.title} ${l.body}`.toLowerCase().includes(q)) {
        matches.push({ page: "letters", label: `نامه: ${l.title}` });
      }
    });
    (state.memories || []).forEach((m) => {
      if (`${m.title} ${m.caption}`.toLowerCase().includes(q)) {
        matches.push({ page: "memories", label: `خاطره: ${m.title}` });
      }
    });
    (state.koomanMovies || []).forEach((k) => {
      if (`${k.topic} ${k.review}`.toLowerCase().includes(q)) {
        matches.push({ page: "kooman", label: `فیلم کومان: ${k.topic}` });
      }
    });
    (state.wishes || []).forEach((w) => {
      if ((w.text || "").toLowerCase().includes(q)) {
        matches.push({ page: "wishes", label: `آرزو: ${w.text}` });
      }
    });

    if (listEl) {
      listEl.innerHTML = matches.length
        ? matches
            .slice(0, 12)
            .map(
              (item) => `
              <button type="button" class="row-item" style="width:100%;text-align:right" data-jump-page="${escapeHtml(item.page)}">
                <span>${escapeHtml(item.label)}</span>
                <span class="badge-red">برو</span>
              </button>
            `
            )
            .join("")
        : `<p class="muted">موردی پیدا نشد.</p>`;

      listEl.querySelectorAll("[data-jump-page]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const p = btn.getAttribute("data-jump-page");
          if (p) switchPage(p);
          panel?.classList.remove("show");
        });
      });
    }

    panel?.classList.add("show");
  });

  closeBtn?.addEventListener("click", () => panel?.classList.remove("show"));

  clearBtn?.addEventListener("click", () => {
    memoryFilter = "all";
    koomanFilter = "all";
    songMoodFilter = "all";
    achievementFilter = "all";
    planOwnerFilter = "all";
    if (input) input.value = "";
    panel?.classList.remove("show");
    renderAll();
    showToast("فیلترها پاک شدند.");
  });

  privBtn?.addEventListener("click", () => {
    document.body.classList.toggle("privacy-blur");
    privBtn.classList.toggle("active-mode", document.body.classList.contains("privacy-blur"));
  });
}

/* ---------- رندر کامل و راه‌اندازی ---------- */
function renderAll() {
  updateUserBadges();
  renderHomeStats();
  renderKoomanPage();
  renderMemories();
  renderTimeline();
  renderFirsts();
  renderMoodAlbum();
  renderChildGalleries();
  renderLetters();
  renderOpenWhen();
  renderCapsules();
  renderKisses();
  renderSongs();
  renderAffection();
  renderApologyWheel();
  renderSafeNotes();
  renderJokes();
  renderChallenges();
  renderStudyHub();
  renderReminders();
  renderPeriod();
  renderHealth();
  renderPrivateState();
  renderAchievements();
  renderPromises();
  renderGifts();
  renderDreams();
  renderCountdowns();
  renderActivityLog();
  renderPlansAndAnniversary();
  renderFoods();
  renderWishes();
  renderWedding();
  renderAbout();
  refreshIcons();
}

document.addEventListener("DOMContentLoaded", () => {
  createFloatingStarsLayer();
  applyThemeAndSparkles();
  setupLogin();
  setupNavigation();
  setupModal();
  setupHomeCounterSettings();
  setupKoomanPage();
  setupMemories();
  setupTimeline();
  setupFirsts();
  setupMoodAlbum();
  setupChildhood();
  setupLetters();
  setupOpenWhen();
  setupCapsules();
  setupKisses();
  setupSongs();
  setupAffection();
  setupApologyWheel();
  setupSafeNotes();
  setupJokes();
  setupChallenges();
  setupStudyHub();
  setupReminders();
  setupPeriod();
  setupHealth();
  setupPrivateState();
  setupAchievements();
  setupPromises();
  setupGifts();
  setupDreams();
  setupCountdowns();
  setupActivityLog();
  setupPlansAndAnniversary();
  setupFoods();
  setupWishes();
  setupWedding();
  setupAboutAndBackup();
  setupGlobalSearchAndPrivacy();

  renderAll();
  startLiveClocks();
  startCloudSyncListener();
});