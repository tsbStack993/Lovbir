/* =========================================================
   Love Birds MM — flow logic
   Plain vanilla JavaScript. No build step, no dependencies.
   ========================================================= */

(function () {
  "use strict";

  const DATA = window.LOVE_BIRDS_DATA;
  if (!DATA) return;

  const BURMESE_MONTHS = [
    "ဇန်နဝါရီ", "ဖေဖော်ဝါရီ", "မတ်", "ဧပြီ", "မေ", "ဇွန်",
    "ဇူလိုင်", "ဩဂုတ်", "စက်တင်ဘာ", "အောက်တိုဘာ", "နိုဝင်ဘာ", "ဒီဇင်ဘာ"
  ];
  const BURMESE_DIGITS = ["၀", "၁", "၂", "၃", "၄", "၅", "၆", "၇", "၈", "၉"];
  const STEP_TITLES = ["မိတ်ဆက်", "ဓာတ်ပုံ", "စကားလုံး", "အလှဆင်", "မျှဝေ"];
  const MAX_PHOTOS = 8;
  const MAX_FILE_SIZE = 6 * 1024 * 1024;
  const REDUCED_MOTION = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  /* ---------------------------------------------------------
     State — demo data is available immediately, so both the
     builder and the "see a sample" flow are pre-loaded.
     --------------------------------------------------------- */
  const state = {
    step: 1,
    maxStep: 1,
    name1: DATA.demo.name1,
    name2: DATA.demo.name2,
    startDate: DATA.demo.startDate,
    moment: DATA.demo.moment,
    photos: DATA.photos.map(function (photo) {
      return Object.assign({}, photo);
    }),
    messages: (DATA.sampleMessages[DATA.demo.tone] || DATA.sampleMessages.sweet).slice(0, 3),
    tone: DATA.demo.tone,
    theme: DATA.demo.theme,
    reveal: DATA.demo.reveal,
    music: DATA.demo.music,
    surpriseAt: ""
  };

  /* ---------------------------------------------------------
     DOM cache
     --------------------------------------------------------- */
  const dom = {
    landingView: document.getElementById("landingView"),
    builderView: document.getElementById("builderView"),
    memoryView: document.getElementById("memoryView"),

    startButtons: document.querySelectorAll("[data-start-builder]"),
    backLandingButtons: document.querySelectorAll("[data-back-landing]"),
    demoButtons: document.querySelectorAll("[data-demo-preview]"),

    heroArtMain: document.getElementById("heroArtMain"),
    heroArtSmall: document.getElementById("heroArtSmall"),
    heroCaptionMain: document.getElementById("heroCaptionMain"),
    heroCaptionSmall: document.getElementById("heroCaptionSmall"),
    heroInitial1: document.getElementById("heroInitial1"),
    heroInitial2: document.getElementById("heroInitial2"),
    heroNames: document.getElementById("heroNames"),
    heroCounter: document.getElementById("heroCounter"),
    heroSince: document.getElementById("heroSince"),

    stepPanels: document.querySelectorAll("[data-step-panel]"),
    stepDots: document.querySelectorAll("[data-step-target]"),
    stepCounter: document.getElementById("stepCounter"),
    stepTitleText: document.getElementById("stepTitleText"),
    progressBar: document.getElementById("progressBar"),
    progressFill: document.getElementById("progressFill"),
    railStepLabel: document.getElementById("railStepLabel"),
    nextButtons: document.querySelectorAll("[data-next-step]"),
    backButtons: document.querySelectorAll("[data-back-step]"),
    openPreviewButtons: document.querySelectorAll("[data-open-preview]"),

    nameOne: document.getElementById("nameOne"),
    nameTwo: document.getElementById("nameTwo"),
    startDate: document.getElementById("startDate"),
    nameOneError: document.getElementById("nameOneError"),
    nameTwoError: document.getElementById("nameTwoError"),
    startDateError: document.getElementById("startDateError"),
    liveCounter: document.getElementById("liveCounter"),
    liveDate: document.getElementById("liveDate"),
    momentInputs: document.querySelectorAll('input[name="moment"]'),

    uploadZone: document.getElementById("uploadZone"),
    photoInput: document.getElementById("photoInput"),
    photoEditorList: document.getElementById("photoEditorList"),
    photoCount: document.getElementById("photoCount"),

    tonePicker: document.getElementById("tonePicker"),
    toneButtons: document.querySelectorAll("[data-tone]"),
    inspireBtn: document.getElementById("inspireBtn"),
    messageFields: [
      document.getElementById("messageOne"),
      document.getElementById("messageTwo"),
      document.getElementById("messageThree")
    ],
    messagesError: document.getElementById("messagesError"),

    themeInputs: document.querySelectorAll('input[name="theme"]'),
    revealInputs: document.querySelectorAll('input[name="reveal"]'),
    musicToggle: document.getElementById("musicToggle"),

    miniPreview: document.getElementById("miniPreview"),
    miniMoment: document.getElementById("miniMoment"),
    miniNames: document.getElementById("miniNames"),
    miniDate: document.getElementById("miniDate"),
    miniCounter: document.getElementById("miniCounter"),
    miniPhoto: document.getElementById("miniPhoto"),
    miniCaption: document.getElementById("miniCaption"),
    miniMessage: document.getElementById("miniMessage"),

    surpriseAt: document.getElementById("surpriseAt"),
    scheduleSummary: document.getElementById("scheduleSummary"),
    scheduleText: document.getElementById("scheduleText"),
    clearSchedule: document.getElementById("clearSchedule"),
    shareLink: document.getElementById("shareLink"),
    copyLink: document.getElementById("copyLink"),
    qrPlaceholder: document.getElementById("qrPlaceholder"),

    closeMemory: document.getElementById("closeMemory"),
    memoryMusic: document.getElementById("memoryMusic"),
    revealScene: document.getElementById("revealScene"),
    openingKicker: document.getElementById("openingKicker"),
    openingSub: document.getElementById("openingSub"),
    envelopeNames: document.getElementById("envelopeNames"),
    envelopeDate: document.getElementById("envelopeDate"),
    scrollNames: document.getElementById("scrollNames"),
    scrollDate: document.getElementById("scrollDate"),
    envelopeStage: document.querySelector(".envelope-stage"),
    scrollStage: document.querySelector(".scroll-stage"),
    openLetterBtn: document.getElementById("openLetterBtn"),
    openHint: document.querySelector(".open-hint"),
    memoryContent: document.getElementById("memoryContent"),
    memoryMomentBadge: document.getElementById("memoryMomentBadge"),
    memoryNames: document.getElementById("memoryNames"),
    memorySince: document.getElementById("memorySince"),
    memoryYears: document.getElementById("memoryYears"),
    memoryMonths: document.getElementById("memoryMonths"),
    memoryDays: document.getElementById("memoryDays"),
    memoryPhotos: document.getElementById("memoryPhotos"),
    memoryMessages: document.getElementById("memoryMessages"),
    memoryMessagesSection: document.querySelector(".memory-messages-section"),
    memoryClosing: document.getElementById("memoryClosing"),
    memoryDecor: document.getElementById("memoryDecor"),
    replyButton: document.getElementById("replyButton"),

    replyModal: document.getElementById("replyModal"),
    replyForm: document.getElementById("replyForm"),
    replyText: document.getElementById("replyText"),
    replyError: document.getElementById("replyError"),
    replySuccess: document.getElementById("replySuccess"),
    closeReply: document.getElementById("closeReply"),
    replyDone: document.getElementById("replyDone"),

    toast: document.getElementById("toast"),
    toastIcon: document.getElementById("toastIcon"),
    toastText: document.getElementById("toastText")
  };

  /* ---------------------------------------------------------
     Small utilities
     --------------------------------------------------------- */
  let artCounter = 0;
  let toastTimer = 0;
  let revealTimer = 0;
  let hideSceneTimer = 0;
  let revealObserver = null;
  let lastMemoryTrigger = null;
  let originalDocumentTitle = document.title;

  function escapeHTML(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (character) {
      return {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
      }[character];
    });
  }

  function toBurmeseNumber(value) {
    return String(value).replace(/\d/g, function (digit) {
      return BURMESE_DIGITS[Number(digit)];
    });
  }

  function firstCharacter(value) {
    const characters = Array.from(String(value || "").trim());
    return characters.length ? characters[0] : "♡";
  }

  function parseISODate(value) {
    if (!value) return null;
    const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
    if (!match) return null;
    const year = Number(match[1]);
    const month = Number(match[2]) - 1;
    const day = Number(match[3]);
    const date = new Date(year, month, day);
    if (
      date.getFullYear() !== year ||
      date.getMonth() !== month ||
      date.getDate() !== day
    ) {
      return null;
    }
    return date;
  }

  function parseLocalDateTime(value) {
    if (!value) return null;
    const date = new Date(value);
    return isNaN(date.getTime()) ? null : date;
  }

  function startOfDay(date) {
    return new Date(date.getFullYear(), date.getMonth(), date.getDate());
  }

  function formatDate(date) {
    if (!date) return "";
    return (
      toBurmeseNumber(date.getDate()) + " " +
      BURMESE_MONTHS[date.getMonth()] + " " +
      toBurmeseNumber(date.getFullYear())
    );
  }

  function formatDateTime(date) {
    if (!date) return "";
    const hours = date.getHours();
    const period = hours < 12 ? "နံနက်" : "ညနေ";
    const hour12 = hours % 12 || 12;
    const minutes = String(date.getMinutes()).padStart(2, "0");
    return (
      formatDate(date) + " ရက် · " + period + " " +
      toBurmeseNumber(hour12) + ":" + toBurmeseNumber(minutes)
    );
  }

  function toLocalInputValue(date) {
    const pad = function (number) { return String(number).padStart(2, "0"); };
    return (
      date.getFullYear() + "-" +
      pad(date.getMonth() + 1) + "-" +
      pad(date.getDate()) + "T" +
      pad(date.getHours()) + ":" +
      pad(date.getMinutes())
    );
  }

  function addMonthsClamped(baseDate, monthsToAdd) {
    const anchor = new Date(
      baseDate.getFullYear(),
      baseDate.getMonth(),
      1,
      baseDate.getHours(),
      baseDate.getMinutes(),
      0,
      0
    );
    const originalDay = baseDate.getDate();
    anchor.setMonth(anchor.getMonth() + monthsToAdd);
    const lastDay = new Date(anchor.getFullYear(), anchor.getMonth() + 1, 0).getDate();
    anchor.setDate(Math.min(originalDay, lastDay));
    return anchor;
  }

  function differenceInYearsMonthsDays(startDate, endDate) {
    const start = startOfDay(startDate);
    const end = startOfDay(endDate);
    if (start > end) return null;

    let years = end.getFullYear() - start.getFullYear();
    let anchor = addMonthsClamped(start, years * 12);
    if (anchor > end) {
      years -= 1;
      anchor = addMonthsClamped(start, years * 12);
    }

    let months = 0;
    let next = addMonthsClamped(anchor, 1);
    while (next <= end && months < 11) {
      months += 1;
      anchor = next;
      next = addMonthsClamped(anchor, 1);
    }

    const days = Math.max(0, Math.round((end - startOfDay(anchor)) / 86400000));
    return { years: years, months: months, days: days };
  }

  function getCounterData() {
    const start = parseISODate(state.startDate);
    if (!start) return { error: "missing", start: null };
    if (startOfDay(start) > startOfDay(new Date())) {
      return { error: "future", start: start };
    }
    const difference = differenceInYearsMonthsDays(start, new Date());
    if (!difference) return { error: "future", start: start };
    return {
      error: "",
      start: start,
      years: difference.years,
      months: difference.months,
      days: difference.days
    };
  }

  function counterTextFrom(counter) {
    if (counter.error === "future") return "အနာဂတ်ရက်စွဲ";
    if (counter.error === "missing") return "နေ့စွဲရွေးပါ";
    return (
      toBurmeseNumber(counter.years) + " နှစ် " +
      toBurmeseNumber(counter.months) + " လ " +
      toBurmeseNumber(counter.days) + " ရက်"
    );
  }

  function messageText(value) {
    return escapeHTML(value).replace(/\n/g, "<br>");
  }

  function getDisplayPhotos() {
    return state.photos.length ? state.photos : DATA.photos;
  }

  function hashString(value) {
    let hash = 2166136261;
    const text = String(value);
    for (let index = 0; index < text.length; index += 1) {
      hash ^= text.charCodeAt(index);
      hash = Math.imul(hash, 16777619);
    }
    return hash >>> 0;
  }

  function seededRandom(seed) {
    let value = seed || 123456789;
    return function random() {
      value ^= value << 13;
      value ^= value >>> 17;
      value ^= value << 5;
      value >>>= 0;
      return value / 4294967296;
    };
  }

  function scrollToPageTop() {
    window.scrollTo({
      top: 0,
      behavior: REDUCED_MOTION ? "auto" : "smooth"
    });
  }

  function showToast(text, icon) {
    if (!dom.toast) return;
    dom.toastText.textContent = text;
    dom.toastIcon.textContent = icon || "💕";
    dom.toast.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      dom.toast.classList.remove("is-visible");
    }, 2800);
  }

  function setFieldError(input, errorElement, message) {
    if (errorElement) errorElement.textContent = message || "";
    if (input) {
      input.classList.toggle("is-invalid", Boolean(message));
      input.setAttribute("aria-invalid", message ? "true" : "false");
    }
  }

  function clearMessageError() {
    if (dom.messagesError) dom.messagesError.textContent = "";
    dom.messageFields.forEach(function (field) {
      field.classList.remove("is-invalid");
      field.setAttribute("aria-invalid", "false");
    });
  }

  /* ---------------------------------------------------------
     Inline SVG placeholder art. Every gradient id gets a unique
     suffix so the same illustration can appear more than once.
     --------------------------------------------------------- */
  const PHOTO_ART = {
    "first-meet": `
      <svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" role="img" aria-label="__ALT__">
        <defs>
          <linearGradient id="meetSky__U__" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stop-color="#fecdd3"/>
            <stop offset="0.56" stop-color="#fff1e8"/>
            <stop offset="1" stop-color="#fda4af"/>
          </linearGradient>
          <linearGradient id="meetHill__U__" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stop-color="#fb7185"/>
            <stop offset="1" stop-color="#be123c"/>
          </linearGradient>
          <linearGradient id="meetBody__U__" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stop-color="#881337"/>
            <stop offset="1" stop-color="#4c0519"/>
          </linearGradient>
        </defs>
        <rect width="400" height="500" fill="url(#meetSky__U__)"/>
        <circle cx="302" cy="109" r="72" fill="#fff1f2" opacity="0.4"/>
        <circle cx="302" cy="109" r="41" fill="#fff7ed"/>
        <path d="M0 350C66 311 116 344 178 329c81-20 123-4 222-33v204H0Z" fill="#fecdd3"/>
        <path d="M0 400c75-35 141-9 219-28 77-19 118-6 181-23v151H0Z" fill="url(#meetHill__U__)" opacity="0.35"/>
        <g fill="#9f1239" opacity="0.58">
          <circle cx="75" cy="151" r="58"/>
          <circle cx="123" cy="134" r="47"/>
          <circle cx="153" cy="177" r="39"/>
          <rect x="101" y="177" width="18" height="169" rx="9" fill="#7f1d1d"/>
        </g>
        <g opacity="0.95">
          <rect x="132" y="378" width="181" height="14" rx="7" fill="#881337"/>
          <rect x="151" y="391" width="11" height="42" rx="5" fill="#6b1028"/>
          <rect x="284" y="391" width="11" height="42" rx="5" fill="#6b1028"/>
          <rect x="116" y="359" width="9" height="37" rx="4" fill="#6b1028"/>
          <rect x="317" y="359" width="9" height="37" rx="4" fill="#6b1028"/>
        </g>
        <g fill="url(#meetBody__U__)">
          <circle cx="193" cy="317" r="18"/>
          <path d="M166 378c1-28 10-45 28-45 19 0 27 18 28 45Z"/>
          <circle cx="241" cy="311" r="17"/>
          <path d="M217 378c1-28 9-44 25-44 18 0 26 17 27 44Z"/>
          <path d="M218 329c9 6 15 4 22 0" fill="none" stroke="#4c0519" stroke-width="6" stroke-linecap="round"/>
        </g>
        <path d="M233 282c-9-9-23 2-14 12l14 13 14-13c9-10-5-21-14-12Z" fill="#fff1f2" opacity="0.88"/>
        <path d="M260 235c3-8 14-4 14 3 0 7-8 12-14 17-6-5-14-10-14-17 0-7 11-11 14-3Z" fill="#be123c" opacity="0.7"/>
        <path d="M264 258c-3 25-5 49-3 73" fill="none" stroke="#9f1239" stroke-width="1.4" opacity="0.44"/>
        <g fill="#fff7ed" opacity="0.8">
          <circle cx="49" cy="88" r="3"/>
          <circle cx="334" cy="189" r="2.5"/>
          <circle cx="213" cy="75" r="2"/>
        </g>
        <path d="M41 271c8-7 18 2 12 10l-12 10-11-10c-7-8 3-17 11-10Z" fill="#be123c" opacity="0.25"/>
      </svg>`,

    "beach": `
      <svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" role="img" aria-label="__ALT__">
        <defs>
          <linearGradient id="beachSky__U__" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stop-color="#fbcfe8"/>
            <stop offset="0.48" stop-color="#ffe4e6"/>
            <stop offset="1" stop-color="#fed7aa"/>
          </linearGradient>
          <linearGradient id="beachSea__U__" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stop-color="#f9a8d4"/>
            <stop offset="0.45" stop-color="#fb7185"/>
            <stop offset="1" stop-color="#9f1239"/>
          </linearGradient>
          <linearGradient id="beachSand__U__" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stop-color="#fde68a"/>
            <stop offset="1" stop-color="#fbbf24"/>
          </linearGradient>
        </defs>
        <rect width="400" height="500" fill="url(#beachSky__U__)"/>
        <circle cx="208" cy="182" r="58" fill="#fff7ed" opacity="0.58"/>
        <circle cx="208" cy="182" r="39" fill="#fffbeb"/>
        <path d="M0 248c48-8 87 5 130-2 58-9 91 8 143 1 48-7 87-1 127 2v112H0Z" fill="url(#beachSea__U__)"/>
        <g fill="none" stroke="#fff1f2" stroke-linecap="round">
          <path d="M19 277c26 5 44-7 70-2" stroke-width="4" opacity="0.6"/>
          <path d="M253 296c30-7 51 6 83-1" stroke-width="4" opacity="0.45"/>
          <path d="M87 325c34 7 55-8 87-1" stroke-width="3" opacity="0.42"/>
          <path d="M292 342c21 3 35-5 55 0" stroke-width="3" opacity="0.35"/>
        </g>
        <path d="M0 357c59-25 102 4 158-8 89-19 155-4 242 0v151H0Z" fill="url(#beachSand__U__)"/>
        <path d="M0 374c57-20 107 8 163-1 77-12 158-8 237 6" fill="none" stroke="#fff7ed" stroke-width="7" opacity="0.72"/>
        <g fill="#713f12" opacity="0.82">
          <path d="M323 236c5 43 0 80-7 113l9 3c10-38 17-73 12-116Z"/>
          <path d="M321 251c-17-30-44-36-62-30 21 17 42 30 67 36Z"/>
          <path d="M323 255c13-31 39-45 60-43-17 21-35 38-60 49Z"/>
          <path d="M326 244c-1-30 11-56 30-69 5 28-4 54-24 72Z"/>
        </g>
        <g fill="#4c0519" opacity="0.75">
          <circle cx="138" cy="401" r="9"/>
          <path d="M127 432c0-18 5-28 11-28 7 0 12 10 12 28Z"/>
          <circle cx="172" cy="397" r="8"/>
          <path d="M162 428c0-17 4-26 10-26 6 0 11 9 11 26Z"/>
          <path d="M149 414c7 2 12 2 17 0" fill="none" stroke="#4c0519" stroke-width="4" stroke-linecap="round"/>
        </g>
        <g fill="none" stroke="#be123c" stroke-width="2" opacity="0.52">
          <path d="M231 427c-10-8-22 5-11 13 3 2 7 6 11 9 4-3 8-7 11-9 11-8-1-21-11-13Z"/>
          <path d="M261 447c-7-6-16 3-8 10 2 2 5 4 8 6 3-2 6-4 8-6 8-7-1-16-8-10Z"/>
        </g>
        <g fill="#4c0519" opacity="0.4">
          <path d="M78 145c9-8 17-5 24 0-8 1-16 2-24 0Z"/>
          <path d="M109 166c8-7 16-5 22 0-7 1-15 2-22 0Z"/>
        </g>
        <path d="M47 368c-12 4-18 11-19 20" fill="none" stroke="#fff7ed" stroke-width="3" opacity="0.6"/>
      </svg>`,

    "movie-night": `
      <svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" role="img" aria-label="__ALT__">
        <defs>
          <linearGradient id="movieBg__U__" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stop-color="#3b0720"/>
            <stop offset="0.55" stop-color="#210615"/>
            <stop offset="1" stop-color="#12040b"/>
          </linearGradient>
          <radialGradient id="movieGlow__U__" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stop-color="#fb7185" stop-opacity="0.5"/>
            <stop offset="1" stop-color="#fb7185" stop-opacity="0"/>
          </radialGradient>
          <linearGradient id="movieScreen__U__" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stop-color="#fda4af"/>
            <stop offset="1" stop-color="#be123c"/>
          </linearGradient>
        </defs>
        <rect width="400" height="500" fill="url(#movieBg__U__)"/>
        <ellipse cx="200" cy="210" rx="210" ry="180" fill="url(#movieGlow__U__)"/>
        <g fill="#fecdd3" opacity="0.65">
          <circle cx="36" cy="72" r="1.8"/>
          <circle cx="92" cy="118" r="2.4"/>
          <circle cx="323" cy="65" r="2"/>
          <circle cx="360" cy="155" r="1.4"/>
          <circle cx="57" cy="178" r="1.2"/>
          <circle cx="337" cy="216" r="1.8"/>
        </g>
        <g>
          <rect x="86" y="136" width="228" height="140" rx="8" fill="#fda4af" opacity="0.22"/>
          <rect x="92" y="142" width="216" height="128" rx="5" fill="#fff1f2"/>
          <rect x="92" y="142" width="216" height="128" rx="5" fill="url(#movieScreen__U__)" opacity="0.84"/>
          <path d="M200 186c-17-16-42 3-25 23l25 24 25-24c17-20-8-39-25-23Z" fill="#fff1f2" opacity="0.9"/>
          <path d="M174 154h-38M266 154h-26" stroke="#fff1f2" stroke-width="2" opacity="0.34"/>
        </g>
        <path d="M108 255 67 394h267l-42-139Z" fill="#fff1f2" opacity="0.055"/>
        <g fill="#5d0b29">
          <path d="M0 500c27-85 71-128 128-128 48 0 72 42 72 128Z" opacity="0.92"/>
          <path d="M201 500c3-83 33-120 79-120 45 0 83 37 120 120Z" opacity="0.85"/>
          <circle cx="125" cy="344" r="42"/>
          <circle cx="281" cy="341" r="39"/>
        </g>
        <g fill="#be123c" opacity="0.65">
          <path d="M167 361c3-7 12-3 12 3 0 6-7 11-12 15-5-4-12-9-12-15 0-6 9-10 12-3Z"/>
          <path d="M306 292c-5-5-13 1-8 7l8 7 8-7c5-6-3-12-8-7Z"/>
        </g>
        <g transform="translate(235 410)">
          <path d="M0 0h56l-7 62H7Z" fill="#fecdd3"/>
          <path d="M7 13h42l-2 18H9Z" fill="#fb7185"/>
          <path d="M9-10 4-24m18 14 1-15m17 15 5-14" stroke="#fff1f2" stroke-width="3" stroke-linecap="round" opacity="0.85"/>
          <path d="M4 22h48l-4 33H8Z" fill="#fff1f2" opacity="0.28"/>
        </g>
        <path d="M42 445c-5-5-13 1-8 7l8 7 8-7c5-6-3-12-8-7Z" fill="#fda4af" opacity="0.22"/>
      </svg>`,

    "birthday": `
      <svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" role="img" aria-label="__ALT__">
        <defs>
          <linearGradient id="birthdayBg__U__" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stop-color="#fff3e8"/>
            <stop offset="0.56" stop-color="#ffe4e6"/>
            <stop offset="1" stop-color="#fbcfe8"/>
          </linearGradient>
          <linearGradient id="cake__U__" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stop-color="#fb7185"/>
            <stop offset="1" stop-color="#be123c"/>
          </linearGradient>
        </defs>
        <rect width="400" height="500" fill="url(#birthdayBg__U__)"/>
        <circle cx="79" cy="100" r="48" fill="#fff7ed" opacity="0.55"/>
        <circle cx="325" cy="352" r="73" fill="#fda4af" opacity="0.2"/>
        <g opacity="0.85">
          <path d="M62 392c-3-38 16-67 53-67 41 0 58 31 53 67Z" fill="#f472b6"/>
          <path d="M276 235c-2-27 11-47 37-47 29 0 41 22 37 47Z" fill="#fb7185"/>
          <path d="M118 325c0 23 19 34 29 13 10 21 29 10 29-13" fill="none" stroke="#9f1239" stroke-width="1.5" opacity="0.45"/>
          <path d="M314 188c0 15 13 22 20 8 7 14 20 7 20-8" fill="none" stroke="#9f1239" stroke-width="1.2" opacity="0.35"/>
        </g>
        <g fill="none" stroke="#be123c" opacity="0.36">
          <path d="M58 356c-12-8-23-13-35-17M334 250c14-4 30-2 43 5M89 138c4-15 12-26 22-34"/>
        </g>
        <g>
          <rect x="140" y="362" width="120" height="14" rx="5" fill="#fff7f2"/>
          <path d="M132 330h136v37c0 12-9 18-22 18h-92c-13 0-22-6-22-18Z" fill="url(#cake__U__)"/>
          <path d="M132 330c22 12 44 12 68 0 23 12 45 12 68 0v16c-23 12-45 12-68 0-24 12-46 12-68 0Z" fill="#fff1f2" opacity="0.72"/>
          <rect x="154" y="290" width="96" height="41" rx="10" fill="#fda4af"/>
          <path d="M154 304c16 9 32 9 48 0 16 9 32 9 48 0v11c-16 9-32 9-48 0-16 9-32 9-48 0Z" fill="#fff1f2" opacity="0.65"/>
          <rect x="180" y="259" width="7" height="33" rx="3.5" fill="#fff7f2"/>
          <rect x="197" y="250" width="7" height="42" rx="3.5" fill="#fff7f2"/>
          <rect x="214" y="259" width="7" height="33" rx="3.5" fill="#fff7f2"/>
          <g fill="#fbbf24">
            <path d="M183.5 246c-8 8 6 13 0 21-8-8-8-15 0-21Z"/>
            <path d="M200.5 237c-8 8 6 13 0 21-8-8-8-15 0-21Z"/>
            <path d="M217.5 246c-8 8 6 13 0 21-8-8-8-15 0-21Z"/>
          </g>
          <g fill="#fb7185">
            <circle cx="167" cy="318" r="4"/>
            <circle cx="188" cy="324" r="3"/>
            <circle cx="229" cy="316" r="4"/>
            <circle cx="246" cy="325" r="3"/>
          </g>
        </g>
        <g>
          <path d="M103 227c-17-17-43 3-26 24l26 24 26-24c17-21-9-41-26-24Z" fill="#fb7185" opacity="0.35"/>
          <path d="M292 378c-11-11-28 2-17 16l17 16 17-16c11-14-6-27-17-16Z" fill="#be123c" opacity="0.26"/>
        </g>
        <g fill="#be123c" opacity="0.5">
          <rect x="63" y="215" width="8" height="20" rx="3" transform="rotate(28 67 225)"/>
          <rect x="330" y="105" width="7" height="18" rx="3" transform="rotate(-24 333 114)"/>
          <rect x="235" y="188" width="6" height="14" rx="3" transform="rotate(48 238 195)"/>
          <rect x="117" y="315" width="6" height="13" rx="3" transform="rotate(-35 120 321)"/>
        </g>
        <g fill="#fbbf24" opacity="0.8">
          <circle cx="52" cy="281" r="4"/>
          <circle cx="354" cy="280" r="3"/>
          <circle cx="247" cy="100" r="2"/>
          <circle cx="153" cy="176" r="2.5"/>
        </g>
        <g fill="#fff">
          <circle cx="141" cy="366" r="2" opacity="0.6"/>
          <circle cx="200" cy="349" r="1.5" opacity="0.55"/>
          <circle cx="253" cy="371" r="2.2" opacity="0.6"/>
        </g>
      </svg>`
  };

  function artSVG(kind, alt) {
    const template = PHOTO_ART[kind] || PHOTO_ART["first-meet"];
    artCounter += 1;
    return template
      .replace(/__U__/g, String(artCounter))
      .replace(/__ALT__/g, escapeHTML(alt || "အမှတ်တရပုံ"));
  }

  function photoVisual(photo, alt) {
    const accessibleLabel = alt || (photo && photo.caption) || "အမှတ်တရပုံ";
    if (photo && photo.src) {
      return (
        '<img src="' + escapeHTML(photo.src) + '" alt="' +
        escapeHTML(accessibleLabel) + '" loading="lazy" decoding="async">'
      );
    }
    return artSVG(photo ? photo.art : "first-meet", accessibleLabel);
  }

  /* ---------------------------------------------------------
     Builder rendering
     --------------------------------------------------------- */
  const ICONS = {
    up: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5m0 0-6 6m6-6 6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    down: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14m0 0 6-6m-6 6-6-6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    trash: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M9 7V4h6v3m-8 0 1 13h8l1-13M10 11v5m4-5v5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>'
  };

  function hydrateForm() {
    dom.nameOne.value = state.name1;
    dom.nameTwo.value = state.name2;
    dom.startDate.value = state.startDate;

    const today = new Date();
    dom.startDate.max = toLocalInputValue(today).slice(0, 10);
    dom.startDate.min = "1900-01-01";

    dom.momentInputs.forEach(function (input) {
      input.checked = input.value === state.moment;
    });
    dom.themeInputs.forEach(function (input) {
      input.checked = input.value === state.theme;
    });
    dom.revealInputs.forEach(function (input) {
      input.checked = input.value === state.reveal;
    });
    dom.musicToggle.checked = state.music;
    dom.surpriseAt.value = state.surpriseAt;

    syncMessages();
    updateToneButtons();
    renderPhotoEditor();
    renderHero();
    updateCounters();
    updateMiniPreview();
    syncWizardUI();
    setSurpriseMinimum();
    updateScheduleSummary();
    refreshShareUI();
  }

  function renderHero() {
    const photos = getDisplayPhotos();
    const first = photos[0] || DATA.photos[0];
    const second = photos[1] || DATA.photos[1] || first;
    const nameOne = state.name1.trim() || DATA.demo.name1;
    const nameTwo = state.name2.trim() || DATA.demo.name2;

    dom.heroArtMain.innerHTML = photoVisual(first, first.caption);
    dom.heroArtSmall.innerHTML = photoVisual(second, second.caption);
    dom.heroCaptionMain.textContent = first.caption || "အမှတ်တရပုံ";
    dom.heroCaptionSmall.textContent = second.caption || "အမှတ်တရပုံ";
    dom.heroInitial1.textContent = firstCharacter(nameOne);
    dom.heroInitial2.textContent = firstCharacter(nameTwo);
    dom.heroNames.innerHTML =
      escapeHTML(nameOne) + ' <span>+</span> ' + escapeHTML(nameTwo);
  }

  function updateHeroState() {
    const nameOne = state.name1.trim() || DATA.demo.name1;
    const nameTwo = state.name2.trim() || DATA.demo.name2;
    dom.heroNames.innerHTML =
      escapeHTML(nameOne) + ' <span>+</span> ' + escapeHTML(nameTwo);
    dom.heroInitial1.textContent = firstCharacter(nameOne);
    dom.heroInitial2.textContent = firstCharacter(nameTwo);
  }

  function updateCounters() {
    const counter = getCounterData();
    const text = counterTextFrom(counter);
    const start = counter.start;

    dom.liveCounter.textContent = text;
    dom.miniCounter.textContent = text;
    dom.heroCounter.textContent = text;

    if (counter.error === "future") {
      dom.liveDate.textContent = "အနာဂတ်ရက်စွဲကို မရွေးပါနဲ့";
      dom.heroSince.textContent = "ချစ်ခြင်းစတင်ရန် စောင့်နေတယ်";
    } else if (counter.error === "missing") {
      dom.liveDate.textContent = "ချစ်ခြင်းစတင်တဲ့နေ့ကို ရွေးပါ";
      dom.heroSince.textContent = "အမှတ်တရ စတင်ရန်";
    } else {
      dom.liveDate.textContent = formatDate(start) + " ကတည်းက";
      dom.heroSince.textContent = formatDate(start) + " ကတည်းက";
    }

    if (counter.error) {
      dom.memoryYears.textContent = "—";
      dom.memoryMonths.textContent = "—";
      dom.memoryDays.textContent = "—";
    } else {
      dom.memoryYears.textContent = toBurmeseNumber(counter.years);
      dom.memoryMonths.textContent = toBurmeseNumber(counter.months);
      dom.memoryDays.textContent = toBurmeseNumber(counter.days);
    }
  }

  function updateMiniPreview() {
    const nameOne = state.name1.trim() || "သင့်နာမည်";
    const nameTwo = state.name2.trim() || "ချစ်သူနာမည်";
    const start = parseISODate(state.startDate);
    const photos = getDisplayPhotos();
    const firstPhoto = photos[0] || DATA.photos[0];
    const firstMessage = state.messages
      .map(function (message) { return String(message || "").trim(); })
      .filter(Boolean)[0] || DATA.sampleMessages.sweet[0];

    dom.miniPreview.dataset.theme = state.theme;
    dom.miniMoment.textContent = state.moment === "monthsary" ? "လပတ်လည်" : "နှစ်ပတ်လည်";
    dom.miniNames.textContent = nameOne + " + " + nameTwo;
    dom.miniDate.textContent = start ? formatDate(start) : "နေ့စွဲ ရွေးပါ";
    dom.miniPhoto.innerHTML = photoVisual(firstPhoto, firstPhoto.caption || "အမှတ်တရပုံ");
    dom.miniCaption.textContent = firstPhoto.caption || "အမှတ်တရပုံ";
    dom.miniMessage.textContent = firstMessage;
    dom.railStepLabel.textContent = "အဆင့် " + toBurmeseNumber(state.step);
  }

  function renderPhotoEditor() {
    dom.photoCount.textContent = toBurmeseNumber(state.photos.length) + " ပုံ";

    if (!state.photos.length) {
      dom.photoEditorList.innerHTML =
        '<div class="photo-empty">' +
          '<p>ပုံမရှိသေးပါ။ နမူနာပုံလေးတွေကို ပြန်ထည့်နိုင်ပါတယ်။</p>' +
          '<button class="btn btn-secondary btn-small" type="button" data-action="restore-samples">နမူနာပုံများ ပြန်ထည့်မယ်</button>' +
        '</div>';
      updateMiniPreview();
      return;
    }

    dom.photoEditorList.innerHTML = state.photos.map(function (photo, index) {
      const captionId = "caption-" + photo.id;
      const caption = escapeHTML(photo.caption || "");
      const isFirst = index === 0;
      const isLast = index === state.photos.length - 1;
      return (
        '<div class="photo-item" data-photo-id="' + escapeHTML(photo.id) + '">' +
          '<div class="photo-thumb">' +
            photoVisual(photo, photo.caption || "အမှတ်တရပုံ") +
            '<span class="photo-number">' + toBurmeseNumber(index + 1) + '</span>' +
          '</div>' +
          '<div class="photo-fields">' +
            '<label class="sr-only" for="' + escapeHTML(captionId) + '">ပုံအောက်စာ</label>' +
            '<input class="photo-caption-input" id="' + escapeHTML(captionId) + '" data-caption-id="' + escapeHTML(photo.id) + '" type="text" maxlength="90" value="' + caption + '" placeholder="ပုံအောက်စာ ရေးပါ...">' +
            '<span class="photo-badge">' + (photo.isExample ? "နမူနာပုံ" : "သင့်ပုံ") + '</span>' +
          '</div>' +
          '<div class="photo-actions">' +
            '<button class="icon-btn" type="button" data-action="move-up" data-photo-id="' + escapeHTML(photo.id) + '" aria-label="ပုံကို အပေါ်ရွှေ့မယ်"' + (isFirst ? " disabled" : "") + '>' + ICONS.up + '</button>' +
            '<button class="icon-btn" type="button" data-action="move-down" data-photo-id="' + escapeHTML(photo.id) + '" aria-label="ပုံကို အောက်ရွှေ့မယ်"' + (isLast ? " disabled" : "") + '>' + ICONS.down + '</button>' +
            '<button class="icon-btn is-danger" type="button" data-action="delete" data-photo-id="' + escapeHTML(photo.id) + '" aria-label="ပုံကို ဖယ်ရှားမယ်">' + ICONS.trash + '</button>' +
          '</div>' +
        '</div>'
      );
    }).join("");

    updateMiniPreview();
  }

  function syncMessages() {
    dom.messageFields.forEach(function (field, index) {
      field.value = state.messages[index] || "";
      field.classList.remove("is-invalid");
      field.setAttribute("aria-invalid", "false");
    });
    if (dom.messagesError) dom.messagesError.textContent = "";
  }

  function updateToneButtons() {
    dom.toneButtons.forEach(function (button) {
      const isActive = button.dataset.tone === state.tone;
      button.classList.toggle("is-active", isActive);
      button.setAttribute("aria-pressed", isActive ? "true" : "false");
    });
  }

  function applyToneSamples(tone, announce) {
    const samples = DATA.sampleMessages[tone];
    if (!samples) return;
    state.tone = tone;
    state.messages = samples.slice(0, 3).map(function (message) { return message; });
    syncMessages();
    updateToneButtons();
    updateMiniPreview();
    if (announce) {
      const toneInfo = DATA.tones.find(function (item) { return item.id === tone; });
      const label = toneInfo ? toneInfo.label : "ရွေးထားတဲ့";
      showToast(label + " နမူနာစာလေးတွေ ထည့်ပြီးပါပြီ", "✨");
    }
  }

  function syncWizardUI() {
    const percent = state.step * 20;
    if (dom.progressFill) dom.progressFill.style.width = percent + "%";
    if (dom.progressBar) dom.progressBar.setAttribute("aria-valuenow", String(percent));
    dom.stepCounter.textContent = "အဆင့် " + toBurmeseNumber(state.step) + " / ၅";
    dom.stepTitleText.textContent = STEP_TITLES[state.step - 1];
    dom.railStepLabel.textContent = "အဆင့် " + toBurmeseNumber(state.step);

    dom.stepDots.forEach(function (dot) {
      const index = Number(dot.dataset.stepTarget);
      const isActive = index === state.step;
      const isComplete = index < state.step;
      dot.classList.toggle("is-active", isActive);
      dot.classList.toggle("is-complete", isComplete);
      dot.disabled = index > state.maxStep;
      if (isActive) {
        dot.setAttribute("aria-current", "step");
      } else {
        dot.removeAttribute("aria-current");
      }
    });
  }

  function setStep(step, options) {
    const settings = options || {};
    const nextStep = Math.max(1, Math.min(5, Number(step) || 1));
    state.step = nextStep;
    state.maxStep = Math.max(state.maxStep, nextStep);

    dom.stepPanels.forEach(function (panel) {
      const isActive = Number(panel.dataset.stepPanel) === nextStep;
      panel.hidden = !isActive;
      panel.classList.toggle("is-active", isActive);
    });

    syncWizardUI();
    updateMiniPreview();

    if (nextStep === 5) {
      setSurpriseMinimum();
      refreshShareUI();
    }

    if (settings.scroll !== false) {
      scrollToPageTop();
    }
  }

  function validateStep(step) {
    if (step === 1) {
      let firstInvalid = null;

      const nameOne = dom.nameOne.value.trim();
      const nameTwo = dom.nameTwo.value.trim();
      const date = parseISODate(dom.startDate.value);

      state.name1 = dom.nameOne.value;
      state.name2 = dom.nameTwo.value;
      state.startDate = dom.startDate.value;

      if (!nameOne) {
        setFieldError(dom.nameOne, dom.nameOneError, "မင်းရဲ့ နာမည်ကို ထည့်ပေးပါ။");
        firstInvalid = firstInvalid || dom.nameOne;
      } else {
        setFieldError(dom.nameOne, dom.nameOneError, "");
      }

      if (!nameTwo) {
        setFieldError(dom.nameTwo, dom.nameTwoError, "ချစ်သူရဲ့ နာမည်ကို ထည့်ပေးပါ။");
        firstInvalid = firstInvalid || dom.nameTwo;
      } else {
        setFieldError(dom.nameTwo, dom.nameTwoError, "");
      }

      let dateMessage = "";
      if (!date) {
        dateMessage = "ချစ်ခြင်းစတင်ခဲ့တဲ့နေ့ကို ရွေးပေးပါ။";
      } else if (startOfDay(date) > startOfDay(new Date())) {
        dateMessage = "အနာဂတ်ရက်စွဲကို မရွေးနိုင်ပါ။";
      }

      if (dateMessage) {
        setFieldError(dom.startDate, dom.startDateError, dateMessage);
        firstInvalid = firstInvalid || dom.startDate;
      } else {
        setFieldError(dom.startDate, dom.startDateError, "");
      }

      updateCounters();
      updateMiniPreview();
      updateHeroState();

      if (firstInvalid) {
        firstInvalid.focus();
        return false;
      }
      return true;
    }

    if (step === 3) {
      const messages = dom.messageFields.map(function (field) { return field.value; });
      state.messages = messages;

      const hasMessage = messages.some(function (message) {
        return String(message).trim().length > 0;
      });

      if (!hasMessage) {
        if (dom.messagesError) dom.messagesError.textContent = "အနည်းဆုံး ချစ်စာတစ်စောင် ရေးပေးပါ။";
        dom.messageFields.forEach(function (field) {
          field.classList.add("is-invalid");
          field.setAttribute("aria-invalid", "true");
        });
        dom.messageFields[0].focus();
        return false;
      }

      clearMessageError();
      updateMiniPreview();
      return true;
    }

    return true;
  }

  function buildShareLink() {
    const type = state.moment === "monthsary" ? "monthsary" : "anniversary";
    const datePart = String(state.startDate || "").replace(/[^0-9]/g, "") || "love";
    const seed = [
      state.name1,
      state.name2,
      state.startDate,
      state.moment
    ].join("|");
    const code = hashString(seed).toString(36).padStart(7, "0").slice(0, 7);
    const schedule = state.surpriseAt
      ? "?at=" + encodeURIComponent(state.surpriseAt)
      : "";
    return "https://lovebirds.mm/m/" + type + "-" + datePart + "-" + code + schedule;
  }

  function renderQR(value) {
    const coreSize = 21;
    const quiet = 2;
    const total = coreSize + quiet * 2;
    const random = seededRandom(hashString(value));
    const grid = [];

    for (let y = 0; y < coreSize; y += 1) {
      const row = [];
      for (let x = 0; x < coreSize; x += 1) row.push(false);
      grid.push(row);
    }

    const finders = [[0, 0], [coreSize - 7, 0], [0, coreSize - 7]];

    function inFinderArea(x, y) {
      return finders.some(function (finder) {
        const fx = finder[0];
        const fy = finder[1];
        return x >= fx - 1 && x <= fx + 7 && y >= fy - 1 && y <= fy + 7;
      });
    }

    for (let y = 0; y < coreSize; y += 1) {
      for (let x = 0; x < coreSize; x += 1) {
        if (!inFinderArea(x, y)) {
          grid[y][x] = random() < 0.46;
        }
      }
    }

    finders.forEach(function (finder) {
      const fx = finder[0];
      const fy = finder[1];
      for (let y = 0; y < 7; y += 1) {
        for (let x = 0; x < 7; x += 1) {
          const isOuter = x === 0 || x === 6 || y === 0 || y === 6;
          const isCenter = x >= 2 && x <= 4 && y >= 2 && y <= 4;
          grid[fy + y][fx + x] = isOuter || isCenter;
        }
      }
    });

    let modules = "";
    for (let y = 0; y < coreSize; y += 1) {
      for (let x = 0; x < coreSize; x += 1) {
        if (grid[y][x]) {
          modules +=
            '<rect x="' + (x + quiet) + '" y="' + (y + quiet) +
            '" width="1" height="1"/>';
        }
      }
    }

    return (
      '<svg viewBox="0 0 ' + total + ' ' + total + '" role="img" aria-label="QR နမူနာ" shape-rendering="crispEdges">' +
        '<rect width="' + total + '" height="' + total + '" fill="#fff"/>' +
        '<g fill="#4c0519">' + modules + '</g>' +
      '</svg>'
    );
  }

  function refreshShareUI() {
    if (!dom.shareLink) return;
    const link = buildShareLink();
    dom.shareLink.value = link;
    dom.qrPlaceholder.innerHTML = renderQR(link);
  }

  function setSurpriseMinimum() {
    if (!dom.surpriseAt) return;
    const minimum = new Date(Date.now() + 5 * 60000);
    dom.surpriseAt.min = toLocalInputValue(minimum);
  }

  function updateScheduleSummary() {
    const value = dom.surpriseAt.value;
    state.surpriseAt = value;
    const date = parseLocalDateTime(value);

    if (!date) {
      dom.scheduleSummary.hidden = true;
      dom.clearSchedule.hidden = true;
      return;
    }

    dom.scheduleSummary.hidden = false;
    dom.clearSchedule.hidden = false;
    dom.scheduleText.textContent =
      formatDateTime(date) + " အတွက် သတ်မှတ်ထားပါတယ်။";
  }

  /* ---------------------------------------------------------
     Builder interactions
     --------------------------------------------------------- */
  function showBuilder() {
    dom.landingView.hidden = true;
    dom.builderView.hidden = false;
    dom.memoryView.hidden = true;
    document.body.classList.remove("memory-open", "modal-open");
    document.title = originalDocumentTitle;
    setStep(state.step, { scroll: false });
    scrollToPageTop();
  }

  function showLanding() {
    dom.landingView.hidden = false;
    dom.builderView.hidden = true;
    dom.memoryView.hidden = true;
    document.body.classList.remove("memory-open", "modal-open");
    document.title = originalDocumentTitle;
    scrollToPageTop();
  }

  function openPreviewFromBuilder(trigger) {
    const validFirstStep = validateStep(1);
    const validMessages = validateStep(3);

    if (!validFirstStep || !validMessages) {
      setStep(!validFirstStep ? 1 : 3);
      return;
    }

    openMemoryPreview(trigger);
  }

  function handlePhotoListClick(event) {
    const button = event.target.closest("button[data-action]");
    if (!button) return;

    const action = button.dataset.action;
    const photoId = button.dataset.photoId;

    if (action === "restore-samples") {
      state.photos = DATA.photos.map(function (photo) {
        return Object.assign({}, photo);
      });
      renderPhotoEditor();
      renderHero();
      showToast("နမူနာပုံလေးတွေ ပြန်ထည့်ပြီးပါပြီ", "📸");
      return;
    }

    const index = state.photos.findIndex(function (photo) {
      return photo.id === photoId;
    });
    if (index < 0) return;

    if (action === "move-up" && index > 0) {
      const moved = state.photos.splice(index, 1)[0];
      state.photos.splice(index - 1, 0, moved);
      renderPhotoEditor();
      renderHero();
    } else if (action === "move-down" && index < state.photos.length - 1) {
      const moved = state.photos.splice(index, 1)[0];
      state.photos.splice(index + 1, 0, moved);
      renderPhotoEditor();
      renderHero();
    } else if (action === "delete") {
      state.photos.splice(index, 1);
      renderPhotoEditor();
      renderHero();
      showToast("ပုံကို ဖယ်ရှားပြီးပါပြီ", "🖼️");
    }
  }

  function handlePhotoCaptionInput(event) {
    const input = event.target.closest("[data-caption-id]");
    if (!input) return;
    const photo = state.photos.find(function (item) {
      return item.id === input.dataset.captionId;
    });
    if (!photo) return;
    photo.caption = input.value;
    updateMiniPreview();
    renderHero();
  }

  function readFileAsDataURL(file) {
    return new Promise(function (resolve, reject) {
      const reader = new FileReader();
      reader.onload = function () {
        if (typeof reader.result === "string") {
          resolve(reader.result);
        } else {
          reject(new Error("Unsupported file"));
        }
      };
      reader.onerror = function () { reject(reader.error || new Error("Read failed")); };
      reader.readAsDataURL(file);
    });
  }

  async function handlePhotoFiles(fileList) {
    const files = Array.from(fileList || []);
    if (!files.length) return;

    const imageFiles = files.filter(function (file) {
      return file.type && file.type.indexOf("image/") === 0;
    });

    if (!imageFiles.length) {
      showToast("ပုံဖိုင်တွေကိုသာ ရွေးပေးပါ။", "🖼️");
      return;
    }

    if (state.photos.length >= MAX_PHOTOS) {
      showToast("အများဆုံး ရှစ်ပုံအထိသာ ထည့်နိုင်ပါတယ်။", "💡");
      return;
    }

    let accepted = 0;
    let tooLarge = 0;
    let failed = 0;

    for (let index = 0; index < imageFiles.length; index += 1) {
      if (state.photos.length >= MAX_PHOTOS) break;
      const file = imageFiles[index];

      if (file.size > MAX_FILE_SIZE) {
        tooLarge += 1;
        continue;
      }

      try {
        const source = await readFileAsDataURL(file);
        state.photos.push({
          id: "photo-" + Date.now() + "-" + index + "-" + Math.random().toString(36).slice(2, 7),
          src: source,
          art: null,
          caption: "",
          isExample: false
        });
        accepted += 1;
      } catch (error) {
        failed += 1;
      }
    }

    renderPhotoEditor();
    renderHero();

    if (accepted > 0) {
      showToast(
        toBurmeseNumber(accepted) + " ပုံ ထည့်ပြီးပါပြီ။ အောက်စာလေးတွေ ရေးနိုင်ပါတယ်။",
        "📸"
      );
    } else if (tooLarge > 0) {
      showToast("ပုံဖိုင်က အရမ်းကြီးနေပါတယ်။ ခြောက်မက်ဂါဘိုက်အောက် ရွေးပါ။", "⚠️");
    } else if (failed > 0) {
      showToast("ပုံဖိုင်တွေကို ဖတ်လို့မရပါဘူး။ ထပ်စမ်းကြည့်ပါ။", "⚠️");
    }
  }

  function updateScheduleFromInput() {
    const value = dom.surpriseAt.value;
    const parsed = parseLocalDateTime(value);
    state.surpriseAt = parsed ? value : "";
    updateScheduleSummary();
    refreshShareUI();
  }

  function copyTextFallback(text) {
    const helper = document.createElement("textarea");
    helper.value = text;
    helper.setAttribute("readonly", "");
    helper.style.position = "fixed";
    helper.style.top = "-9999px";
    helper.style.opacity = "0";
    document.body.appendChild(helper);
    helper.focus();
    helper.select();

    let copied = false;
    try {
      copied = document.execCommand("copy");
    } catch (error) {
      copied = false;
    }

    document.body.removeChild(helper);
    return copied;
  }

  async function copyShareLink() {
    const link = dom.shareLink.value;
    let copied = false;

    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(link);
        copied = true;
      }
    } catch (error) {
      copied = false;
    }

    if (!copied) copied = copyTextFallback(link);

    if (copied) {
      showToast("လင့်ခ်ကို ကူးယူပြီးပါပြီ", "💕");
    } else {
      dom.shareLink.focus();
      dom.shareLink.select();
      showToast("လင့်ခ်ကို ရွေးပြီး ကိုယ်တိုင်ကူးယူပါ။", "🔗");
    }
  }

  function bindBuilderEvents() {
    dom.startButtons.forEach(function (button) {
      button.addEventListener("click", showBuilder);
    });

    dom.backLandingButtons.forEach(function (button) {
      button.addEventListener("click", showLanding);
    });

    dom.nextButtons.forEach(function (button) {
      button.addEventListener("click", function () {
        if (validateStep(state.step)) {
          setStep(state.step + 1);
        }
      });
    });

    dom.backButtons.forEach(function (button) {
      button.addEventListener("click", function () {
        setStep(state.step - 1);
      });
    });

    dom.stepDots.forEach(function (dot) {
      dot.addEventListener("click", function () {
        const target = Number(dot.dataset.stepTarget);
        if (target <= state.maxStep) setStep(target);
      });
    });

    dom.nameOne.addEventListener("input", function () {
      state.name1 = dom.nameOne.value;
      setFieldError(dom.nameOne, dom.nameOneError, "");
      updateHeroState();
      updateMiniPreview();
    });

    dom.nameTwo.addEventListener("input", function () {
      state.name2 = dom.nameTwo.value;
      setFieldError(dom.nameTwo, dom.nameTwoError, "");
      updateHeroState();
      updateMiniPreview();
    });

    dom.startDate.addEventListener("input", function () {
      state.startDate = dom.startDate.value;
      setFieldError(dom.startDate, dom.startDateError, "");
      updateCounters();
      updateMiniPreview();
    });

    dom.momentInputs.forEach(function (input) {
      input.addEventListener("change", function () {
        if (!input.checked) return;
        state.moment = input.value;
        updateMiniPreview();
      });
    });

    dom.uploadZone.addEventListener("click", function () {
      dom.photoInput.click();
    });

    dom.photoInput.addEventListener("change", function () {
      handlePhotoFiles(dom.photoInput.files);
      dom.photoInput.value = "";
    });

    ["dragenter", "dragover"].forEach(function (eventName) {
      dom.uploadZone.addEventListener(eventName, function (event) {
        event.preventDefault();
        dom.uploadZone.classList.add("is-dragover");
      });
    });

    dom.uploadZone.addEventListener("dragleave", function (event) {
      if (!dom.uploadZone.contains(event.relatedTarget)) {
        dom.uploadZone.classList.remove("is-dragover");
      }
    });

    dom.uploadZone.addEventListener("drop", function (event) {
      event.preventDefault();
      dom.uploadZone.classList.remove("is-dragover");
      if (event.dataTransfer && event.dataTransfer.files) {
        handlePhotoFiles(event.dataTransfer.files);
      }
    });

    dom.photoEditorList.addEventListener("click", handlePhotoListClick);
    dom.photoEditorList.addEventListener("input", handlePhotoCaptionInput);

    dom.toneButtons.forEach(function (button) {
      button.addEventListener("click", function () {
        applyToneSamples(button.dataset.tone, true);
      });
    });

    dom.inspireBtn.addEventListener("click", function () {
      applyToneSamples(state.tone, true);
    });

    dom.messageFields.forEach(function (field, index) {
      field.addEventListener("input", function () {
        state.messages[index] = field.value;
        clearMessageError();
        updateMiniPreview();
      });
    });

    dom.themeInputs.forEach(function (input) {
      input.addEventListener("change", function () {
        if (!input.checked) return;
        state.theme = input.value;
        dom.miniPreview.dataset.theme = state.theme;
        dom.memoryView.dataset.theme = state.theme;
        updateMiniPreview();
      });
    });

    dom.revealInputs.forEach(function (input) {
      input.addEventListener("change", function () {
        if (!input.checked) return;
        state.reveal = input.value;
      });
    });

    dom.musicToggle.addEventListener("change", function () {
      state.music = dom.musicToggle.checked;
    });

    dom.surpriseAt.addEventListener("input", updateScheduleFromInput);
    dom.surpriseAt.addEventListener("change", updateScheduleFromInput);

    dom.clearSchedule.addEventListener("click", function () {
      dom.surpriseAt.value = "";
      state.surpriseAt = "";
      updateScheduleSummary();
      refreshShareUI();
      showToast("အံ့သြဖွယ်အချိန် သတ်မှတ်ချက်ကို ဖျက်လိုက်ပါပြီ။", "⏰");
    });

    dom.copyLink.addEventListener("click", copyShareLink);

    dom.openPreviewButtons.forEach(function (button) {
      button.addEventListener("click", function () {
        openPreviewFromBuilder(button);
      });
    });

    dom.demoButtons.forEach(function (button) {
      button.addEventListener("click", function () {
        openPreviewFromBuilder(button);
      });
    });

    document.getElementById("wizardForm").addEventListener("submit", function (event) {
      event.preventDefault();
    });

    window.setInterval(function () {
      updateCounters();
    }, 60000);
  }

  /* ---------------------------------------------------------
     Final memory page
     --------------------------------------------------------- */
  function renderMemoryDecor() {
    const symbols = state.theme === "night"
      ? ["✦", "✧", "·", "✧"]
      : state.theme === "floral"
        ? ["✿", "❀", "♡", "❁"]
        : ["♡", "♥", "✦", "♡"];
    const count = 18;
    let markup = "";

    for (let index = 0; index < count; index += 1) {
      const left = (index * 37 + 11) % 100;
      const top = (index * 53 + 9) % 92;
      const size = (state.theme === "night" ? 0.55 : 0.7) + ((index % 4) * 0.16);
      const delay = ((index * 7) % 36) / 10;
      const duration = 8 + (index % 6);
      const symbol = symbols[index % symbols.length];
      markup +=
        '<span class="deco" aria-hidden="true" style="left:' + left +
        '%;top:' + top + '%;font-size:' + size + 'rem;--delay:' + delay +
        's;--dur:' + duration + 's">' + symbol + '</span>';
    }

    dom.memoryDecor.innerHTML = markup;
  }

  function renderMemory() {
    const nameOne = state.name1.trim() || DATA.demo.name1;
    const nameTwo = state.name2.trim() || DATA.demo.name2;
    const start = parseISODate(state.startDate);
    const dateText = start ? formatDate(start) : "အမှတ်တရ စတင်ရန်";
    const isMonthsary = state.moment === "monthsary";
    const momentLabel = isMonthsary ? "လပတ်လည် အမှတ်တရ" : "နှစ်ပတ်လည် အမှတ်တရ";
    const photos = getDisplayPhotos();
    const messages = state.messages
      .map(function (message) { return String(message || "").trim(); })
      .filter(Boolean);

    dom.memoryView.dataset.theme = state.theme;
    dom.memoryView.dataset.reveal = state.reveal;

    dom.openingKicker.textContent = momentLabel;
    dom.openingSub.textContent = nameOne + " နဲ့ " + nameTwo + " အတွက်";
    dom.envelopeNames.textContent = nameOne + " & " + nameTwo;
    dom.envelopeDate.textContent = dateText;
    dom.scrollNames.textContent = nameOne + " & " + nameTwo;
    dom.scrollDate.textContent = dateText;

    dom.memoryMomentBadge.textContent = momentLabel;
    dom.memoryNames.innerHTML =
      escapeHTML(nameOne) + ' <span>+</span> ' + escapeHTML(nameTwo);
    dom.memorySince.textContent = start
      ? formatDate(start) + " ကတည်းက"
      : "ချစ်ခြင်းစတင်ခဲ့တဲ့နေ့";

    dom.memoryPhotos.innerHTML = photos.map(function (photo, index) {
      const caption = photo.caption
        ? '<figcaption>' + escapeHTML(photo.caption) + '</figcaption>'
        : "";
      return (
        '<figure class="memory-photo" data-reveal-item style="--reveal-delay:' +
          (index * 110) + 'ms">' +
          '<div class="memory-photo-frame">' +
            photoVisual(photo, photo.caption || "အမှတ်တရပုံ") +
          '</div>' +
          caption +
        '</figure>'
      );
    }).join("");

    if (messages.length) {
      dom.memoryMessagesSection.hidden = false;
      dom.memoryMessages.innerHTML = messages.map(function (message, index) {
        return (
          '<article class="memory-message" data-reveal-item style="--reveal-delay:' +
            (index * 130) + 'ms">' +
            '<p>' + messageText(message) + '</p>' +
          '</article>'
        );
      }).join("");
    } else {
      dom.memoryMessagesSection.hidden = true;
      dom.memoryMessages.innerHTML = "";
    }

    dom.memoryClosing.textContent =
      DATA.closing[state.moment] ||
      (isMonthsary ? "Happy Monthsary ချစ်လေး 🤍" : "Happy Anniversary ချစ်လေး 🤍");

    if (state.reveal === "scroll") {
      dom.openLetterBtn.innerHTML = '<span aria-hidden="true">📜</span> စာလိပ်လေးဖြေမယ်';
      dom.openHint.textContent = "စာလိပ်လေးထဲက အမှတ်တရတွေကို ဖွင့်ကြည့်ပါ";
    } else {
      dom.openLetterBtn.innerHTML = '<span aria-hidden="true">💌</span> စာအိတ်လေးဖွင့်မယ်';
      dom.openHint.textContent = "ချစ်စာလေးကို ဖွင့်ကြည့်ဖို့ နှိပ်လိုက်ပါ";
    }

    dom.memoryMusic.hidden = !state.music;
    dom.memoryMusic.classList.remove("is-playing");
    dom.memoryMusic.setAttribute("aria-pressed", "false");
    dom.memoryMusic.setAttribute("aria-label", "ဂီတဖွင့်ရန်");

    renderMemoryDecor();
    updateCounters();
  }

  function resetOpeningScene() {
    window.clearTimeout(revealTimer);
    window.clearTimeout(hideSceneTimer);
    if (revealObserver) {
      revealObserver.disconnect();
      revealObserver = null;
    }

    dom.revealScene.hidden = false;
    dom.revealScene.classList.remove("is-open", "is-gone");
    dom.memoryContent.hidden = true;
    dom.memoryContent.classList.remove("is-in");
    dom.openLetterBtn.disabled = false;
    dom.memoryView.scrollTop = 0;
  }

  function openMemoryPreview(trigger) {
    lastMemoryTrigger = trigger || null;
    renderMemory();
    resetOpeningScene();

    closeReplyModal({ skipFocus: true });
    dom.memoryView.hidden = false;
    document.body.classList.add("memory-open");
    document.title = state.name1.trim() + " & " + state.name2.trim() + " — Love Birds MM";

    window.setTimeout(function () {
      dom.openLetterBtn.focus({ preventScroll: true });
    }, 80);
  }

  function setupMemoryReveals() {
    const items = Array.from(dom.memoryContent.querySelectorAll("[data-reveal-item]"));
    items.forEach(function (item) {
      item.classList.remove("is-visible");
    });

    if (REDUCED_MOTION || !("IntersectionObserver" in window)) {
      items.forEach(function (item) {
        item.classList.add("is-visible");
      });
      return;
    }

    if (revealObserver) revealObserver.disconnect();

    revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          if (revealObserver) revealObserver.unobserve(entry.target);
        }
      });
    }, {
      root: dom.memoryView,
      threshold: 0.12,
      rootMargin: "0px 0px -32px 0px"
    });

    items.forEach(function (item) {
      revealObserver.observe(item);
    });
  }

  function openMemoryLetter() {
    if (!dom.revealScene || dom.revealScene.classList.contains("is-open")) return;
    dom.revealScene.classList.add("is-open");
    dom.openLetterBtn.disabled = true;
    window.clearTimeout(revealTimer);
    window.clearTimeout(hideSceneTimer);

    revealTimer = window.setTimeout(function () {
      dom.memoryContent.hidden = false;
      dom.memoryContent.classList.add("is-in");
      dom.revealScene.classList.add("is-gone");
      dom.memoryView.scrollTop = 0;
      setupMemoryReveals();

      hideSceneTimer = window.setTimeout(function () {
        dom.revealScene.hidden = true;
        dom.revealScene.classList.remove("is-gone");
      }, REDUCED_MOTION ? 20 : 430);
    }, REDUCED_MOTION ? 40 : 1080);
  }

  function closeMemoryPreview() {
    closeReplyModal({ skipFocus: true });
    if (revealObserver) {
      revealObserver.disconnect();
      revealObserver = null;
    }
    window.clearTimeout(revealTimer);
    window.clearTimeout(hideSceneTimer);

    dom.memoryView.hidden = true;
    dom.memoryView.style.overflow = "";
    document.body.classList.remove("memory-open", "modal-open");
    document.title = originalDocumentTitle;
    dom.memoryContent.hidden = true;
    dom.revealScene.hidden = false;
    dom.revealScene.classList.remove("is-open", "is-gone");

    showBuilder();

    if (lastMemoryTrigger && lastMemoryTrigger.offsetParent !== null) {
      lastMemoryTrigger.focus({ preventScroll: true });
    }
    lastMemoryTrigger = null;
  }

  /* ---------------------------------------------------------
     Reply modal
     --------------------------------------------------------- */
  function openReplyModal() {
    closeReplyModal({ skipFocus: true });
    dom.replyForm.reset();
    dom.replyForm.hidden = false;
    dom.replySuccess.hidden = true;
    dom.replyError.hidden = true;
    dom.replyText.classList.remove("is-invalid");
    dom.replyText.setAttribute("aria-invalid", "false");
    dom.replyModal.hidden = false;
    document.body.classList.add("modal-open");
    dom.memoryView.style.overflow = "hidden";

    window.setTimeout(function () {
      dom.replyText.focus({ preventScroll: true });
    }, 80);
  }

  function closeReplyModal(options) {
    const settings = options || {};
    if (dom.replyModal.hidden) return;
    dom.replyModal.hidden = true;
    document.body.classList.remove("modal-open");
    if (!dom.memoryView.hidden) dom.memoryView.style.overflow = "";
    if (!settings.skipFocus && !dom.memoryView.hidden) {
      dom.replyButton.focus({ preventScroll: true });
    }
  }

  function bindMemoryEvents() {
    dom.closeMemory.addEventListener("click", closeMemoryPreview);
    dom.openLetterBtn.addEventListener("click", openMemoryLetter);
    dom.envelopeStage.addEventListener("click", openMemoryLetter);
    dom.scrollStage.addEventListener("click", openMemoryLetter);

    dom.memoryMusic.addEventListener("click", function () {
      const isPlaying = dom.memoryMusic.classList.toggle("is-playing");
      dom.memoryMusic.setAttribute("aria-pressed", isPlaying ? "true" : "false");
      dom.memoryMusic.setAttribute(
        "aria-label",
        isPlaying ? "ဂီတပိတ်ရန်" : "ဂီတဖွင့်ရန်"
      );
    });

    dom.replyButton.addEventListener("click", openReplyModal);
    dom.closeReply.addEventListener("click", function () { closeReplyModal(); });
    dom.replyDone.addEventListener("click", function () { closeReplyModal(); });

    dom.replyText.addEventListener("input", function () {
      dom.replyError.hidden = true;
      dom.replyText.classList.remove("is-invalid");
      dom.replyText.setAttribute("aria-invalid", "false");
    });

    dom.replyForm.addEventListener("submit", function (event) {
      event.preventDefault();
      const reply = dom.replyText.value.trim();

      if (!reply) {
        dom.replyError.hidden = false;
        dom.replyText.classList.add("is-invalid");
        dom.replyText.setAttribute("aria-invalid", "true");
        dom.replyText.focus();
        return;
      }

      dom.replyError.hidden = true;
      dom.replyForm.hidden = true;
      dom.replySuccess.hidden = false;
      dom.replySuccess.querySelector("h3").setAttribute("tabindex", "-1");
      dom.replySuccess.querySelector("h3").focus({ preventScroll: true });
    });

    dom.replyModal.querySelectorAll("[data-close-reply]").forEach(function (element) {
      element.addEventListener("click", function () { closeReplyModal(); });
    });

    document.addEventListener("keydown", function (event) {
      if (event.key !== "Escape") return;
      if (!dom.replyModal.hidden) {
        closeReplyModal();
      } else if (!dom.memoryView.hidden) {
        closeMemoryPreview();
      }
    });
  }

  /* ---------------------------------------------------------
     Start
     --------------------------------------------------------- */
  function init() {
    hydrateForm();
    bindBuilderEvents();
    bindMemoryEvents();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
