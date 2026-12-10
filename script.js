/* ==========================================================================
   KONFIGURASI MUDAH DIUBAH
   ========================================================================== */
const SONG_TITLE = "🎵 My Treasure"; // Ganti judul lagu di sini

// --- KONFIGURASI GALERI "KITA BERDUA" (Folder: Foto Kita) ---
// Ubah teks "caption" di bawah sesuai kenangan kalian!
const KITA_PHOTOS = [
  { file: "WhatsApp Image 2026-12-10 at 20.33.09.jpeg", caption: "Momen seru bareng kamu 💙" },
  { file: "WhatsApp Image 2026-12-10 at 20.33.10 (1).jpeg", caption: "Selalu happy kalau sama Cian ✨" },
  { file: "WhatsApp Image 2026-12-10 at 20.33.10 (2).jpeg", caption: "Kenangan manis kita berdua 🤍" },
  { file: "WhatsApp Image 2026-12-10 at 20.33.10 (3).jpeg", caption: "Partner cerita terbaikku! 🫂" },
  { file: "WhatsApp Image 2026-12-10 at 20.33.10.jpeg", caption: "Foto yang nggak pernah bosan dilihat 😆" },
  { file: "WhatsApp Image 2026-12-10 at 20.33.11 (1).jpeg", caption: "Semoga banyak momen kayak gini lagi 🎂" },
  { file: "WhatsApp Image 2026-12-10 at 20.33.11 (2).jpeg", caption: "Keep smiling, bestie! 🩵" },
  { file: "WhatsApp Image 2026-12-10 at 20.33.11.jpeg", caption: "Best memories together 💙✨" }
];

// --- KONFIGURASI GALERI "TREASURE CORNER" (Folder: Foto Treasure) ---
// Ubah teks "backMessage" di bawah untuk pesan di balik setiap photocard!
const TREASURE_PHOTOS = [
  { file: "WhatsApp Image 2026-12-10 at 20.30.07.jpeg", backMessage: "Teume kesayangan! 💎" },
  { file: "WhatsApp Image 2026-12-10 at 20.30.08 (1).jpeg", backMessage: "Find your treasure, happy birthday Cian! 💙" },
  { file: "WhatsApp Image 2026-12-10 at 20.30.08 (2).jpeg", backMessage: "Semangat terus ya, Teume paling kece! ✨" },
  { file: "WhatsApp Image 2026-12-10 at 20.30.08.jpeg", backMessage: "Semoga hari-harimu secerah My Treasure 🩵" },
  { file: "WhatsApp Image 2026-12-10 at 20.30.09 (1).jpeg", backMessage: "Special photocard buat yang ulang tahun! 🎂💎" },
  { file: "WhatsApp Image 2026-12-10 at 20.30.09 (2).jpeg", backMessage: "Always shine bright like a diamond 💎🤍" },
  { file: "WhatsApp Image 2026-12-10 at 20.30.09 (3).jpeg", backMessage: "Keep being happy, istrinya UCUKKKKK! 😆💙" },
  { file: "WhatsApp Image 2026-12-10 at 20.30.09.jpeg", backMessage: "Treasure buat Cian di umur yang baru ✨💎" },
  { file: "WhatsApp Image 2026-12-10 at 20.30.10 (1).jpeg", backMessage: "Jangan lupa senyum hari ini ya Teume! 💙" },
  { file: "WhatsApp Image 2026-12-10 at 20.30.10.jpeg", backMessage: "Teume selamanya! Sending blue hearts 💙💎" }
];

// --- KONFIGURASI MINI GAME "TANGKAP BERLIAN" ---
const GAME_TARGET_SCORE = 150; // Ubah target skor minimum untuk buka kupon di sini
const GAME_DURATION_SECONDS = 30;
const GAME_HIGHSCORE_KEY = "cian_diamond_game_highscore_v1";

// Ubah isi kupon hadiah di sini:
const GAME_COUPON = {
  title: "🎟️ KUPON SPESIAL",
  validFor: "Berlaku untuk: 1x ditraktir makan sama aku 🍜",
  expiry: "Masa berlaku: selamanya, asal kamu nagih 😆"
};

const GAME_LOSE_MESSAGES = [
  "Yahh, dikit lagi! Coba lagi yuk 😆",
  "Berliannya licin ya? Wkwk 💎",
  "Awas awan hujannya nakal! Sekali lagi pasti tembus 150 💙"
];

// --- KONFIGURASI KARTU UCAPAN KOREA DI MINI GAME ---
// Ubah teks bahasa Korea (depan) dan terjemahan Indonesia (belakang) di sini:
const KOREAN_CARD_FRONT_LINES = [
  "🎁 특별한 선물 💙",
  "생일 축하해, 시안아! 🎂",
  "네가 내 친구라서 정말 고마워.",
  "항상 건강하고 행복하길 바랄게.",
  "멀리 있어도 늘 응원할게.",
  "사랑해, 내 소중한 보물 💎"
];

const KOREAN_CARD_BACK_LINES = [
  "Kado spesial 💙",
  "Selamat ulang tahun, Cian! 🎂",
  "Terima kasih banget sudah jadi temanku.",
  "Semoga kamu selalu sehat dan bahagia.",
  "Walaupun jauh, aku akan selalu mendukungmu.",
  "Sayang kamu, harta berhargaku 💎"
];

// --- KONFIGURASI RAMALAN ULANG TAHUN (FITUR 2) ---
// Tambah atau ubah isi ramalan di bawah ini:
const FORTUNE_MESSAGES = [
  "Semoga lulus tepat waktu 🎓",
  "Rezekimu bakal ngalir terus, kayak air keran yang lupa dimatiin 💸",
  "Kamu bakal ketemu banyak orang baik tahun ini 🤍",
  "Kamu nggak bakal telat makan lagi… semoga 🍚😆",
  "Tidurmu tahun ini bakal cukup dan nyenyak 😴💙",
  "Kamu bakal dapat kesempatan nonton Treasure langsung 💎✨",
  "Tugas kuliahmu bakal selesai sebelum deadline, ajaib! 📚",
  "Ada kabar bahagia yang lagi otw ke kamu 📬",
  "Kamu bakal ditraktir makan sama sahabatmu 🍜 (iya, aku)",
  "Semua yang kamu semogakan pelan-pelan jadi kenyataan 🌟",
  "Kamu bakal makin glowing, luar dalam ✨",
  "Tahun ini kita bakal punya waktu main bareng lagi 🫂"
];

// --- KONFIGURASI HIASAN KUE SENDIRI (FITUR 1) ---
// Ubah atau tambah pilihan rasa, krim, topping, hiasan, dan tulisan kue di sini:
const CAKE_FLAVORS = [
  { id: "vanilla", label: "Vanila", base: "#FFF4DC", shade: "#F4DFB6", stroke: "#B58D54" },
  { id: "choco", label: "Cokelat", base: "#8D5B4C", shade: "#6E4235", stroke: "#4A2A20" },
  { id: "strawberry", label: "Stroberi", base: "#FFB3C6", shade: "#F28BA5", stroke: "#B04E6B" },
  { id: "blueberry", label: "Blueberry", base: "#9DC4FB", shade: "#73A4EB", stroke: "#2E5B9A" },
  { id: "matcha", label: "Matcha", base: "#B7DF9C", shade: "#92C274", stroke: "#4C7537" }
];

const CAKE_CREAM_COLORS = [
  { id: "pastel-blue", label: "Biru Pastel", color: "#A2D2FF", highlight: "#E8F4FF" },
  { id: "white", label: "Putih", color: "#FFFFFF", highlight: "#F3F8FF" },
  { id: "pink", label: "Pink", color: "#FFC8DD", highlight: "#FFF0F6" },
  { id: "lavender", label: "Ungu Lavender", color: "#CDB4DB", highlight: "#F3EBFA" }
];

const CAKE_CREAM_STYLES = [
  { id: "drip", label: "Lelehan (Drip)" },
  { id: "wave", label: "Gelombang (Wave)" }
];

const CAKE_TOPPINGS = [
  { id: "strawberry", label: "Stroberi", icon: "🍓" },
  { id: "cherry", label: "Ceri", icon: "🍒" },
  { id: "blueberry", label: "Blueberry", icon: "🫐" },
  { id: "sprinkle", label: "Sprinkle", icon: "🎉" },
  { id: "chocobar", label: "Cokelat Batang", icon: "🍫" },
  { id: "macaron", label: "Makaron", icon: "🧁" },
  { id: "marshmallow", label: "Marshmallow", icon: "☁️" }
];

const CAKE_DECORS = [
  { id: "diamond", label: "Berlian Biru", icon: "💎" },
  { id: "star", label: "Bintang", icon: "⭐" },
  { id: "heart", label: "Hati", icon: "💙" },
  { id: "crown", label: "Mahkota", icon: "👑" },
  { id: "ribbon", label: "Pita", icon: "🎀" },
  { id: "flower", label: "Bunga", icon: "🌸" },
  { id: "whale", label: "Paus Imut", icon: "🐳" }
];

const CAKE_TEXT_PRESETS = ["Happy Birthday", "Cian 20", "생일 축하해"];

const VALID_NAME = "cehan nur afni";
const VALID_PASSWORD = "23122006";
const STORAGE_KEY = "cian_birthday_logged_in_v1";
const LAST_PAGE_KEY = "cian_birthday_last_page_v1";

const FUNNY_ERRORS = [
  "Hmm, kayaknya kamu bukan yang aku tunggu deh 🤔",
  "Coba lagi yaa, jangan nyerah! 😆",
  "Password-nya tanggal spesial lho 👀",
  "Eh salah dikit nih! Coba cek lagi namanya atau tanggalnya 💙",
  "Waduh, pintu rahasianya masih terkunci nih 🔐✨"
];

const BLUE_CONFETTI_COLORS = ["#4A90E2", "#A2D2FF", "#BDE0FE", "#FFFFFF", "#1E3A5F"];
const REDUCED_MOTION = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ==========================================================================
   STATE & DOM ELEMENTS
   ========================================================================== */
const state = {
  currentPage: "login",
  wrongAttempts: 0,
  envelopeOpened: false,
  candlesBlown: false,
  hugCount: 0,
  userPausedMusic: false,
  musicAvailable: true,
  musicConfirmed: false,
  musicStarted: false,
  fadeRafId: null,
  micStream: null,
  micAudioCtx: null,
  micRafId: null,
  ehemAnimated: false,
  typewriterDone: false,
  treasureRainShown: false,
  loadingFinished: false
};

const els = {
  starsLayer: document.getElementById("stars-layer"),
  bubblesLayer: document.getElementById("bubbles-layer"),
  balloonsLayer: document.getElementById("balloons-layer"),
  sparkleLayer: document.getElementById("sparkle-layer"),
  confettiCanvas: document.getElementById("confetti-canvas"),
  countdownText: document.getElementById("countdown-text"),
  progressNav: document.getElementById("progress-nav"),
  progressDots: Array.from(document.querySelectorAll(".progress-dot")),

  // Loading Screen
  loadingScreen: document.getElementById("loading-screen"),
  loadingMascot: document.getElementById("loading-mascot"),
  loadingStatusText: document.getElementById("loading-status-text"),
  loadingRibbonFill: document.getElementById("loading-ribbon-fill"),
  loadingPercent: document.getElementById("loading-percent"),

  // Music
  musicWidget: document.getElementById("music-widget"),
  musicLabel: document.getElementById("music-label"),
  musicToggle: document.getElementById("music-toggle"),
  bgMusic: document.getElementById("bg-music"),

  // Pages
  pages: {
    login: document.getElementById("page-login"),
    opening: document.getElementById("page-opening"),
    decorate: document.getElementById("page-decorate"),
    cake: document.getElementById("page-cake"),
    fortune: document.getElementById("page-fortune"),
    minigame: document.getElementById("page-minigame"),
    galleries: document.getElementById("page-galleries"),
    letter: document.getElementById("page-letter")
  },

  // Page 1: Login
  loginCard: document.getElementById("login-card"),
  loginMascot: document.getElementById("login-mascot"),
  loginForm: document.getElementById("login-form"),
  inputName: document.getElementById("input-name"),
  inputPassword: document.getElementById("input-password"),
  togglePassword: document.getElementById("toggle-password"),
  loginFeedback: document.getElementById("login-feedback"),
  loginHint: document.getElementById("login-hint"),

  // Page 2: Opening
  envelopeBtn: document.getElementById("envelope-btn"),
  envelopeScene: document.getElementById("envelope-scene"),
  openingHelper: document.getElementById("opening-helper"),

  // Page 2B: Decorate Cake
  decorateCanvasWrap: document.getElementById("decorate-canvas-wrap"),
  decorateCanvas: document.getElementById("decorate-canvas"),
  decoratePanel: document.getElementById("decorate-panel"),
  paneFlavor: document.getElementById("pane-flavor"),
  paneCream: document.getElementById("pane-cream"),
  paneTopping: document.getElementById("pane-topping"),
  paneDecor: document.getElementById("pane-decor"),
  paneText: document.getElementById("pane-text"),
  textPresets: document.getElementById("text-presets"),
  inputCakeText: document.getElementById("input-cake-text"),
  btnCakeRandom: document.getElementById("btn-cake-random"),
  btnCakeReset: document.getElementById("btn-cake-reset"),
  btnCakeSave: document.getElementById("btn-cake-save"),
  cakeSaveToast: document.getElementById("cake-save-toast"),
  btnFinishDecorate: document.getElementById("btn-finish-decorate"),
  cakeSaveFallback: document.getElementById("cake-save-fallback"),
  cakeFallbackClose: document.getElementById("cake-fallback-close"),
  cakeFallbackImg: document.getElementById("cake-fallback-img"),

  // Page 3: Cake (Blow Candles)
  cakeStage: document.getElementById("cake-stage"),
  cakeResultCanvas: document.getElementById("cake-result-canvas"),
  cakeControls: document.getElementById("cake-controls"),
  btnBlow: document.getElementById("btn-blow"),
  btnMic: document.getElementById("btn-mic"),
  micStatus: document.getElementById("mic-status"),
  micStatusText: document.getElementById("mic-status-text"),
  micMeterFill: document.getElementById("mic-meter-fill"),
  cakeCelebration: document.getElementById("cake-celebration"),
  btnToFortune: document.getElementById("btn-to-fortune"),

  // Page 4: Fortune Teller
  wizardWhale: document.getElementById("wizard-whale"),
  crystalBallBtn: document.getElementById("crystal-ball-btn"),
  crystalBall: document.getElementById("crystal-ball"),
  fortuneResultBox: document.getElementById("fortune-result-box"),
  fortuneText: document.getElementById("fortune-text"),
  fortuneRemaining: document.getElementById("fortune-remaining"),
  fortuneTired: document.getElementById("fortune-tired"),
  btnFortuneAgain: document.getElementById("btn-fortune-again"),
  btnToMinigame: document.getElementById("btn-to-minigame"),

  // Page 6 & 7 & 8 & 9: Galleries, Letter & Closing
  typewriterP: document.getElementById("typewriter-p"),
  ehemP: document.getElementById("ehem-p"),
  ehemDots: document.getElementById("ehem-dots"),
  letterPaper: document.getElementById("letter-paper"),
  revealItems: Array.from(document.querySelectorAll(".reveal-p")),
  sectionKita: document.getElementById("section-kita-berdua"),
  kitaGallery: document.getElementById("kita-gallery"),
  kitaDots: document.getElementById("kita-dots"),
  sectionTreasure: document.getElementById("section-treasure-corner"),
  treasureGallery: document.getElementById("treasure-gallery"),
  treasureDots: document.getElementById("treasure-dots"),
  btnToLetter: document.getElementById("btn-to-letter"),
  diamondRainLayer: document.getElementById("diamond-rain-layer"),

  // Lightbox
  lightboxModal: document.getElementById("lightbox-modal"),
  lightboxImg: document.getElementById("lightbox-img"),
  lightboxCaption: document.getElementById("lightbox-caption"),
  lightboxCounter: document.getElementById("lightbox-counter"),
  lightboxClose: document.getElementById("lightbox-close"),
  lightboxPrev: document.getElementById("lightbox-prev"),
  lightboxNext: document.getElementById("lightbox-next"),
  lightboxFigure: document.getElementById("lightbox-figure"),

  // Mini Game
  sectionMinigame: document.getElementById("section-minigame"),
  gameTargetLabel: document.getElementById("game-target-label"),
  gameTimer: document.getElementById("game-timer"),
  gameScore: document.getElementById("game-score"),
  gameHighscore: document.getElementById("game-highscore"),
  gameCanvasWrap: document.getElementById("game-canvas-wrap"),
  gameCanvas: document.getElementById("game-canvas"),
  gameStartOverlay: document.getElementById("game-start-overlay"),
  btnStartGame: document.getElementById("btn-start-game"),
  gameCountdownOverlay: document.getElementById("game-countdown-overlay"),
  gameCountdownNum: document.getElementById("game-countdown-num"),
  gamePauseOverlay: document.getElementById("game-pause-overlay"),
  btnResumeGame: document.getElementById("btn-resume-game"),
  gameEndOverlay: document.getElementById("game-end-overlay"),
  gameFinalScore: document.getElementById("game-final-score"),
  gameResultWin: document.getElementById("game-result-win"),
  gameResultLose: document.getElementById("game-result-lose"),
  gameLoseMsg: document.getElementById("game-lose-msg"),
  couponCard: document.getElementById("coupon-card"),
  koreanFrontLines: document.getElementById("korean-front-lines"),
  koreanBackLines: document.getElementById("korean-back-lines"),
  btnReplayGame: document.getElementById("btn-replay-game"),
  btnGameNext: document.getElementById("btn-game-next"),
  btnGameSkip: document.getElementById("btn-game-skip"),

  sectionClosing: document.getElementById("section-closing"),
  btnHug: document.getElementById("btn-hug"),
  hugCount: document.getElementById("hug-count"),
  btnCelebrate: document.getElementById("btn-celebrate"),
  btnRestart: document.getElementById("btn-restart")
};

/* ==========================================================================
   SAFE SESSION STORAGE HELPERS
   ========================================================================== */
function readLoginSession() {
  try {
    return sessionStorage.getItem(STORAGE_KEY) === "1";
  } catch {
    return false;
  }
}

function saveLoginSession() {
  try {
    sessionStorage.setItem(STORAGE_KEY, "1");
  } catch {
    // Ignore storage access errors (e.g., private browsing restrictions)
  }
}

function readLastPageSession() {
  try {
    const saved = sessionStorage.getItem(LAST_PAGE_KEY);
    return saved && els.pages[saved] && saved !== "login" ? saved : "opening";
  } catch {
    return "opening";
  }
}

function saveLastPageSession(pageKey) {
  try {
    if (pageKey && pageKey !== "login") {
      sessionStorage.setItem(LAST_PAGE_KEY, pageKey);
    }
  } catch {
    // Ignore storage access errors
  }
}

/* ==========================================================================
   BACKGROUND SKY DECORATIONS & COUNTDOWN
   ========================================================================== */
function initSkyBackground() {
  // Stars
  const starCount = 26;
  const starFrag = document.createDocumentFragment();
  for (let i = 0; i < starCount; i += 1) {
    const star = document.createElement("span");
    star.className = "star";
    const size = (Math.random() * 3 + 2).toFixed(1);
    star.style.width = `${size}px`;
    star.style.height = `${size}px`;
    star.style.top = `${(Math.random() * 75).toFixed(1)}%`;
    star.style.left = `${(Math.random() * 98).toFixed(1)}%`;
    star.style.setProperty("--dur", `${(Math.random() * 2.5 + 2.2).toFixed(2)}s`);
    star.style.setProperty("--delay", `${(Math.random() * -4).toFixed(2)}s`);
    starFrag.appendChild(star);
  }
  els.starsLayer.appendChild(starFrag);

  // Rising Bubbles
  const bubbleCount = 14;
  const bubbleFrag = document.createDocumentFragment();
  for (let i = 0; i < bubbleCount; i += 1) {
    const bubble = document.createElement("span");
    bubble.className = "bg-bubble";
    const size = Math.round(Math.random() * 26 + 12);
    bubble.style.width = `${size}px`;
    bubble.style.height = `${size}px`;
    bubble.style.left = `${(Math.random() * 96).toFixed(1)}%`;
    bubble.style.setProperty("--dur", `${(Math.random() * 8 + 10).toFixed(1)}s`);
    bubble.style.setProperty("--delay", `${(Math.random() * -14).toFixed(1)}s`);
    bubble.style.setProperty("--sway", `${Math.round(Math.random() * 32 - 16)}px`);
    bubbleFrag.appendChild(bubble);
  }
  els.bubblesLayer.appendChild(bubbleFrag);
}

function updateCountdown() {
  const target = new Date(2026, 11, 23, 0, 0, 0); // 23 Desember 2026
  const now = new Date();
  const diff = target.getTime() - now.getTime();

  if (diff <= 0) {
    els.countdownText.textContent = "Hari ini hari spesialmu! 🎂";
    return;
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const mins = Math.floor((diff / (1000 * 60)) % 60);
  const secs = Math.floor((diff / 1000) % 60);

  const pad = (n) => String(n).padStart(2, "0");
  els.countdownText.textContent = `${days}h ${pad(hours)}j ${pad(mins)}m ${pad(secs)}d menuju 23 Des 2026`;
}

/* ==========================================================================
   CONFETTI (CDN + FALLBACK)
   ========================================================================== */
let customConfettiInstance = null;

function launchConfetti(options = {}) {
  if (REDUCED_MOTION) return;

  const {
    particleCount = 75,
    spread = 70,
    origin = { y: 0.62 }
  } = options;

  if (typeof window.confetti === "function") {
    try {
      if (!customConfettiInstance && els.confettiCanvas) {
        customConfettiInstance = window.confetti.create(els.confettiCanvas, {
          resize: true,
          useWorker: false
        });
      }
      const fire = customConfettiInstance || window.confetti;
      fire({
        particleCount,
        spread,
        origin,
        colors: BLUE_CONFETTI_COLORS,
        disableForReducedMotion: true
      });
      return;
    } catch {
      // Fall through to built-in canvas fallback
    }
  }

  runFallbackConfetti(particleCount, origin);
}

function runFallbackConfetti(count, origin) {
  const canvas = els.confettiCanvas;
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const originX = (origin.x ?? 0.5) * canvas.width;
  const originY = (origin.y ?? 0.6) * canvas.height;

  const pieces = Array.from({ length: Math.min(count, 80) }, () => {
    const angle = -Math.PI / 2 + (Math.random() - 0.5) * 1.8;
    const speed = Math.random() * 9 + 5;
    return {
      x: originX,
      y: originY,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      size: Math.random() * 6 + 5,
      color: BLUE_CONFETTI_COLORS[Math.floor(Math.random() * BLUE_CONFETTI_COLORS.length)],
      rot: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.25,
      alpha: 1
    };
  });

  function frame() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    let alive = false;

    for (const p of pieces) {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.28;
      p.vx *= 0.99;
      p.rot += p.vRot;
      p.alpha -= 0.012;

      if (p.alpha > 0 && p.y < canvas.height + 20) {
        alive = true;
        ctx.save();
        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
        ctx.restore();
      }
    }

    if (alive) {
      requestAnimationFrame(frame);
    } else {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }

  requestAnimationFrame(frame);
}

/* ==========================================================================
   WEB AUDIO API: BALLOON POP SOUND
   ========================================================================== */
let sfxAudioCtx = null;

function playPopSound() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    if (!sfxAudioCtx) {
      sfxAudioCtx = new AudioCtx();
    }
    if (sfxAudioCtx.state === "suspended") {
      sfxAudioCtx.resume();
    }

    const now = sfxAudioCtx.currentTime;
    const osc = sfxAudioCtx.createOscillator();
    const gain = sfxAudioCtx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(520, now);
    osc.frequency.exponentialRampToValueAtTime(110, now + 0.09);

    gain.gain.setValueAtTime(0.28, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);

    osc.connect(gain);
    gain.connect(sfxAudioCtx.destination);
    osc.start(now);
    osc.stop(now + 0.11);
  } catch {
    // Ignore audio errors if blocked
  }
}

/* ==========================================================================
   CLICK/TAP SPARKLES & POPPABLE BALLOONS
   ========================================================================== */
function spawnTapSparkles(x, y, amount = 5) {
  if (REDUCED_MOTION) return;

  const symbols = ["✨", "💙", "🤍", "⭐", "🫧"];
  for (let i = 0; i < amount; i += 1) {
    const el = document.createElement("span");
    el.className = "tap-sparkle";
    el.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    el.style.left = `${x}px`;
    el.style.top = `${y}px`;
    el.style.setProperty("--tx", `${Math.round((Math.random() - 0.5) * 64)}px`);
    el.style.setProperty("--ty", `${Math.round(-18 - Math.random() * 44)}px`);
    el.style.setProperty("--rot", `${Math.round((Math.random() - 0.5) * 90)}deg`);
    els.sparkleLayer.appendChild(el);
    el.addEventListener("animationend", () => el.remove(), { once: true });
  }
}

function spawnBalloons(count = 10) {
  if (REDUCED_MOTION) return;

  const palettes = [
    { light: "#E8F4FF", main: "#4A90E2" },
    { light: "#FFFFFF", main: "#A2D2FF" },
    { light: "#BDE0FE", main: "#3A7BD5" },
    { light: "#E8F4FF", main: "#72B5F7" }
  ];

  for (let i = 0; i < count; i += 1) {
    window.setTimeout(() => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "balloon-btn";
      btn.setAttribute("aria-label", "Balon biru, ketuk untuk meletuskan");

      const palette = palettes[i % palettes.length];
      btn.style.left = `${(Math.random() * 84 + 6).toFixed(1)}%`;
      btn.style.setProperty("--b-light", palette.light);
      btn.style.setProperty("--b-main", palette.main);
      btn.style.setProperty("--rise-dur", `${(Math.random() * 3.5 + 7.5).toFixed(1)}s`);
      btn.style.setProperty("--b-sway", `${Math.round((Math.random() - 0.5) * 60)}px`);

      const body = document.createElement("span");
      body.className = "balloon-body";
      const string = document.createElement("span");
      string.className = "balloon-string";
      btn.append(body, string);

      btn.addEventListener("click", (ev) => {
        ev.stopPropagation();
        if (btn.classList.contains("is-popped")) return;
        btn.classList.add("is-popped");
        playPopSound();
        const rect = btn.getBoundingClientRect();
        spawnTapSparkles(rect.left + rect.width / 2, rect.top + rect.height / 3, 7);
        window.setTimeout(() => btn.remove(), 280);
      });

      btn.addEventListener("animationend", (ev) => {
        if (ev.animationName === "balloonRise") {
          btn.remove();
        }
      });

      els.balloonsLayer.appendChild(btn);
    }, i * 180);
  }
}

/* ==========================================================================
   MUSIC PLAYER (music.mp3 + 2s FADE-IN + CANDLE BOOST + VINYL UI)
   ========================================================================== */
function setMusicUIPlaying(isPlaying) {
  els.musicWidget.classList.toggle("is-playing", isPlaying);
  els.musicToggle.setAttribute("aria-pressed", String(isPlaying));
}

function hideMusicWidget() {
  state.musicAvailable = false;
  state.musicConfirmed = false;
  els.musicWidget.classList.add("is-hidden");
  setMusicUIPlaying(false);
}

function showMusicWidgetIfAvailable() {
  if (!state.musicAvailable || !state.musicConfirmed || els.bgMusic.error) return;
  els.musicWidget.classList.remove("is-hidden");
}

function rampAudioVolume(targetVol, durationMs) {
  if (state.fadeRafId) {
    cancelAnimationFrame(state.fadeRafId);
    state.fadeRafId = null;
  }

  let startVol = 0;
  try {
    startVol = els.bgMusic.volume;
  } catch {
    return;
  }

  const startTime = performance.now();

  function step(now) {
    const progress = Math.min((now - startTime) / durationMs, 1);
    const nextVol = startVol + (targetVol - startVol) * progress;
    try {
      els.bgMusic.volume = Math.max(0, Math.min(1, nextVol));
    } catch {
      state.fadeRafId = null;
      return;
    }

    if (progress < 1) {
      state.fadeRafId = requestAnimationFrame(step);
    } else {
      state.fadeRafId = null;
    }
  }

  state.fadeRafId = requestAnimationFrame(step);
}

function startMusicWithFadeIn() {
  if (!state.musicAvailable || els.bgMusic.error) return;
  if (state.musicStarted && !els.bgMusic.paused) return;

  els.bgMusic.loop = true;

  try {
    els.bgMusic.volume = 0;
  } catch {
    // Some mobile browsers treat volume as read-only
  }

  const playPromise = els.bgMusic.play();
  if (playPromise && typeof playPromise.then === "function") {
    playPromise
      .then(() => {
        state.musicConfirmed = true;
        state.musicStarted = true;
        state.userPausedMusic = false;
        showMusicWidgetIfAvailable();
        setMusicUIPlaying(true);
        rampAudioVolume(0.55, 2000);
      })
      .catch(() => {
        if (els.bgMusic.error) {
          hideMusicWidget();
        } else {
          setMusicUIPlaying(false);
        }
      });
  }
}

function boostMusicForCelebration() {
  if (!state.musicAvailable || state.userPausedMusic) return;
  if (!els.bgMusic.paused) {
    rampAudioVolume(0.85, 1000);
  }
}

function initMusicPlayer() {
  els.musicLabel.textContent = SONG_TITLE;
  els.bgMusic.loop = true;

  const confirmAvailable = () => {
    if (els.bgMusic.error) {
      hideMusicWidget();
      return;
    }
    state.musicAvailable = true;
    state.musicConfirmed = true;
    if (state.currentPage !== "login") {
      showMusicWidgetIfAvailable();
    }
  };

  els.bgMusic.addEventListener("loadedmetadata", confirmAvailable);
  els.bgMusic.addEventListener("canplay", confirmAvailable);

  els.bgMusic.addEventListener("error", () => {
    hideMusicWidget();
  });

  if (els.bgMusic.readyState >= 1) {
    confirmAvailable();
  }

  const sourceCheck = els.bgMusic.querySelector("source");
  if (sourceCheck) {
    sourceCheck.addEventListener("error", () => hideMusicWidget());
  }

  els.bgMusic.addEventListener("play", () => setMusicUIPlaying(true));
  els.bgMusic.addEventListener("pause", () => setMusicUIPlaying(false));

  els.musicToggle.addEventListener("click", (ev) => {
    ev.stopPropagation();
    if (!state.musicAvailable || els.bgMusic.error) {
      hideMusicWidget();
      return;
    }

    if (els.bgMusic.paused) {
      const p = els.bgMusic.play();
      state.userPausedMusic = false;
      if (p && typeof p.then === "function") {
        p.then(() => {
          state.musicStarted = true;
          try {
            if (els.bgMusic.volume < 0.2) {
              rampAudioVolume(state.candlesBlown ? 0.85 : 0.55, 1000);
            }
          } catch {
            // Ignore read-only volume
          }
        }).catch(() => {
          if (els.bgMusic.error) hideMusicWidget();
        });
      }
    } else {
      state.userPausedMusic = true;
      els.bgMusic.pause();
    }
  });
}

/* ==========================================================================
   PAGE NAVIGATION & PROGRESS INDICATOR
   ========================================================================== */
const STEP_ORDER = ["opening", "decorate", "cake", "fortune", "minigame", "kita", "treasure", "letter", "closing"];

function updateProgressDots(activeStep) {
  if (!els.progressNav) return;
  if (activeStep === "login") {
    els.progressNav.classList.add("is-hidden");
    return;
  }
  els.progressNav.classList.remove("is-hidden");

  const activeIdx = STEP_ORDER.indexOf(activeStep);
  els.progressDots.forEach((dot, idx) => {
    dot.classList.remove("active", "done");
    if (idx < activeIdx) {
      dot.classList.add("done");
    } else if (idx === activeIdx) {
      dot.classList.add("active");
    }
  });
}

function showPage(targetKey) {
  const prevKey = state.currentPage;
  if (prevKey === targetKey && els.pages[targetKey]?.classList.contains("active")) {
    return;
  }

  const prevEl = els.pages[prevKey];
  const nextEl = els.pages[targetKey];
  if (!nextEl) return;

  const activateNext = () => {
    Object.values(els.pages).forEach((sec) => {
      sec.classList.remove("active", "is-exiting");
    });
    nextEl.classList.add("active");
    state.currentPage = targetKey;

    if (targetKey === "galleries") {
      updateProgressDots("kita");
      startGalleriesExperience();
    } else {
      updateProgressDots(targetKey);
    }

    if (targetKey !== "login") {
      saveLastPageSession(targetKey);
      showMusicWidgetIfAvailable();
    }

    if (targetKey === "decorate") {
      resizeDecorateCanvas();
    } else if (targetKey === "cake") {
      renderCakeResultCanvas();
    } else if (targetKey === "minigame") {
      resizeGameCanvas();
    } else if (targetKey === "letter") {
      startLetterExperience();
    }

    window.scrollTo({ top: 0, behavior: REDUCED_MOTION ? "auto" : "smooth" });
  };

  if (prevEl && prevEl.classList.contains("active") && !REDUCED_MOTION) {
    prevEl.classList.add("is-exiting");
    window.setTimeout(activateNext, 340);
  } else {
    activateNext();
  }
}

/* ==========================================================================
   PAGE 1: LOGIN LOGIC
   ========================================================================== */
function initLogin() {
  els.togglePassword.addEventListener("click", () => {
    const isPressed = els.togglePassword.getAttribute("aria-pressed") === "true";
    els.togglePassword.setAttribute("aria-pressed", String(!isPressed));
    els.inputPassword.type = isPressed ? "password" : "text";
    els.inputPassword.focus();
  });

  els.loginForm.addEventListener("submit", (ev) => {
    ev.preventDefault();

    const enteredName = els.inputName.value.trim().toLowerCase();
    const enteredPw = els.inputPassword.value.trim();

    if (enteredName === VALID_NAME && enteredPw === VALID_PASSWORD) {
      els.loginFeedback.textContent = "";
      els.loginHint.classList.add("is-hidden");
      els.loginMascot.classList.remove("state-idle", "state-sad");
      els.loginMascot.classList.add("state-happy");

      saveLoginSession();
      launchConfetti({ particleCount: 90, spread: 80, origin: { y: 0.58 } });

      window.setTimeout(() => {
        showPage("opening");
      }, REDUCED_MOTION ? 120 : 1050);
    } else {
      state.wrongAttempts += 1;

      els.loginMascot.classList.remove("state-idle", "state-happy");
      els.loginMascot.classList.add("state-sad");

      els.loginCard.classList.remove("shake");
      void els.loginCard.offsetWidth; // Reflow to restart shake
      els.loginCard.classList.add("shake");

      const randomMsg = FUNNY_ERRORS[Math.floor(Math.random() * FUNNY_ERRORS.length)];
      els.loginFeedback.textContent = randomMsg;

      if (state.wrongAttempts >= 3) {
        els.loginHint.classList.remove("is-hidden");
      }
    }
  });
}

/* ==========================================================================
   PAGE 2: PEMBUKA (ENVELOPE)
   ========================================================================== */
function initOpening() {
  els.envelopeBtn.addEventListener("click", () => {
    if (state.envelopeOpened) return;
    state.envelopeOpened = true;

    els.envelopeScene.classList.add("is-open");
    els.openingHelper.textContent = "Yeeey! Membuka kejutan... 💙✨";

    // Start music with 2-second fade-in right on envelope open
    startMusicWithFadeIn();

    // Confetti & rising poppable balloons
    launchConfetti({ particleCount: 100, spread: 90, origin: { y: 0.6 } });
    spawnBalloons(12);

    window.setTimeout(() => {
      showPage("decorate");
    }, REDUCED_MOTION ? 200 : 1850);
  });
}

/* ==========================================================================
   PAGE 3: INTERACTIVE BIRTHDAY CAKE & OPTIONAL MIC BLOW
   ========================================================================== */
function stopMicrophone() {
  if (state.micRafId) {
    cancelAnimationFrame(state.micRafId);
    state.micRafId = null;
  }
  if (state.micStream) {
    state.micStream.getTracks().forEach((t) => t.stop());
    state.micStream = null;
  }
  if (state.micAudioCtx) {
    state.micAudioCtx.close().catch(() => {});
    state.micAudioCtx = null;
  }
}

function blowOutCandles() {
  if (state.candlesBlown) return;
  state.candlesBlown = true;

  stopMicrophone();
  els.cakeStage.classList.add("is-blown");
  els.cakeControls.classList.add("is-hidden");

  boostMusicForCelebration();
  launchConfetti({ particleCount: 120, spread: 100, origin: { y: 0.55 } });
  spawnBalloons(8);

  window.setTimeout(() => {
    els.cakeCelebration.classList.remove("is-hidden");
  }, REDUCED_MOTION ? 50 : 450);
}

async function enableMicrophoneBlow() {
  if (state.candlesBlown) return;

  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    els.micStatus.classList.remove("is-hidden");
    els.micStatusText.textContent = "Browser tidak mendukung mikrofon — pakai tombol Tiup Lilin di atas ya! 💙";
    return;
  }

  try {
    els.micStatus.classList.remove("is-hidden");
    els.micStatusText.textContent = "Meminta izin mikrofon...";

    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    state.micStream = stream;

    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    const audioCtx = new AudioCtx();
    state.micAudioCtx = audioCtx;

    const source = audioCtx.createMediaStreamSource(stream);
    const analyser = audioCtx.createAnalyser();
    analyser.fftSize = 256;
    source.connect(analyser);

    const data = new Uint8Array(analyser.frequencyBinCount);
    els.micStatusText.textContent = "Tiup agak kuat ke arah mikrofon ya! 🌬️";

    let blowFrames = 0;

    function detectBlow() {
      if (state.candlesBlown) return;

      analyser.getByteFrequencyData(data);
      let sum = 0;
      for (let i = 0; i < data.length; i += 1) {
        sum += data[i];
      }
      const average = sum / data.length;
      const pct = Math.min(100, Math.round((average / 75) * 100));
      els.micMeterFill.style.width = `${pct}%`;

      if (average > 42) {
        blowFrames += 1;
      } else {
        blowFrames = Math.max(0, blowFrames - 1);
      }

      if (blowFrames >= 6) {
        blowOutCandles();
        return;
      }

      state.micRafId = requestAnimationFrame(detectBlow);
    }

    state.micRafId = requestAnimationFrame(detectBlow);
  } catch {
    els.micStatus.classList.remove("is-hidden");
    els.micStatusText.textContent = "Izin mikrofon ditolak — tenang, pakai tombol Tiup Lilin di atas ya! 💙";
  }
}

function initCake() {
  els.btnBlow.addEventListener("click", blowOutCandles);
  els.btnMic.addEventListener("click", enableMicrophoneBlow);

  window.addEventListener("resize", () => {
    if (state.currentPage === "cake") renderCakeResultCanvas();
  });

  els.btnToFortune.addEventListener("click", () => {
    showPage("fortune");
  });
}

/* ==========================================================================
   FITUR 5: LAYAR LOADING LUCU
   ========================================================================== */
function initLoadingScreen() {
  const isLoggedIn = readLoginSession();
  const targetPage = isLoggedIn ? readLastPageSession() : "login";

  const statusMessages = [
    "Lagi bungkus kadonya… 🎁",
    "Nyiapin kuenya… 🎂",
    "Ngumpulin berlian… 💎",
    "Dikit lagi, sabar yaa 🤍"
  ];

  let lastMsgIdx = 0;
  const DURATION = 3000;
  const READY_HOLD_MS = 500;
  const startTime = performance.now();

  function updateProgressUI(pctFloat) {
    const clamped = Math.max(0, Math.min(100, pctFloat));
    els.loadingRibbonFill.style.width = `${clamped.toFixed(2)}%`;
    els.loadingPercent.textContent = `${Math.round(clamped)}%`;
  }

  updateProgressUI(0);
  els.loadingStatusText.textContent = statusMessages[0];

  // Muat foto pertama di latar belakang secara pasif tanpa menahan timer loading
  [KITA_PHOTOS[0] ? encodeURI(`Foto Kita/${KITA_PHOTOS[0].file}`) : "",
   TREASURE_PHOTOS[0] ? encodeURI(`Foto Treasure/${TREASURE_PHOTOS[0].file}`) : ""].forEach((src) => {
    if (!src) return;
    const img = new Image();
    img.src = src;
  });

  function finishLoading() {
    if (state.loadingFinished) return;
    state.loadingFinished = true;
    window.clearTimeout(safetyTimer);

    updateProgressUI(100);
    els.loadingMascot.classList.add("is-ready");
    els.loadingStatusText.textContent = "Siap! 🎉";

    window.setTimeout(() => {
      showPage(targetPage);
      els.loadingScreen.classList.add("is-fade-out");
      window.setTimeout(() => {
        els.loadingScreen.classList.add("is-hidden");
      }, 560);
    }, READY_HOLD_MS);
  }

  function step(now) {
    if (state.loadingFinished) return;
    const elapsed = Math.max(0, now - startTime);
    const progress = Math.min(1, elapsed / DURATION);
    updateProgressUI(progress * 100);

    const msgIdx = Math.min(statusMessages.length - 1, Math.floor(elapsed / 750));
    if (msgIdx !== lastMsgIdx) {
      lastMsgIdx = msgIdx;
      els.loadingStatusText.textContent = statusMessages[msgIdx];
    }

    if (elapsed >= DURATION) {
      finishLoading();
    } else {
      requestAnimationFrame(step);
    }
  }

  requestAnimationFrame(step);

  // Timer independen tepat 3000ms agar durasi selalu presisi
  const safetyTimer = window.setTimeout(finishLoading, DURATION);
}

/* ==========================================================================
   FITUR 1: HIASI KUE SENDIRI (CANVAS + DRAG + EXPORT PNG)
   ========================================================================== */
const cakeConfig = {
  flavor: CAKE_FLAVORS[0],
  creamColor: CAKE_CREAM_COLORS[0],
  creamStyle: CAKE_CREAM_STYLES[0].id,
  cakeText: "Cian 20",
  items: [] // { kind: 'topping'|'decor', id, label, icon, nx, ny, scale }
};

const decorateState = {
  width: 320,
  height: 320,
  dpr: 1,
  draggingIdx: -1,
  dragOffsetX: 0,
  dragOffsetY: 0,
  lastTapTime: 0,
  lastTapIdx: -1
};

function playCakePopSound() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    if (!sfxAudioCtx) sfxAudioCtx = new AudioCtx();
    if (sfxAudioCtx.state === "suspended") sfxAudioCtx.resume();
    const now = sfxAudioCtx.currentTime;
    const osc = sfxAudioCtx.createOscillator();
    const gain = sfxAudioCtx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(640, now);
    osc.frequency.exponentialRampToValueAtTime(980, now + 0.08);
    gain.gain.setValueAtTime(0.18, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
    osc.connect(gain);
    gain.connect(sfxAudioCtx.destination);
    osc.start(now);
    osc.stop(now + 0.1);
  } catch {
    // Ignore audio errors
  }
}

function drawRoundedPath(ctx, x, y, w, h, r) {
  ctx.beginPath();
  if (typeof ctx.roundRect === "function") {
    ctx.roundRect(x, y, w, h, r);
  } else {
    ctx.rect(x, y, w, h);
  }
}

function drawCakeCreamLayer(ctx, x, y, w, h, creamColor, style, strokeColor) {
  ctx.save();
  ctx.fillStyle = creamColor.color;
  ctx.strokeStyle = strokeColor;
  ctx.lineWidth = 2;

  ctx.beginPath();
  ctx.moveTo(x, y + 10);
  ctx.quadraticCurveTo(x, y, x + 12, y);
  ctx.lineTo(x + w - 12, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + 10);

  if (style === "drip") {
    const drops = 6;
    const step = w / drops;
    for (let i = drops - 1; i >= 0; i -= 1) {
      const rx = x + i * step;
      const dripDepth = i % 2 === 0 ? h * 0.42 : h * 0.28;
      ctx.quadraticCurveTo(rx + step * 0.75, y + dripDepth + 8, rx + step * 0.5, y + dripDepth + 12);
      ctx.quadraticCurveTo(rx + step * 0.25, y + dripDepth + 8, rx, y + 18);
    }
  } else {
    const waves = 7;
    const step = w / waves;
    for (let i = waves - 1; i >= 0; i -= 1) {
      const rx = x + i * step;
      ctx.quadraticCurveTo(rx + step * 0.5, y + 28, rx, y + 16);
    }
  }

  ctx.closePath();
  ctx.fill();

  // Cream gloss highlight
  ctx.strokeStyle = creamColor.highlight;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(x + 16, y + 7);
  ctx.lineTo(x + w - 16, y + 7);
  ctx.stroke();
  ctx.restore();
}

function drawCustomCakeItem(ctx, item, cx, cy, unit) {
  ctx.save();
  ctx.translate(cx, cy);
  const s = unit * 0.085 * (item.scale || 1);

  switch (item.id) {
    case "diamond": {
      ctx.fillStyle = "#4A90E2";
      ctx.strokeStyle = "#1E3A5F";
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(-s * 0.55, -s * 0.45);
      ctx.lineTo(s * 0.55, -s * 0.45);
      ctx.lineTo(s * 0.85, -s * 0.08);
      ctx.lineTo(0, s * 0.85);
      ctx.lineTo(-s * 0.85, -s * 0.08);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#BDE0FE";
      ctx.beginPath();
      ctx.moveTo(-s * 0.55, -s * 0.45);
      ctx.lineTo(s * 0.55, -s * 0.45);
      ctx.lineTo(s * 0.85, -s * 0.08);
      ctx.lineTo(-s * 0.85, -s * 0.08);
      ctx.closePath();
      ctx.fill();
      break;
    }
    case "whale": {
      // Original tiny blue whale topper
      ctx.fillStyle = "#A2D2FF";
      ctx.strokeStyle = "#1E3A5F";
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.ellipse(0, 0, s * 0.85, s * 0.56, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#4A90E2";
      ctx.beginPath();
      ctx.moveTo(s * 0.72, 0);
      ctx.lineTo(s * 1.1, -s * 0.35);
      ctx.lineTo(s * 1.05, s * 0.3);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "#1E3A5F";
      ctx.beginPath();
      ctx.arc(-s * 0.28, -s * 0.08, s * 0.1, 0, Math.PI * 2);
      ctx.arc(s * 0.12, -s * 0.08, s * 0.1, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case "sprinkle": {
      const cols = ["#FF6B9D", "#4A90E2", "#FFD166", "#7BD389", "#FFFFFF"];
      for (let i = 0; i < 6; i += 1) {
        ctx.save();
        ctx.translate((i - 2.5) * s * 0.35, ((i % 2) - 0.5) * s * 0.45);
        ctx.rotate((i * 0.7) - 0.5);
        ctx.fillStyle = cols[i % cols.length];
        drawRoundedPath(ctx, -s * 0.25, -s * 0.08, s * 0.5, s * 0.16, 3);
        ctx.fill();
        ctx.restore();
      }
      break;
    }
    case "chocobar": {
      ctx.save();
      ctx.rotate(-0.22);
      ctx.fillStyle = "#5C3A28";
      ctx.strokeStyle = "#3B2216";
      ctx.lineWidth = 1.6;
      drawRoundedPath(ctx, -s * 0.65, -s * 0.4, s * 1.3, s * 0.8, 4);
      ctx.fill();
      ctx.stroke();
      ctx.strokeStyle = "#8D5B4C";
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.moveTo(0, -s * 0.4);
      ctx.lineTo(0, s * 0.4);
      ctx.moveTo(-s * 0.65, 0);
      ctx.lineTo(s * 0.65, 0);
      ctx.stroke();
      ctx.restore();
      break;
    }
    case "macaron": {
      ctx.fillStyle = "#A2D2FF";
      ctx.strokeStyle = "#1E3A5F";
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.ellipse(0, -s * 0.22, s * 0.68, s * 0.26, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#FFFFFF";
      ctx.fillRect(-s * 0.62, -s * 0.08, s * 1.24, s * 0.2);
      ctx.fillStyle = "#A2D2FF";
      ctx.beginPath();
      ctx.ellipse(0, s * 0.24, s * 0.68, s * 0.25, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      break;
    }
    case "marshmallow": {
      ctx.fillStyle = "#FFFFFF";
      ctx.strokeStyle = "#A2D2FF";
      ctx.lineWidth = 1.8;
      drawRoundedPath(ctx, -s * 0.52, -s * 0.45, s * 1.04, s * 0.9, s * 0.26);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#FF9EBB";
      ctx.beginPath();
      ctx.arc(-s * 0.18, s * 0.05, s * 0.08, 0, Math.PI * 2);
      ctx.arc(s * 0.18, s * 0.05, s * 0.08, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    default: {
      ctx.font = `${Math.round(s * 1.45)}px sans-serif`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(item.icon || "✨", 0, 2);
    }
  }
  ctx.restore();
}

function renderCustomCakeToCanvas(canvas, config, options = {}) {
  if (!canvas) return;
  const {
    width = 320,
    height = 320,
    dpr = 1,
    selectedIdx = -1,
    withExportFrame = false
  } = options;

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  ctx.save();
  ctx.scale(dpr, dpr);
  ctx.clearRect(0, 0, width, height);

  if (withExportFrame) {
    const grad = ctx.createLinearGradient(0, 0, 0, height);
    grad.addColorStop(0, "#E8F4FF");
    grad.addColorStop(0.55, "#BDE0FE");
    grad.addColorStop(1, "#A2D2FF");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);

    ctx.fillStyle = "rgba(255, 255, 255, 0.72)";
    drawRoundedPath(ctx, width * 0.06, height * 0.06, width * 0.88, height * 0.88, width * 0.05);
    ctx.fill();
  }

  const u = Math.min(width, height);
  const cx = width / 2;

  // Plate
  ctx.fillStyle = "#FFFFFF";
  ctx.strokeStyle = "#A2D2FF";
  ctx.lineWidth = Math.max(2, u * 0.01);
  ctx.beginPath();
  ctx.ellipse(cx, height * 0.86, u * 0.4, u * 0.055, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = "#E8F4FF";
  ctx.beginPath();
  ctx.ellipse(cx, height * 0.85, u * 0.33, u * 0.032, 0, 0, Math.PI * 2);
  ctx.fill();

  // Bottom Tier
  const bW = u * 0.64;
  const bH = u * 0.26;
  const bX = cx - bW / 2;
  const bY = height * 0.58;
  const bGrad = ctx.createLinearGradient(bX, bY, bX, bY + bH);
  bGrad.addColorStop(0, config.flavor.base);
  bGrad.addColorStop(1, config.flavor.shade);
  ctx.fillStyle = bGrad;
  ctx.strokeStyle = config.flavor.stroke;
  ctx.lineWidth = Math.max(2, u * 0.008);
  drawRoundedPath(ctx, bX, bY, bW, bH, u * 0.045);
  ctx.fill();
  ctx.stroke();

  drawCakeCreamLayer(ctx, bX, bY, bW, bH, config.creamColor, config.creamStyle, config.flavor.stroke);

  // Top Tier
  const tW = u * 0.44;
  const tH = u * 0.21;
  const tX = cx - tW / 2;
  const tY = height * 0.39;
  const tGrad = ctx.createLinearGradient(tX, tY, tX, tY + tH);
  tGrad.addColorStop(0, config.flavor.base);
  tGrad.addColorStop(1, config.flavor.shade);
  ctx.fillStyle = tGrad;
  ctx.strokeStyle = config.flavor.stroke;
  drawRoundedPath(ctx, tX, tY, tW, tH, u * 0.04);
  ctx.fill();
  ctx.stroke();

  drawCakeCreamLayer(ctx, tX, tY, tW, tH, config.creamColor, config.creamStyle, config.flavor.stroke);

  // Cake text plaque on bottom tier
  if (config.cakeText && config.cakeText.trim()) {
    ctx.save();
    ctx.font = `700 ${Math.round(u * 0.052)}px 'Poppins', 'Noto Sans KR', sans-serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    const textY = bY + bH * 0.68;
    const textW = Math.min(bW * 0.86, ctx.measureText(config.cakeText).width + u * 0.08);

    ctx.fillStyle = "rgba(255, 255, 255, 0.88)";
    ctx.strokeStyle = "#4A90E2";
    ctx.lineWidth = 1.6;
    drawRoundedPath(ctx, cx - textW / 2, textY - u * 0.045, textW, u * 0.09, u * 0.045);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = "#1E3A5F";
    ctx.fillText(config.cakeText.trim(), cx, textY + 1, bW * 0.82);
    ctx.restore();
  }

  // Placed toppings & decorations
  config.items.forEach((item, idx) => {
    const px = item.nx * width;
    const py = item.ny * height;
    drawCustomCakeItem(ctx, item, px, py, u);

    if (idx === selectedIdx) {
      ctx.save();
      ctx.strokeStyle = "#4A90E2";
      ctx.lineWidth = 2;
      ctx.setLineDash([4, 3]);
      ctx.beginPath();
      ctx.arc(px, py, u * 0.075, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }
  });

  if (withExportFrame) {
    ctx.fillStyle = "#1E3A5F";
    ctx.font = `600 ${Math.round(u * 0.032)}px 'Poppins', sans-serif`;
    ctx.textAlign = "center";
    ctx.fillText("Cian's Birthday Cake • 23.12.2026", cx, height * 0.965);
  }

  ctx.restore();
}

function resizeDecorateCanvas() {
  if (!els.decorateCanvasWrap || !els.decorateCanvas) return;
  const rect = els.decorateCanvasWrap.getBoundingClientRect();
  if (!rect.width || !rect.height) return;

  decorateState.width = rect.width;
  decorateState.height = rect.height;
  decorateState.dpr = Math.min(window.devicePixelRatio || 1, 2);

  els.decorateCanvas.width = Math.round(rect.width * decorateState.dpr);
  els.decorateCanvas.height = Math.round(rect.height * decorateState.dpr);
  redrawDecorateCanvas();
}

function redrawDecorateCanvas() {
  renderCustomCakeToCanvas(els.decorateCanvas, cakeConfig, {
    width: decorateState.width,
    height: decorateState.height,
    dpr: decorateState.dpr,
    selectedIdx: decorateState.draggingIdx
  });
}

function renderCakeResultCanvas() {
  if (!els.cakeResultCanvas) return;
  const rect = els.cakeResultCanvas.getBoundingClientRect();
  const size = rect.width || 280;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  els.cakeResultCanvas.width = Math.round(size * dpr);
  els.cakeResultCanvas.height = Math.round(size * dpr);
  renderCustomCakeToCanvas(els.cakeResultCanvas, cakeConfig, {
    width: size,
    height: size,
    dpr
  });
}

function addCakeItemAt(kind, spec, nx, ny) {
  cakeConfig.items.push({
    kind,
    id: spec.id,
    label: spec.label,
    icon: spec.icon,
    nx: nx ?? (0.34 + Math.random() * 0.32),
    ny: ny ?? (0.36 + Math.random() * 0.25),
    scale: 1
  });
  redrawDecorateCanvas();
  playCakePopSound();

  const rect = els.decorateCanvas.getBoundingClientRect();
  const last = cakeConfig.items[cakeConfig.items.length - 1];
  spawnTapSparkles(rect.left + last.nx * rect.width, rect.top + last.ny * rect.height, 6);
}

function buildDecorateControls() {
  // 1. Flavors
  els.paneFlavor.innerHTML = "";
  CAKE_FLAVORS.forEach((flv) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `dec-chip${cakeConfig.flavor.id === flv.id ? " active" : ""}`;
    btn.innerHTML = `<span class="dec-swatch" style="background:${flv.base}"></span>${flv.label}`;
    btn.addEventListener("click", () => {
      cakeConfig.flavor = flv;
      els.paneFlavor.querySelectorAll(".dec-chip").forEach((c) => c.classList.remove("active"));
      btn.classList.add("active");
      redrawDecorateCanvas();
      playCakePopSound();
    });
    els.paneFlavor.appendChild(btn);
  });

  // 2. Cream colors & styles
  els.paneCream.innerHTML = "";
  CAKE_CREAM_COLORS.forEach((cc) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `dec-chip${cakeConfig.creamColor.id === cc.id ? " active" : ""}`;
    btn.dataset.creamColor = cc.id;
    btn.innerHTML = `<span class="dec-swatch" style="background:${cc.color}"></span>${cc.label}`;
    btn.addEventListener("click", () => {
      cakeConfig.creamColor = cc;
      els.paneCream.querySelectorAll("[data-cream-color]").forEach((c) => c.classList.remove("active"));
      btn.classList.add("active");
      redrawDecorateCanvas();
      playCakePopSound();
    });
    els.paneCream.appendChild(btn);
  });

  const divider = document.createElement("div");
  divider.className = "dec-group-divider";
  els.paneCream.appendChild(divider);

  CAKE_CREAM_STYLES.forEach((st) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `dec-chip${cakeConfig.creamStyle === st.id ? " active" : ""}`;
    btn.dataset.creamStyle = st.id;
    btn.textContent = st.label;
    btn.addEventListener("click", () => {
      cakeConfig.creamStyle = st.id;
      els.paneCream.querySelectorAll("[data-cream-style]").forEach((c) => c.classList.remove("active"));
      btn.classList.add("active");
      redrawDecorateCanvas();
      playCakePopSound();
    });
    els.paneCream.appendChild(btn);
  });

  // 3. Toppings
  els.paneTopping.innerHTML = "";
  CAKE_TOPPINGS.forEach((tp) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "dec-chip";
    btn.textContent = `${tp.icon} ${tp.label}`;
    btn.addEventListener("click", () => addCakeItemAt("topping", tp));
    els.paneTopping.appendChild(btn);
  });

  // 4. Decorations
  els.paneDecor.innerHTML = "";
  CAKE_DECORS.forEach((dc) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "dec-chip";
    btn.textContent = `${dc.icon} ${dc.label}`;
    btn.addEventListener("click", () => addCakeItemAt("decor", dc));
    els.paneDecor.appendChild(btn);
  });

  // 5. Text presets + input
  els.textPresets.innerHTML = "";
  CAKE_TEXT_PRESETS.forEach((txt) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `dec-chip${cakeConfig.cakeText === txt ? " active" : ""}`;
    btn.textContent = txt;
    btn.addEventListener("click", () => {
      cakeConfig.cakeText = txt;
      els.inputCakeText.value = txt;
      els.textPresets.querySelectorAll(".dec-chip").forEach((c) => c.classList.remove("active"));
      btn.classList.add("active");
      redrawDecorateCanvas();
      playCakePopSound();
    });
    els.textPresets.appendChild(btn);
  });

  els.inputCakeText.value = cakeConfig.cakeText;
}

function randomizeCake() {
  cakeConfig.flavor = CAKE_FLAVORS[Math.floor(Math.random() * CAKE_FLAVORS.length)];
  cakeConfig.creamColor = CAKE_CREAM_COLORS[Math.floor(Math.random() * CAKE_CREAM_COLORS.length)];
  cakeConfig.creamStyle = CAKE_CREAM_STYLES[Math.floor(Math.random() * CAKE_CREAM_STYLES.length)].id;
  cakeConfig.cakeText = CAKE_TEXT_PRESETS[Math.floor(Math.random() * CAKE_TEXT_PRESETS.length)];

  const spots = [
    [0.37, 0.37],
    [0.50, 0.35],
    [0.63, 0.37],
    [0.30, 0.56],
    [0.70, 0.56],
    [0.50, 0.50]
  ];
  const pool = [...CAKE_TOPPINGS, ...CAKE_DECORS];
  cakeConfig.items = spots.map(([nx, ny]) => {
    const pick = pool[Math.floor(Math.random() * pool.length)];
    return { kind: "random", id: pick.id, label: pick.label, icon: pick.icon, nx, ny, scale: 1 };
  });

  buildDecorateControls();
  redrawDecorateCanvas();
  playCakePopSound();
}

function resetCakeDesign() {
  cakeConfig.flavor = CAKE_FLAVORS[0];
  cakeConfig.creamColor = CAKE_CREAM_COLORS[0];
  cakeConfig.creamStyle = CAKE_CREAM_STYLES[0].id;
  cakeConfig.cakeText = "";
  cakeConfig.items = [];
  buildDecorateControls();
  redrawDecorateCanvas();
}

function saveDecoratedCakePNG() {
  const exportCanvas = document.createElement("canvas");
  exportCanvas.width = 900;
  exportCanvas.height = 900;
  renderCustomCakeToCanvas(exportCanvas, cakeConfig, {
    width: 900,
    height: 900,
    dpr: 1,
    withExportFrame: true
  });

  const showToast = () => {
    els.cakeSaveToast.classList.remove("is-hidden");
    window.setTimeout(() => els.cakeSaveToast.classList.add("is-hidden"), 3000);
  };

  const openFallback = (url) => {
    const win = window.open(url, "_blank");
    if (!win) {
      els.cakeFallbackImg.src = url;
      els.cakeSaveFallback.classList.remove("is-hidden");
    }
  };

  try {
    exportCanvas.toBlob((blob) => {
      if (!blob) {
        openFallback(exportCanvas.toDataURL("image/png"));
        return;
      }
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "cians-birthday-cake.png";
      if (typeof a.download === "string") {
        document.body.appendChild(a);
        a.click();
        a.remove();
        showToast();
        window.setTimeout(() => URL.revokeObjectURL(url), 4000);
      } else {
        openFallback(url);
      }
    }, "image/png");
  } catch {
    try {
      openFallback(exportCanvas.toDataURL("image/png"));
    } catch {
      // Ignore if canvas export unavailable
    }
  }
}

function initCakeDecorator() {
  buildDecorateControls();
  resizeDecorateCanvas();

  window.addEventListener("resize", resizeDecorateCanvas);
  if ("ResizeObserver" in window && els.decorateCanvasWrap) {
    new ResizeObserver(resizeDecorateCanvas).observe(els.decorateCanvasWrap);
  }

  // Tab switching
  document.querySelectorAll(".dec-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = tab.dataset.tab;
      document.querySelectorAll(".dec-tab").forEach((t) => {
        t.classList.toggle("active", t === tab);
        t.setAttribute("aria-selected", String(t === tab));
      });
      document.querySelectorAll(".dec-panel-pane").forEach((pane) => {
        pane.classList.toggle("active", pane.dataset.pane === target);
      });
    });
  });

  els.inputCakeText.addEventListener("input", () => {
    cakeConfig.cakeText = els.inputCakeText.value.slice(0, 20);
    els.textPresets.querySelectorAll(".dec-chip").forEach((c) => c.classList.remove("active"));
    redrawDecorateCanvas();
  });

  els.btnCakeRandom.addEventListener("click", randomizeCake);
  els.btnCakeReset.addEventListener("click", resetCakeDesign);
  els.btnCakeSave.addEventListener("click", saveDecoratedCakePNG);
  els.cakeFallbackClose.addEventListener("click", () => els.cakeSaveFallback.classList.add("is-hidden"));
  els.cakeSaveFallback.addEventListener("click", (ev) => {
    if (ev.target === els.cakeSaveFallback) els.cakeSaveFallback.classList.add("is-hidden");
  });

  els.btnFinishDecorate.addEventListener("click", () => {
    showPage("cake");
  });

  // Drag & double-tap on cake canvas (supports Chrome Android touch + desktop mouse)
  const getCanvasNormPos = (clientX, clientY) => {
    const rect = els.decorateCanvas.getBoundingClientRect();
    return {
      nx: Math.max(0.08, Math.min(0.92, (clientX - rect.left) / rect.width)),
      ny: Math.max(0.12, Math.min(0.88, (clientY - rect.top) / rect.height)),
      rect
    };
  };

  const findHitItemIdx = (nx, ny) => {
    for (let i = cakeConfig.items.length - 1; i >= 0; i -= 1) {
      const it = cakeConfig.items[i];
      if (Math.hypot(it.nx - nx, it.ny - ny) <= 0.085) {
        return i;
      }
    }
    return -1;
  };

  const startDragAt = (clientX, clientY) => {
    const { nx, ny } = getCanvasNormPos(clientX, clientY);
    const hitIdx = findHitItemIdx(nx, ny);
    if (hitIdx === -1) return false;

    const now = performance.now();
    if (decorateState.lastTapIdx === hitIdx && now - decorateState.lastTapTime < 350) {
      cakeConfig.items.splice(hitIdx, 1);
      decorateState.draggingIdx = -1;
      decorateState.lastTapIdx = -1;
      redrawDecorateCanvas();
      playPopSound();
      return true;
    }

    decorateState.lastTapIdx = hitIdx;
    decorateState.lastTapTime = now;
    decorateState.draggingIdx = hitIdx;
    decorateState.dragOffsetX = cakeConfig.items[hitIdx].nx - nx;
    decorateState.dragOffsetY = cakeConfig.items[hitIdx].ny - ny;
    redrawDecorateCanvas();
    return true;
  };

  const moveDragAt = (clientX, clientY) => {
    if (decorateState.draggingIdx < 0) return;
    const { nx, ny } = getCanvasNormPos(clientX, clientY);
    const item = cakeConfig.items[decorateState.draggingIdx];
    if (!item) return;
    item.nx = Math.max(0.1, Math.min(0.9, nx + decorateState.dragOffsetX));
    item.ny = Math.max(0.14, Math.min(0.86, ny + decorateState.dragOffsetY));
    redrawDecorateCanvas();
  };

  const endDrag = () => {
    if (decorateState.draggingIdx >= 0) {
      decorateState.draggingIdx = -1;
      redrawDecorateCanvas();
    }
  };

  els.decorateCanvas.addEventListener("touchstart", (ev) => {
    if (ev.touches.length === 1) {
      const hit = startDragAt(ev.touches[0].clientX, ev.touches[0].clientY);
      if (hit) ev.preventDefault();
    }
  }, { passive: false });

  els.decorateCanvas.addEventListener("touchmove", (ev) => {
    if (decorateState.draggingIdx >= 0 && ev.touches.length === 1) {
      ev.preventDefault();
      moveDragAt(ev.touches[0].clientX, ev.touches[0].clientY);
    }
  }, { passive: false });

  els.decorateCanvas.addEventListener("touchend", endDrag, { passive: true });
  els.decorateCanvas.addEventListener("mousedown", (ev) => startDragAt(ev.clientX, ev.clientY));
  window.addEventListener("mousemove", (ev) => moveDragAt(ev.clientX, ev.clientY));
  window.addEventListener("mouseup", endDrag);
}

/* ==========================================================================
   FITUR 2: RAMALAN ULANG TAHUN (BOLA KRISTAL)
   ========================================================================== */
const fortuneState = {
  remainingIndices: [],
  usedCount: 0,
  maxReads: 3,
  isAnimating: false
};

function resetFortunePool() {
  fortuneState.remainingIndices = FORTUNE_MESSAGES.map((_, i) => i);
  fortuneState.usedCount = 0;
  fortuneState.isAnimating = false;
  els.fortuneText.textContent = "Sentuh bola kristal di atas untuk ramalan pertamamu ✨";
  els.fortuneRemaining.textContent = `Sisa kesempatan: ${fortuneState.maxReads} dari ${fortuneState.maxReads}`;
  els.fortuneTired.classList.add("is-hidden");
  els.btnFortuneAgain.classList.add("is-hidden");
  els.crystalBallBtn.disabled = false;
}

function triggerCrystalFortune() {
  if (fortuneState.isAnimating) return;
  if (fortuneState.usedCount >= fortuneState.maxReads || !fortuneState.remainingIndices.length) {
    els.fortuneTired.classList.remove("is-hidden");
    els.btnFortuneAgain.classList.add("is-hidden");
    return;
  }

  fortuneState.isAnimating = true;
  els.crystalBallBtn.classList.add("is-reading");
  playCakePopSound();

  const rect = els.crystalBall.getBoundingClientRect();
  spawnTapSparkles(rect.left + rect.width / 2, rect.top + rect.height / 2, 10);

  window.setTimeout(() => {
    els.crystalBallBtn.classList.remove("is-reading");

    const randPos = Math.floor(Math.random() * fortuneState.remainingIndices.length);
    const chosenIdx = fortuneState.remainingIndices.splice(randPos, 1)[0];
    const message = FORTUNE_MESSAGES[chosenIdx];

    fortuneState.usedCount += 1;
    const left = fortuneState.maxReads - fortuneState.usedCount;

    els.fortuneText.classList.remove("is-revealing");
    void els.fortuneText.offsetWidth;
    els.fortuneText.textContent = message;
    els.fortuneText.classList.add("is-revealing");

    els.fortuneRemaining.textContent = `Sisa kesempatan: ${left} dari ${fortuneState.maxReads}`;
    spawnDiamondRain(12);

    if (left > 0) {
      els.btnFortuneAgain.classList.remove("is-hidden");
    } else {
      els.btnFortuneAgain.classList.add("is-hidden");
      els.fortuneTired.classList.remove("is-hidden");
      els.crystalBallBtn.disabled = true;
    }

    fortuneState.isAnimating = false;
  }, REDUCED_MOTION ? 120 : 720);
}

function initFortuneTeller() {
  resetFortunePool();
  els.crystalBallBtn.addEventListener("click", triggerCrystalFortune);
  els.btnFortuneAgain.addEventListener("click", triggerCrystalFortune);
  els.btnToMinigame.addEventListener("click", () => {
    showPage("minigame");
  });
}

/* ==========================================================================
   PAGE 4 & 5: LETTER REVEAL, TYPEWRITER, EHEM DOTS, & CLOSING HUGS
   ========================================================================== */
let letterObserver = null;

function runTypewriter() {
  if (state.typewriterDone) return;
  const fullText = els.typewriterP.dataset.fulltext || "";
  const chars = Array.from(fullText); // Keep surrogate-pair emojis intact

  if (REDUCED_MOTION) {
    els.typewriterP.textContent = fullText;
    state.typewriterDone = true;
    return;
  }

  els.typewriterP.textContent = "";
  els.typewriterP.classList.add("is-typing");

  let index = 0;
  function tick() {
    if (index < chars.length) {
      els.typewriterP.textContent += chars[index];
      index += 1;
      window.setTimeout(tick, 45);
    } else {
      els.typewriterP.classList.remove("is-typing");
      state.typewriterDone = true;
    }
  }

  tick();
}

function animateEhemDots() {
  if (state.ehemAnimated) return;
  state.ehemAnimated = true;

  const totalDots = (els.ehemP.dataset.dots || "...................").length;

  if (REDUCED_MOTION) {
    els.ehemDots.textContent = ".".repeat(totalDots);
    return;
  }

  els.ehemDots.textContent = "";
  let count = 0;

  function addDot() {
    if (count < totalDots) {
      els.ehemDots.textContent += ".";
      count += 1;
      window.setTimeout(addDot, 75);
    }
  }

  window.setTimeout(addDot, 220);
}

let galleriesObserver = null;

function startGalleriesExperience() {
  if (galleriesObserver) {
    galleriesObserver.disconnect();
  }

  const targets = [els.sectionKita, els.sectionTreasure].filter(Boolean);
  if (!("IntersectionObserver" in window) || REDUCED_MOTION) {
    targets.forEach((t) => t.classList.add("is-visible"));
    return;
  }

  galleriesObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");

        if (entry.target === els.sectionKita) {
          updateProgressDots("kita");
        } else if (entry.target === els.sectionTreasure) {
          updateProgressDots("treasure");
          if (!state.treasureRainShown) {
            state.treasureRainShown = true;
            spawnDiamondRain(24);
          }
        }
      });
    },
    { threshold: 0.08, rootMargin: "0px 0px -20px 0px" }
  );

  targets.forEach((t) => galleriesObserver.observe(t));
}

function startLetterExperience() {
  runTypewriter();

  if (letterObserver) {
    letterObserver.disconnect();
  }

  const letterItems = Array.from(document.querySelectorAll("#page-letter .reveal-p"));

  if (!("IntersectionObserver" in window) || REDUCED_MOTION) {
    letterItems.forEach((item) => item.classList.add("is-visible"));
    animateEhemDots();
    return;
  }

  letterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        entry.target.classList.add("is-visible");

        if (entry.target === els.ehemP) {
          animateEhemDots();
        }

        if (entry.target === els.letterPaper) {
          updateProgressDots("letter");
        } else if (entry.target === els.sectionClosing) {
          updateProgressDots("closing");
        }
      });
    },
    { threshold: 0.16, rootMargin: "0px 0px -30px 0px" }
  );

  letterItems.forEach((item) => {
    letterObserver.observe(item);
  });
  if (els.letterPaper) {
    letterObserver.observe(els.letterPaper);
  }
}

function spawnHugHeartsFromButton(buttonEl) {
  if (REDUCED_MOTION) return;

  const rect = buttonEl.getBoundingClientRect();
  const centerX = rect.left + rect.width / 2;
  const centerY = rect.top + rect.height / 2;
  const hearts = ["💙", "🤍", "🫂", "🩵", "✨"];

  for (let i = 0; i < 12; i += 1) {
    const heart = document.createElement("span");
    heart.className = "hug-burst-heart";
    heart.textContent = hearts[i % hearts.length];
    heart.style.left = `${centerX}px`;
    heart.style.top = `${centerY}px`;
    heart.style.setProperty("--hx", `${Math.round((Math.random() - 0.5) * 180)}px`);
    heart.style.setProperty("--hy", `${Math.round(-60 - Math.random() * 110)}px`);
    heart.style.setProperty("--hrot", `${Math.round((Math.random() - 0.5) * 60)}deg`);
    document.body.appendChild(heart);
    heart.addEventListener("animationend", () => heart.remove(), { once: true });
  }
}

function resetExperienceToOpening() {
  state.envelopeOpened = false;
  state.candlesBlown = false;
  state.ehemAnimated = false;
  state.typewriterDone = false;
  state.treasureRainShown = false;

  els.envelopeScene.classList.remove("is-open");
  els.openingHelper.textContent = "Ketuk amplop birunya ya ✨";

  els.cakeStage.classList.remove("is-blown");
  els.cakeControls.classList.remove("is-hidden");
  els.cakeCelebration.classList.add("is-hidden");
  els.micStatus.classList.add("is-hidden");
  els.micMeterFill.style.width = "0%";

  els.ehemDots.textContent = "";
  els.revealItems.forEach((item) => item.classList.remove("is-visible"));
  document.querySelectorAll(".photocard-item.is-flipped").forEach((c) => c.classList.remove("is-flipped"));
  if (els.couponCard) els.couponCard.classList.remove("is-flipped");
  resetMiniGameToGuide();
  resetFortunePool();

  if (state.musicAvailable && !state.userPausedMusic && !els.bgMusic.paused) {
    rampAudioVolume(0.55, 800);
  }

  showPage("opening");
}

function initClosing() {
  els.btnHug.addEventListener("click", (ev) => {
    ev.stopPropagation();
    state.hugCount += 1;
    els.hugCount.textContent = String(state.hugCount);
    spawnHugHeartsFromButton(els.btnHug);
  });

  els.btnCelebrate.addEventListener("click", () => {
    launchConfetti({ particleCount: 110, spread: 95, origin: { y: 0.65 } });
    spawnBalloons(10);
  });

  els.btnRestart.addEventListener("click", resetExperienceToOpening);
}

/* ==========================================================================
   FITUR 1: GALERI FOTO ("KITA BERDUA" & "TREASURE CORNER") + LIGHTBOX
   ========================================================================== */
function spawnDiamondRain(count = 24) {
  if (REDUCED_MOTION || !els.diamondRainLayer) return;

  const icons = ["💎", "🩵", "✨", "💙"];
  for (let i = 0; i < count; i += 1) {
    window.setTimeout(() => {
      const drop = document.createElement("span");
      drop.className = "diamond-drop";
      drop.textContent = icons[i % icons.length];
      drop.style.left = `${(Math.random() * 94 + 2).toFixed(1)}%`;
      drop.style.setProperty("--fall-dur", `${(Math.random() * 1.4 + 2.2).toFixed(2)}s`);
      els.diamondRainLayer.appendChild(drop);
      drop.addEventListener("animationend", () => drop.remove(), { once: true });
    }, i * 85);
  }
}

const lightboxState = {
  items: [],
  index: 0,
  touchStartX: 0
};

function renderLightboxItem() {
  const item = lightboxState.items[lightboxState.index];
  if (!item) return;
  els.lightboxImg.src = item.src;
  els.lightboxImg.alt = item.text;
  els.lightboxCaption.textContent = item.text;
  els.lightboxCounter.textContent = `${lightboxState.index + 1} / ${lightboxState.items.length}`;
}

function openLightbox(items, startIndex) {
  lightboxState.items = items;
  lightboxState.index = startIndex;
  renderLightboxItem();
  els.lightboxModal.classList.remove("is-hidden");
  document.body.style.overflow = "hidden";
}

function closeLightbox() {
  els.lightboxModal.classList.add("is-hidden");
  document.body.style.overflow = "";
}

function shiftLightbox(delta) {
  if (!lightboxState.items.length) return;
  const len = lightboxState.items.length;
  lightboxState.index = (lightboxState.index + delta + len) % len;
  renderLightboxItem();
}

function initLightbox() {
  els.lightboxClose.addEventListener("click", closeLightbox);
  els.lightboxPrev.addEventListener("click", () => shiftLightbox(-1));
  els.lightboxNext.addEventListener("click", () => shiftLightbox(1));

  els.lightboxModal.addEventListener("click", (ev) => {
    if (ev.target === els.lightboxModal) closeLightbox();
  });

  els.lightboxFigure.addEventListener("touchstart", (ev) => {
    if (ev.touches.length === 1) {
      lightboxState.touchStartX = ev.touches[0].clientX;
    }
  }, { passive: true });

  els.lightboxFigure.addEventListener("touchend", (ev) => {
    if (!ev.changedTouches.length) return;
    const dx = ev.changedTouches[0].clientX - lightboxState.touchStartX;
    if (Math.abs(dx) > 45) {
      shiftLightbox(dx < 0 ? 1 : -1);
    }
  }, { passive: true });

  document.addEventListener("keydown", (ev) => {
    if (els.lightboxModal.classList.contains("is-hidden")) return;
    if (ev.key === "Escape") closeLightbox();
    if (ev.key === "ArrowLeft") shiftLightbox(-1);
    if (ev.key === "ArrowRight") shiftLightbox(1);
  });
}

function setupCarouselDots(trackEl, dotsEl, count) {
  dotsEl.innerHTML = "";
  const dots = [];
  for (let i = 0; i < count; i += 1) {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = `carousel-dot${i === 0 ? " active" : ""}`;
    dot.setAttribute("aria-label", `Lihat foto ke-${i + 1}`);
    dot.addEventListener("click", () => {
      const child = trackEl.children[i];
      if (child) {
        child.scrollIntoView({ behavior: REDUCED_MOTION ? "auto" : "smooth", inline: "center", block: "nearest" });
      }
    });
    dotsEl.appendChild(dot);
    dots.push(dot);
  }

  let scrollTimer = null;
  trackEl.addEventListener("scroll", () => {
    window.clearTimeout(scrollTimer);
    scrollTimer = window.setTimeout(() => {
      const trackCenter = trackEl.scrollLeft + trackEl.clientWidth / 2;
      let closestIdx = 0;
      let minDist = Infinity;
      Array.from(trackEl.children).forEach((child, idx) => {
        const childCenter = child.offsetLeft + child.offsetWidth / 2;
        const dist = Math.abs(childCenter - trackCenter);
        if (dist < minDist) {
          minDist = dist;
          closestIdx = idx;
        }
      });
      dots.forEach((d, idx) => d.classList.toggle("active", idx === closestIdx));
    }, 60);
  }, { passive: true });
}

function initGalleries() {
  const kitaLightboxItems = KITA_PHOTOS.map((item) => ({
    src: encodeURI(`Foto Kita/${item.file}`),
    text: item.caption
  }));

  const kitaFrag = document.createDocumentFragment();
  KITA_PHOTOS.forEach((item, idx) => {
    const card = document.createElement("article");
    card.className = "polaroid-card";
    card.tabIndex = 0;
    card.setAttribute("role", "button");
    card.setAttribute("aria-label", `Perbesar foto: ${item.caption}`);
    const tilt = ((idx % 2 === 0 ? -1 : 1) * (1.2 + (idx % 3) * 0.9)).toFixed(1);
    const tapeTilt = ((idx % 2 === 0 ? 1 : -1) * (1.5 + (idx % 3))).toFixed(1);
    card.style.setProperty("--tilt", `${tilt}deg`);
    card.style.setProperty("--tape-tilt", `${tapeTilt}deg`);

    const tape = document.createElement("span");
    tape.className = "polaroid-tape";
    tape.setAttribute("aria-hidden", "true");

    const frame = document.createElement("div");
    frame.className = "polaroid-frame";

    const img = document.createElement("img");
    img.className = "polaroid-img";
    img.src = encodeURI(`Foto Kita/${item.file}`);
    img.alt = item.caption;
    img.loading = "lazy";
    frame.appendChild(img);

    const cap = document.createElement("p");
    cap.className = "polaroid-caption";
    cap.textContent = item.caption;

    card.append(tape, frame, cap);

    const open = () => openLightbox(kitaLightboxItems, idx);
    card.addEventListener("click", open);
    card.addEventListener("keydown", (ev) => {
      if (ev.key === "Enter" || ev.key === " ") {
        ev.preventDefault();
        open();
      }
    });

    kitaFrag.appendChild(card);
  });
  els.kitaGallery.appendChild(kitaFrag);
  setupCarouselDots(els.kitaGallery, els.kitaDots, KITA_PHOTOS.length);

  const treasureLightboxItems = TREASURE_PHOTOS.map((item) => ({
    src: encodeURI(`Foto Treasure/${item.file}`),
    text: item.backMessage
  }));

  const treasureFrag = document.createDocumentFragment();
  TREASURE_PHOTOS.forEach((item, idx) => {
    const wrapper = document.createElement("div");
    wrapper.className = "photocard-item";

    const inner = document.createElement("div");
    inner.className = "photocard-inner";
    inner.tabIndex = 0;
    inner.setAttribute("role", "button");
    inner.setAttribute("aria-label", `Photocard Treasure ke-${idx + 1}, ketuk untuk membalik`);

    const front = document.createElement("div");
    front.className = "photocard-face photocard-front";

    const photoWrap = document.createElement("div");
    photoWrap.className = "photocard-photo-wrap";

    const img = document.createElement("img");
    img.className = "photocard-img";
    img.src = encodeURI(`Foto Treasure/${item.file}`);
    img.alt = `Treasure photocard ${idx + 1}`;
    img.loading = "lazy";

    const diamond = document.createElement("span");
    diamond.className = "photocard-diamond";
    diamond.setAttribute("aria-hidden", "true");
    diamond.textContent = "💎";

    const zoomBtn = document.createElement("button");
    zoomBtn.type = "button";
    zoomBtn.className = "photocard-zoom-btn";
    zoomBtn.setAttribute("aria-label", `Perbesar foto Treasure ke-${idx + 1}`);
    zoomBtn.textContent = "perbesar 🔍";
    zoomBtn.addEventListener("click", (ev) => {
      ev.stopPropagation();
      openLightbox(treasureLightboxItems, idx);
    });

    photoWrap.append(img, diamond, zoomBtn);
    front.appendChild(photoWrap);

    const back = document.createElement("div");
    back.className = "photocard-face photocard-back";

    const backGem = document.createElement("span");
    backGem.className = "photocard-back-diamond";
    backGem.setAttribute("aria-hidden", "true");
    backGem.textContent = "💎";

    const backMsg = document.createElement("p");
    backMsg.className = "photocard-back-msg";
    backMsg.textContent = item.backMessage;

    const backTip = document.createElement("span");
    backTip.className = "photocard-back-tip";
    backTip.textContent = "Tap untuk balik ↺";

    back.append(backGem, backMsg, backTip);
    inner.append(front, back);
    wrapper.appendChild(inner);

    const toggleFlip = () => wrapper.classList.toggle("is-flipped");
    inner.addEventListener("click", toggleFlip);
    inner.addEventListener("keydown", (ev) => {
      if (ev.key === "Enter" || ev.key === " ") {
        ev.preventDefault();
        toggleFlip();
      }
    });

    treasureFrag.appendChild(wrapper);
  });
  els.treasureGallery.appendChild(treasureFrag);
  setupCarouselDots(els.treasureGallery, els.treasureDots, TREASURE_PHOTOS.length);

  if (els.btnToLetter) {
    els.btnToLetter.addEventListener("click", () => {
      showPage("letter");
    });
  }
}

/* ==========================================================================
   FITUR 2: MINI GAME "TANGKAP BERLIAN 💎"
   ========================================================================== */
const game = {
  status: "idle", // idle | countdown | running | paused | ended
  width: 340,
  height: 425,
  dpr: 1,
  score: 0,
  highScore: 0,
  timeLeft: GAME_DURATION_SECONDS,
  elapsed: 0,
  lastTs: 0,
  spawnTimer: 0,
  rafId: null,
  countdownTimer: null,
  playerX: 170,
  playerWidth: 74,
  keys: { left: false, right: false },
  frownUntil: 0,
  items: [],
  popups: [],
  sparkles: []
};

function readHighScore() {
  try {
    const val = parseInt(localStorage.getItem(GAME_HIGHSCORE_KEY) || "0", 10);
    return Number.isFinite(val) && val > 0 ? val : 0;
  } catch {
    return 0;
  }
}

function saveHighScore(val) {
  try {
    localStorage.setItem(GAME_HIGHSCORE_KEY, String(val));
  } catch {
    // Ignore storage errors
  }
}

function playCatchTing(isPenalty = false) {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    if (!sfxAudioCtx) {
      sfxAudioCtx = new AudioCtx();
    }
    if (sfxAudioCtx.state === "suspended") {
      sfxAudioCtx.resume();
    }
    const now = sfxAudioCtx.currentTime;
    const osc = sfxAudioCtx.createOscillator();
    const gain = sfxAudioCtx.createGain();

    if (isPenalty) {
      osc.type = "triangle";
      osc.frequency.setValueAtTime(220, now);
      osc.frequency.exponentialRampToValueAtTime(125, now + 0.16);
      gain.gain.setValueAtTime(0.18, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.17);
      osc.connect(gain);
      gain.connect(sfxAudioCtx.destination);
      osc.start(now);
      osc.stop(now + 0.18);
    } else {
      osc.type = "sine";
      osc.frequency.setValueAtTime(880, now);
      osc.frequency.exponentialRampToValueAtTime(1320, now + 0.1);
      gain.gain.setValueAtTime(0.16, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
      osc.connect(gain);
      gain.connect(sfxAudioCtx.destination);
      osc.start(now);
      osc.stop(now + 0.15);
    }
  } catch {
    // Ignore audio errors
  }
}

function resizeGameCanvas() {
  if (!els.gameCanvasWrap || !els.gameCanvas) return;
  const rect = els.gameCanvasWrap.getBoundingClientRect();
  if (!rect.width || !rect.height) return;

  const prevW = game.width || rect.width;
  game.width = rect.width;
  game.height = rect.height;
  game.dpr = Math.min(window.devicePixelRatio || 1, 2);

  els.gameCanvas.width = Math.round(game.width * game.dpr);
  els.gameCanvas.height = Math.round(game.height * game.dpr);

  game.playerWidth = Math.max(66, Math.min(86, game.width * 0.2));
  game.playerX = Math.max(
    game.playerWidth / 2,
    Math.min(game.width - game.playerWidth / 2, (game.playerX / prevW) * game.width)
  );
  drawGameFrame();
}

function pickFallingType() {
  const r = Math.random();
  if (r < 0.38) return { icon: "💎", kind: "diamond", points: 10, bonusTime: 0, label: "+10", color: "#1565C0" };
  if (r < 0.70) return { icon: "💙", kind: "heart", points: 5, bonusTime: 0, label: "+5", color: "#2D7DD2" };
  if (r < 0.80) return { icon: "🎂", kind: "cake", points: 15, bonusTime: 0, label: "+15!", color: "#E67E22" };
  if (r < 0.88) return { icon: "⭐", kind: "star", points: 0, bonusTime: 3, label: "+3d!", color: "#D48806" };
  return { icon: "🌧️", kind: "cloud", points: -10, bonusTime: 0, label: "-10", color: "#C23B5A" };
}

function spawnFallingItem() {
  const spec = pickFallingType();
  const margin = 26;
  const speedScale = 1 + (game.elapsed / GAME_DURATION_SECONDS) * 0.75;
  game.items.push({
    ...spec,
    x: margin + Math.random() * Math.max(40, game.width - margin * 2),
    y: -24,
    speed: (125 + Math.random() * 55) * speedScale,
    swayPhase: Math.random() * Math.PI * 2
  });
}

function drawMascotWithBasket(ctx, x, y, w, isFrown) {
  ctx.save();
  ctx.translate(x, y);

  // Basket above whale head/fins
  const bw = w * 0.86;
  const bh = 20;
  ctx.fillStyle = "#E8F4FF";
  ctx.strokeStyle = "#1E3A5F";
  ctx.lineWidth = 2;
  ctx.beginPath();
  if (typeof ctx.roundRect === "function") {
    ctx.roundRect(-bw / 2, -26, bw, bh, 7);
  } else {
    ctx.rect(-bw / 2, -26, bw, bh);
  }
  ctx.fill();
  ctx.stroke();

  // Basket weave stripes
  ctx.strokeStyle = "#4A90E2";
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(-bw * 0.25, -26);
  ctx.lineTo(-bw * 0.2, -6);
  ctx.moveTo(0, -26);
  ctx.lineTo(0, -6);
  ctx.moveTo(bw * 0.25, -26);
  ctx.lineTo(bw * 0.2, -6);
  ctx.stroke();

  // Cute Little Blue Whale Body
  ctx.fillStyle = "#A2D2FF";
  ctx.strokeStyle = "#1E3A5F";
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.ellipse(0, 8, w * 0.38, 18, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Whale Tail
  ctx.fillStyle = "#4A90E2";
  ctx.beginPath();
  ctx.moveTo(w * 0.34, 8);
  ctx.quadraticCurveTo(w * 0.5, -2, w * 0.52, -7);
  ctx.quadraticCurveTo(w * 0.44, 6, w * 0.5, 16);
  ctx.quadraticCurveTo(w * 0.4, 12, w * 0.34, 8);
  ctx.fill();

  // Blush
  ctx.fillStyle = "rgba(255, 158, 187, 0.7)";
  ctx.beginPath();
  ctx.ellipse(-14, 10, 4, 2.5, 0, 0, Math.PI * 2);
  ctx.ellipse(12, 10, 4, 2.5, 0, 0, Math.PI * 2);
  ctx.fill();

  // Eyes & Mouth
  ctx.strokeStyle = "#1E3A5F";
  ctx.fillStyle = "#1E3A5F";
  ctx.lineWidth = 2;
  if (isFrown) {
    // Sad X / slanted eyes
    ctx.beginPath();
    ctx.moveTo(-12, 2);
    ctx.lineTo(-6, 6);
    ctx.moveTo(10, 2);
    ctx.lineTo(4, 6);
    ctx.stroke();
    // Frown mouth
    ctx.beginPath();
    ctx.arc(-1, 16, 4.5, Math.PI * 1.15, Math.PI * 1.85);
    ctx.stroke();
  } else {
    ctx.beginPath();
    ctx.arc(-9, 4, 2.6, 0, Math.PI * 2);
    ctx.arc(7, 4, 2.6, 0, Math.PI * 2);
    ctx.fill();
    // Happy smile
    ctx.beginPath();
    ctx.arc(-1, 8, 4.5, 0.15 * Math.PI, 0.85 * Math.PI);
    ctx.stroke();
  }

  ctx.restore();
}

function drawGameFrame() {
  const ctx = els.gameCanvas?.getContext("2d");
  if (!ctx) return;

  ctx.save();
  ctx.scale(game.dpr, game.dpr);
  ctx.clearRect(0, 0, game.width, game.height);

  // Soft background clouds on canvas
  ctx.fillStyle = "rgba(255, 255, 255, 0.48)";
  ctx.beginPath();
  ctx.arc(58, 62, 24, 0, Math.PI * 2);
  ctx.arc(82, 58, 28, 0, Math.PI * 2);
  ctx.arc(108, 64, 21, 0, Math.PI * 2);
  ctx.fill();

  ctx.beginPath();
  ctx.arc(game.width - 96, 118, 22, 0, Math.PI * 2);
  ctx.arc(game.width - 70, 112, 27, 0, Math.PI * 2);
  ctx.arc(game.width - 46, 118, 20, 0, Math.PI * 2);
  ctx.fill();

  // Falling items
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = "28px sans-serif";
  for (const item of game.items) {
    ctx.fillText(item.icon, item.x, item.y);
  }

  // Catch sparkles
  for (const sp of game.sparkles) {
    ctx.save();
    ctx.globalAlpha = Math.max(0, sp.alpha);
    ctx.fillStyle = sp.color;
    ctx.beginPath();
    ctx.arc(sp.x, sp.y, sp.r, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Mascot + Basket
  const playerY = game.height - 36;
  const isFrown = performance.now() < game.frownUntil;
  drawMascotWithBasket(ctx, game.playerX, playerY, game.playerWidth, isFrown);

  // Floating score popups
  ctx.font = "700 16px Poppins, sans-serif";
  for (const pop of game.popups) {
    ctx.save();
    ctx.globalAlpha = Math.max(0, pop.alpha);
    ctx.fillStyle = pop.color;
    ctx.fillText(pop.text, pop.x, pop.y);
    ctx.restore();
  }

  ctx.restore();
}

function updateGameHud() {
  els.gameScore.textContent = String(game.score);
  els.gameTimer.textContent = String(Math.max(0, Math.ceil(game.timeLeft)));
  els.gameHighscore.textContent = String(game.highScore);
}

function renderKoreanCardLines() {
  if (els.koreanFrontLines) {
    els.koreanFrontLines.innerHTML = "";
    KOREAN_CARD_FRONT_LINES.forEach((line, idx) => {
      const span = document.createElement("span");
      span.className = "kr-line";
      span.style.setProperty("--kr-delay", `${(idx * 0.16).toFixed(2)}s`);
      span.textContent = line;
      els.koreanFrontLines.appendChild(span);
    });
  }

  if (els.koreanBackLines) {
    els.koreanBackLines.innerHTML = "";
    KOREAN_CARD_BACK_LINES.forEach((line) => {
      const span = document.createElement("span");
      span.textContent = line;
      els.koreanBackLines.appendChild(span);
    });
  }
}

function endMiniGame() {
  game.status = "ended";
  if (game.rafId) {
    cancelAnimationFrame(game.rafId);
    game.rafId = null;
  }

  if (game.score > game.highScore) {
    game.highScore = game.score;
    saveHighScore(game.highScore);
  }
  updateGameHud();

  els.gameFinalScore.textContent = String(game.score);
  els.couponCard.classList.remove("is-flipped");

  if (game.score >= GAME_TARGET_SCORE) {
    renderKoreanCardLines();
    els.gameResultWin.classList.remove("is-hidden");
    els.gameResultLose.classList.add("is-hidden");
    launchConfetti({ particleCount: 110, spread: 95, origin: { y: 0.62 } });
    spawnDiamondRain(28);
  } else {
    els.gameResultWin.classList.add("is-hidden");
    els.gameResultLose.classList.remove("is-hidden");
    const msg = GAME_LOSE_MESSAGES[Math.floor(Math.random() * GAME_LOSE_MESSAGES.length)];
    els.gameLoseMsg.textContent = msg;
  }

  els.gameEndOverlay.classList.remove("is-hidden");
}

function gameTick(ts) {
  if (game.status !== "running") return;

  if (!game.lastTs) game.lastTs = ts;
  const dt = Math.min(0.05, (ts - game.lastTs) / 1000);
  game.lastTs = ts;

  game.elapsed += dt;
  game.timeLeft -= dt;

  if (game.timeLeft <= 0) {
    game.timeLeft = 0;
    updateGameHud();
    endMiniGame();
    return;
  }

  // Keyboard movement
  const moveSpeed = 340;
  if (game.keys.left) game.playerX -= moveSpeed * dt;
  if (game.keys.right) game.playerX += moveSpeed * dt;
  const halfW = game.playerWidth / 2;
  game.playerX = Math.max(halfW, Math.min(game.width - halfW, game.playerX));

  // Spawn items
  const spawnInterval = Math.max(0.36, 0.72 - (game.elapsed / GAME_DURATION_SECONDS) * 0.28);
  game.spawnTimer += dt;
  if (game.spawnTimer >= spawnInterval) {
    game.spawnTimer = 0;
    spawnFallingItem();
  }

  // Update items & check catch collision with basket
  const catchTop = game.height - 68;
  const catchBottom = game.height - 34;
  const catchHalfW = game.playerWidth * 0.5;

  for (let i = game.items.length - 1; i >= 0; i -= 1) {
    const it = game.items[i];
    it.y += it.speed * dt;
    it.x += Math.sin(game.elapsed * 2.4 + it.swayPhase) * 18 * dt;

    const hitY = it.y >= catchTop && it.y <= catchBottom;
    const hitX = Math.abs(it.x - game.playerX) <= catchHalfW;

    if (hitY && hitX) {
      if (it.kind === "cloud") {
        game.score = Math.max(0, game.score + it.points);
        game.frownUntil = performance.now() + 700;
        playCatchTing(true);
      } else {
        game.score += it.points;
        if (it.bonusTime) {
          game.timeLeft += it.bonusTime;
        }
        playCatchTing(false);
      }

      game.popups.push({
        x: it.x,
        y: catchTop - 6,
        text: it.label,
        color: it.color,
        alpha: 1
      });

      for (let s = 0; s < 7; s += 1) {
        const ang = (Math.PI * 2 * s) / 7;
        game.sparkles.push({
          x: it.x,
          y: catchTop,
          vx: Math.cos(ang) * (40 + Math.random() * 45),
          vy: Math.sin(ang) * (40 + Math.random() * 45),
          r: 3 + Math.random() * 2,
          color: it.kind === "cloud" ? "#6C7A89" : "#FFFFFF",
          alpha: 1
        });
      }

      game.items.splice(i, 1);
      continue;
    }

    if (it.y > game.height + 30) {
      game.items.splice(i, 1);
    }
  }

  for (let i = game.popups.length - 1; i >= 0; i -= 1) {
    const pop = game.popups[i];
    pop.y -= 36 * dt;
    pop.alpha -= 1.4 * dt;
    if (pop.alpha <= 0) game.popups.splice(i, 1);
  }

  for (let i = game.sparkles.length - 1; i >= 0; i -= 1) {
    const sp = game.sparkles[i];
    sp.x += sp.vx * dt;
    sp.y += sp.vy * dt;
    sp.alpha -= 2.1 * dt;
    if (sp.alpha <= 0) game.sparkles.splice(i, 1);
  }

  updateGameHud();
  drawGameFrame();
  game.rafId = requestAnimationFrame(gameTick);
}

function beginGameRun() {
  game.status = "running";
  game.score = 0;
  game.timeLeft = GAME_DURATION_SECONDS;
  game.elapsed = 0;
  game.spawnTimer = 0.25;
  game.items = [];
  game.popups = [];
  game.sparkles = [];
  game.frownUntil = 0;
  game.lastTs = 0;

  resizeGameCanvas();
  updateGameHud();
  game.rafId = requestAnimationFrame(gameTick);
}

function startCountdownAndPlay() {
  if (game.status === "countdown" || game.status === "running") return;

  if (game.countdownTimer) {
    clearTimeout(game.countdownTimer);
  }

  els.gameStartOverlay.classList.add("is-hidden");
  els.gameEndOverlay.classList.add("is-hidden");
  els.gamePauseOverlay.classList.add("is-hidden");
  els.gameCountdownOverlay.classList.remove("is-hidden");

  game.status = "countdown";
  const steps = ["3", "2", "1", "Mulai! 💎"];
  let idx = 0;

  function nextStep() {
    if (idx < steps.length) {
      els.gameCountdownNum.textContent = steps[idx];
      idx += 1;
      game.countdownTimer = window.setTimeout(nextStep, REDUCED_MOTION ? 220 : 650);
    } else {
      els.gameCountdownOverlay.classList.add("is-hidden");
      beginGameRun();
    }
  }

  nextStep();
}

function pauseMiniGame() {
  if (game.status !== "running") return;
  game.status = "paused";
  if (game.rafId) {
    cancelAnimationFrame(game.rafId);
    game.rafId = null;
  }
  els.gamePauseOverlay.classList.remove("is-hidden");
}

function resumeMiniGame() {
  if (game.status !== "paused") return;
  els.gamePauseOverlay.classList.add("is-hidden");
  game.status = "running";
  game.lastTs = 0;
  game.rafId = requestAnimationFrame(gameTick);
}

function resetMiniGameToGuide() {
  if (game.rafId) {
    cancelAnimationFrame(game.rafId);
    game.rafId = null;
  }
  if (game.countdownTimer) {
    clearTimeout(game.countdownTimer);
    game.countdownTimer = null;
  }
  game.status = "idle";
  game.score = 0;
  game.timeLeft = GAME_DURATION_SECONDS;
  game.items = [];
  game.popups = [];
  game.sparkles = [];
  updateGameHud();
  els.gameStartOverlay.classList.remove("is-hidden");
  els.gameCountdownOverlay.classList.add("is-hidden");
  els.gamePauseOverlay.classList.add("is-hidden");
  els.gameEndOverlay.classList.add("is-hidden");
  drawGameFrame();
}

function movePlayerToClientX(clientX) {
  const rect = els.gameCanvas.getBoundingClientRect();
  if (!rect.width) return;
  const relX = clientX - rect.left;
  const halfW = game.playerWidth / 2;
  game.playerX = Math.max(halfW, Math.min(game.width - halfW, relX));
}

function initMiniGame() {
  game.highScore = readHighScore();
  els.gameTargetLabel.textContent = String(GAME_TARGET_SCORE);
  renderKoreanCardLines();
  updateGameHud();
  resizeGameCanvas();

  window.addEventListener("resize", resizeGameCanvas);
  if ("ResizeObserver" in window && els.gameCanvasWrap) {
    new ResizeObserver(resizeGameCanvas).observe(els.gameCanvasWrap);
  }

  els.btnStartGame.addEventListener("click", startCountdownAndPlay);
  els.btnReplayGame.addEventListener("click", startCountdownAndPlay);
  els.btnResumeGame.addEventListener("click", resumeMiniGame);

  els.couponCard.addEventListener("click", () => {
    els.couponCard.classList.toggle("is-flipped");
  });

  const goToGalleries = () => showPage("galleries");
  els.btnGameNext.addEventListener("click", goToGalleries);
  if (els.btnGameSkip) {
    els.btnGameSkip.addEventListener("click", goToGalleries);
  }

  // Touch drag on canvas (prevent page scrolling while playing)
  els.gameCanvas.addEventListener("touchstart", (ev) => {
    if (game.status === "running") {
      ev.preventDefault();
      if (ev.touches.length) movePlayerToClientX(ev.touches[0].clientX);
    }
  }, { passive: false });

  els.gameCanvas.addEventListener("touchmove", (ev) => {
    if (game.status === "running") {
      ev.preventDefault();
      if (ev.touches.length) movePlayerToClientX(ev.touches[0].clientX);
    }
  }, { passive: false });

  // Mouse control on laptop
  els.gameCanvas.addEventListener("mousemove", (ev) => {
    if (game.status === "running") {
      movePlayerToClientX(ev.clientX);
    }
  });

  // Keyboard controls (Arrow Left/Right & A/D)
  document.addEventListener("keydown", (ev) => {
    if (game.status !== "running") return;
    if (ev.key === "ArrowLeft" || ev.key === "a" || ev.key === "A") {
      ev.preventDefault();
      game.keys.left = true;
    } else if (ev.key === "ArrowRight" || ev.key === "d" || ev.key === "D") {
      ev.preventDefault();
      game.keys.right = true;
    }
  });

  document.addEventListener("keyup", (ev) => {
    if (ev.key === "ArrowLeft" || ev.key === "a" || ev.key === "A") {
      game.keys.left = false;
    } else if (ev.key === "ArrowRight" || ev.key === "d" || ev.key === "D") {
      game.keys.right = false;
    }
  });

  // Auto-pause on tab switch or scrolling away from game area
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) pauseMiniGame();
  });

  if ("IntersectionObserver" in window && els.gameCanvasWrap) {
    new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting && game.status === "running") {
            pauseMiniGame();
          }
        });
      },
      { threshold: 0.15 }
    ).observe(els.gameCanvasWrap);
  }
}

/* ==========================================================================
   INITIALIZATION
   ========================================================================== */
function initGlobalTapSparkles() {
  document.addEventListener("pointerdown", (ev) => {
    if (ev.target && ev.target.closest(".balloon-btn")) return;
    spawnTapSparkles(ev.clientX, ev.clientY, 4);
  });
}

function bootstrap() {
  initSkyBackground();
  updateCountdown();
  window.setInterval(updateCountdown, 1000);

  initMusicPlayer();
  initGlobalTapSparkles();
  initLogin();
  initOpening();
  initCakeDecorator();
  initCake();
  initFortuneTeller();
  initGalleries();
  initLightbox();
  initMiniGame();
  initClosing();
  initLoadingScreen();
}

document.addEventListener("DOMContentLoaded", bootstrap);
