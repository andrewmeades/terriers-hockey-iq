// =========================================================
// ORILLIA TERRIERS U11 SELECT — MAIN APPLICATION ENGINE V4
// Series 2 (160 Cards) • Diamond Chase • Coach Exclusives •
// Skill Achievements • On-Device Selfie Card + Share Placard •
// Custom Card Frames & Rink Themes (Pro Shop Puck Sinks)
// =========================================================
(function () {
  const STORAGE_KEY = "terriers_u11_state_v2_128";
  const SELFIE_STORAGE_KEY = "terriers_u11_selfie_local";
  const TOTAL_CARDS = window.NHL_CARDS.length;
  const CHASE_TOTAL = window.NHL_CARDS.filter((c) => c.rarity === "diamond" || c.rarity === "mythic").length;

  // Authorized Select Coaching Staff (case-insensitive Name PINs for 5-tap logo Clipboard)
  const COACH_ROSTER = {
    ANDREW: { code: "A", name: "Coach Andrew" },
    TIM:    { code: "T", name: "Coach Tim" },
    MATT:   { code: "M", name: "Coach Matt" },
    PAT:    { code: "P", name: "Coach Pat" },
    DAVE:   { code: "D", name: "Coach Dave" }
  };
  const COACH_BY_CHAR = { A: "Coach Andrew", T: "Coach Tim", M: "Coach Matt", P: "Coach Pat", D: "Coach Dave" };

  // Keep indices 0..8 identical to v3 for 100% code compatibility; index 9 = Diamond Chase!
  const PACK_CODE_MAP = ["ice", "gold", "leafs", "newcard", "holo", "mythic", "goalie", "defense", "forward", "diamond"];
  const PUCK_TIER_MAP = [0, 25, 50, 100, 150, 250];

  const COACH_CODES = {
    TERRIERS:   { pack: "gold",    pucks: 50,  msg: "Go Terriers! Gold All-Star Pack + 50 Pucks!" },
    RIMAROUND:  { pack: "gold",    pucks: 40,  msg: "Set Play Bonus! Gold Pack + 40 Pucks!" },
    HOUSE:      { pack: "gold",    pucks: 25,  msg: "Protect The House! Gold Pack + 25 Pucks!" },
    BOXPLUS1:   { pack: "ice",     pucks: 75,  msg: "Box + 1 Pro! Ice Pack + 75 Pucks!" },
    STOLARZ41:  { pack: "leafs",   pucks: 41,  msg: "Stolarz #41 Special! Leafs Fan Pack + 41 Pucks!" },
    BREAKOUT:   { pack: "newcard", pucks: 25,  msg: "Clean Breakout! Guaranteed NEW Pack + 25 Pucks!" },
    FINN83:     { pack: "gold",    pucks: 83,  msg: "Finn #83 Crease Lock! Gold All-Star Pack + 83 Pucks!" },
    MYTHICHUNT: { pack: "mythic",  pucks: 50,  msg: "🔥 Mythic Chase Pack + 50 Pucks! Good luck!" },
    SERIES2:    { pack: "diamond", pucks: 50,  msg: "💎 Series 2 Launch! Diamond Chase Pack + 50 Pucks!" },
    WINNING:    { pack: null,      pucks: 150, msg: "Big W Bonus! +150 Terrier Pucks!" }
  };

  const SHOP_PACKS = [
    { id: "diamond", name: "💎 Series 2 Diamond Chase Pack", price: 500, desc: "5.5% shot at a 💎 Diamond Chase (Zamboni, Ref, Mask, Tape Ball), 12% Mythic, 28% Holo + Series 2 boost!", btn: "btn-diamond", specialCls: "diamond-shop" },
    { id: "mythic",  name: "🔥 Mythic Chase Vault Pack",     price: 350, desc: "14% chance at a 99 OVR Mythic Chase + 2.5% Diamond + Guaranteed Gold or higher!", btn: "btn-mythic", specialCls: "mythic-shop" },
    { id: "newcard", name: "✨ Guaranteed NEW (Base–Gold)",   price: 300, desc: "Guarantees 1 missing Base/Silver/Gold card! (Holo, Mythic & Diamond must be pulled or traded!)", btn: "btn-holo" },
    { id: "leafs",   name: "🍁 Maple Leafs Fan Pack",         price: 150, desc: "All 3 cards are 2026-27 Toronto Maple Leafs (20 in set)!", btn: "btn-teal" },
    { id: "gold",    name: "🏆 All-Star Gold Pack",           price: 140, desc: "Strong odds for Gold & Holo + rare shot at Mythic/Diamond!", btn: "btn-gold" },
    { id: "goalie",  name: "🥅 Goalie Vault Pack",            price: 110, desc: "All 3 cards are NHL Goalies (31 in the set)!", btn: "btn-teal" },
    { id: "defense", name: "🛡️ Defensemen Pack",             price: 110, desc: "All 3 cards are shutdown & offensive D-men!", btn: "btn-teal" },
    { id: "forward", name: "🚀 Forwards Pack",                price: 110, desc: "All 3 cards are elite Centers & Wingers!", btn: "btn-teal" }
  ];

  const CARD_FRAMES = [
    { id: "default",       name: "Terriers Classic",  price: 0,    desc: "Clean Orillia Terriers teal border.", swatch: "linear-gradient(135deg,#0f766e,#09131e)", border: "#14b8a6" },
    { id: "ice_shatter",   name: "❄️ Ice Shatter",    price: 400,  desc: "Frosted crystalline cyan shimmer on your selfie card!", swatch: "linear-gradient(135deg,#bae6fd,#0284c7,#0f172a)", border: "#bae6fd" },
    { id: "neon_teal",     name: "⚡ Neon Arena",     price: 750,  desc: "Electric glowing Orillia Terriers teal arena border!", swatch: "linear-gradient(135deg,#2dd4bf,#0d9488,#042f2e)", border: "#2dd4bf" },
    { id: "playoff_flame", name: "🔥 Playoff Flame",  price: 1500, desc: "Blazing orange & crimson championship aura!", swatch: "linear-gradient(135deg,#fde047,#f97316,#991b1b)", border: "#fb923c" },
    { id: "diamond_prism", name: "💎 Diamond Prism",  price: 3500, desc: "Ultra-flex sparkling diamond-cut border for true grinders!", swatch: "linear-gradient(135deg,#ffffff,#38bdf8,#a855f7)", border: "#ffffff" }
  ];

  const RINK_THEMES = [
    { id: "classic",      name: "Arena Ice",            price: 0,    desc: "Classic Orillia Terriers home rink.", swatch: "linear-gradient(135deg,#1a3b52,#07131e)", bgTop: "#123447", bgMid: "#091622", bgBot: "#040a10", accent: "#14b8a6" },
    { id: "pond",         name: "🌲 Outdoor Pond",      price: 600,  desc: "Crisp winter blue outdoor pond hockey ice!", swatch: "linear-gradient(135deg,#38bdf8,#0c4a6e,#082f49)", bgTop: "#38bdf8", bgMid: "#0c4a6e", bgBot: "#082f49", accent: "#bae6fd" },
    { id: "whiteout",     name: "❄️ Playoff Whiteout",  price: 1200, desc: "Bright playoff spotlight whiteout arena!", swatch: "linear-gradient(135deg,#e2e8f0,#94a3b8,#334155)", bgTop: "#cbd5e1", bgMid: "#64748b", bgBot: "#1e293b", accent: "#ffffff" },
    { id: "midnight",     name: "🌌 Midnight Neon",     price: 2500, desc: "Obsidian dark ice with electric magenta & teal!", swatch: "linear-gradient(135deg,#4c1d95,#090612,#be185d)", bgTop: "#312e81", bgMid: "#090612", bgBot: "#02040a", accent: "#f472b6" },
    { id: "championship", name: "🏆 Championship Gold", price: 5000, desc: "Prestige black-and-gold championship ice!", swatch: "linear-gradient(135deg,#b45309,#1c1206,#fde047)", bgTop: "#78350f", bgMid: "#1c1206", bgBot: "#090704", accent: "#fde047" }
  ];

  // ---------- Default State ----------
  function defaultState() {
    return {
      name: "Terrier",
      num: 83,
      pos: "G",
      pucks: 0,
      starterClaimed: false,
      masteryHoloClaimed: false,
      shiftsCompleted: 0,
      totalCorrect: 0,
      totalAnswered: 0,
      perfectStreak: 0,
      setPlayPerfect: false,
      cards: {},         // { cardId: count }
      mastered: {},      // { defense: true, ... }
      redeemedCodes: {}, // { CODE: true }
      claimedTrades: {}, // { TRD_NORMALIZED: true }
      sentTrades: [],    // [{ code, cardName, cardId, ts }]
      achievements: {},  // { trade1: true, setplay5: true, ... }
      unlockedFrames: ["default"],
      activeFrame: "default",
      unlockedThemes: ["classic"],
      activeTheme: "classic",
      lineup: { LW: null, C: null, RW: null, LD: null, RD: null, G: null },
      voiceOn: true,
      sfxOn: true,
      cardsSinceBackup: 0,
      needsBackupNudge: false
    };
  }

  let state = defaultState();
  let localSelfieDataUrl = null;
  let pendingAchievementsQueue = [];
  window.AppState = state;

  function loadSelfie() {
    try {
      const s = localStorage.getItem(SELFIE_STORAGE_KEY);
      localSelfieDataUrl = (s && s.startsWith("data:image/")) ? s : null;
    } catch (_) {
      localSelfieDataUrl = null;
    }
  }

  function saveSelfie(dataUrl) {
    localSelfieDataUrl = dataUrl || null;
    try {
      if (localSelfieDataUrl) localStorage.setItem(SELFIE_STORAGE_KEY, localSelfieDataUrl);
      else localStorage.removeItem(SELFIE_STORAGE_KEY);
    } catch (_) {
      showToast("Storage full—couldn't save selfie locally.");
    }
  }

  function loadState() {
    loadSelfie();
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        state = Object.assign(defaultState(), parsed);
        state.cards = state.cards || {};
        state.mastered = state.mastered || {};
        state.redeemedCodes = state.redeemedCodes || {};
        state.claimedTrades = state.claimedTrades || {};
        state.achievements = state.achievements || {};
        state.sentTrades = Array.isArray(state.sentTrades) ? state.sentTrades : [];
        state.unlockedFrames = Array.isArray(state.unlockedFrames) ? state.unlockedFrames : ["default"];
        if (!state.unlockedFrames.includes("default")) state.unlockedFrames.unshift("default");
        state.unlockedThemes = Array.isArray(state.unlockedThemes) ? state.unlockedThemes : ["classic"];
        if (!state.unlockedThemes.includes("classic")) state.unlockedThemes.unshift("classic");
        state.lineup = Object.assign({ LW: null, C: null, RW: null, LD: null, RD: null, G: null }, state.lineup || {});
      }
    } catch (_) {}
    sanitizeLineup();
    window.AppState = state;
  }

  function saveState() {
    window.AppState = state;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {}
  }

  // ---------- Utility Helpers ----------
  const $ = (id) => document.getElementById(id);

  let toastTimer = null;
  function showToast(msg) {
    const el = $("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2900);
  }

  function copyOrPrompt(text, successMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text)
        .then(() => showToast(successMsg))
        .catch(() => prompt("Copy this:", text));
    } else {
      prompt("Copy this:", text);
    }
  }

  function shareText(title, text) {
    if (navigator.share) {
      navigator.share({ title, text }).catch(() => {});
    } else {
      copyOrPrompt(text, "Copied! Paste into a text or team chat!");
    }
  }

  function isPackDroppable(card) {
    return card && card.pool !== "coach" && card.pool !== "achievement";
  }

  function uniqueCardCount() {
    return Object.keys(state.cards).filter((k) => state.cards[k] > 0 && getCardById(Number(k))).length;
  }

  function chaseOwnedCount() {
    return window.NHL_CARDS.filter((c) => (c.rarity === "diamond" || c.rarity === "mythic") && state.cards[c.id] > 0).length;
  }

  function masteredCount() {
    return ["defense", "goalie", "center", "wingers", "mix"].filter((t) => state.mastered[t]).length;
  }

  function getCardById(id) {
    if (id === "MY_CARD") return buildPersonalCard();
    return window.NHL_CARDS.find((c) => c.id === Number(id)) || null;
  }

  function buildPersonalCard() {
    const m = masteredCount();
    const s = state.shiftsCompleted || 0;
    const acc = state.totalAnswered > 0 ? Math.round((state.totalCorrect / state.totalAnswered) * 100) : 84;
    let rarity = "base", ovr = 84, stageLabel = "Base 84 OVR", nextGoal = "Complete 2 shifts or master 1 track → Silver 89 OVR!";
    let c1 = "#0f766e", c2 = "#111827", trait = "🏒 U11 Select Rookie";

    if (m >= 5) {
      rarity = "mythic"; ovr = 99; stageLabel = "99 OVR Mythic Terriers Legend!";
      nextGoal = "MAX LEVEL! All 5 Position Tracks Mastered!";
      c1 = "#0d9488"; c2 = "#7e22ce"; trait = "👑 Full-Ice Terriers Captain";
    } else if (m >= 3 || s >= 5) {
      rarity = "gold"; ovr = 94; stageLabel = "All-Star Gold 94 OVR";
      nextGoal = "Master all 5 Position Tracks → 99 OVR Mythic Legend!";
      c1 = "#0f766e"; c2 = "#b45309"; trait = "⭐ Box + 1 Playmaker";
    } else if (m >= 1 || s >= 2) {
      rarity = "silver"; ovr = 89; stageLabel = "Silver Shine 89 OVR";
      nextGoal = "Master 3 tracks or complete 5 shifts → Gold 94 OVR!";
      c1 = "#0f766e"; c2 = "#334155"; trait = "⚡ Rising Terrier";
    }

    const iq = Math.min(99, Math.max(82, Math.round((ovr + acc) / 2)));
    const isGoalie = state.pos === "G";
    const stats = isGoalie
      ? { IQ: iq, POS: Math.min(99, ovr + 1), REF: ovr, GLV: Math.min(99, ovr - 1) }
      : { IQ: iq, SPD: ovr, SHT: Math.min(99, ovr - 1), DEF: Math.min(99, ovr + 1) };

    return {
      id: "MY_CARD",
      isPersonal: true,
      hasSelfie: !!localSelfieDataUrl,
      img: localSelfieDataUrl || "logo.png",
      frame: state.activeFrame || "default",
      name: state.name || "Terrier",
      team: "ORL",
      pos: state.pos || "G",
      num: state.num || 83,
      ovr,
      rarity,
      c1,
      c2,
      trait,
      highlight: "Orillia Terriers U11 • " + s + " Shifts • " + m + "/5 Mastered",
      stageLabel,
      nextGoal,
      stats
    };
  }

  // ---------- Skill-Locked Achievement Engine (#134-#138) ----------
  function evaluateAchievements(triggerPopup = true) {
    const checks = [
      { key: "trade1",   cardId: 134, met: (state.sentTrades.length > 0 || Object.keys(state.claimedTrades).length > 0) },
      { key: "setplay5", cardId: 135, met: !!state.setPlayPerfect },
      { key: "streak3",  cardId: 136, met: (state.perfectStreak || 0) >= 3 },
      { key: "master5",  cardId: 137, met: masteredCount() >= 5 },
      { key: "shifts20", cardId: 138, met: (state.shiftsCompleted || 0) >= 20 }
    ];

    const newlyUnlocked = [];
    checks.forEach((chk) => {
      if (chk.met && !state.achievements[chk.key]) {
        state.achievements[chk.key] = true;
        const card = getCardById(chk.cardId);
        if (card) {
          if (!state.cards[card.id]) {
            state.cards[card.id] = 1;
            state.cardsSinceBackup++;
            state.needsBackupNudge = true;
          }
          newlyUnlocked.push(card);
        }
      }
    });

    if (newlyUnlocked.length > 0) {
      saveState();
      refreshHeader();
      if (triggerPopup) {
        newlyUnlocked.forEach((c) => pendingAchievementsQueue.push(c));
        flushAchievementQueue();
      } else {
        showToast(`🏆 Unlocked ${newlyUnlocked.length} Series 2 Achievement Card${newlyUnlocked.length > 1 ? "s" : ""}! Check your Binder!`);
      }
    }
  }

  function flushAchievementQueue() {
    if (activePack || $("packOverlay").classList.contains("open")) return;
    if (pendingAchievementsQueue.length === 0) return;
    const card = pendingAchievementsQueue.shift();
    // Card is already added to state.cards by evaluateAchievements, so show reveal without double-granting!
    openAlreadyOwnedSpecialReveal(card, "🏆 ACHIEVEMENT UNLOCKED!", "ACHIEVEMENT", "pack-holo");
  }

  // ---------- Offline Signed Code Engine (TRD-... Trades & OTR-... Coach Rewards) ----------
  const NONCE_ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

  function randomNonce(len) {
    let out = "";
    for (let i = 0; i < len; i++) {
      out += NONCE_ALPHABET[Math.floor(Math.random() * NONCE_ALPHABET.length)];
    }
    return out;
  }

  function computeSig3(payload) {
    const str = "ORILLIA-TERRIERS-U11-26:" + payload;
    let h = 0x811c9dc5;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 0x01000193);
    }
    return ((h >>> 0) % 46656).toString(36).toUpperCase().padStart(3, "0");
  }

  function generateTradeCode(cardId) {
    const cid36 = Number(cardId).toString(36).toUpperCase().padStart(2, "0");
    const nonce = randomNonce(3);
    const body = "T" + cid36 + nonce;
    const sig = computeSig3(body);
    return `TRD-${cid36}-${nonce}-${sig}`;
  }

  function parseTradeCode(raw) {
    const clean = String(raw || "").toUpperCase().replace(/[^A-Z0-9]/g, "");
    if (!clean.startsWith("TRD") || clean.length !== 11) return null;
    const cid36 = clean.slice(3, 5);
    const nonce = clean.slice(5, 8);
    const sig = clean.slice(8, 11);
    const body = "T" + cid36 + nonce;
    if (computeSig3(body) !== sig) return null;
    const cardId = parseInt(cid36, 36);
    const card = getCardById(cardId);
    if (!card || card.isPersonal) return null;
    return { normalized: clean, cardId, card, nonce };
  }

  function generateCoachPackCode(packIdx, puckTierIdx, coachChar) {
    const nonce = randomNonce(2);
    const body = `P${packIdx}${puckTierIdx}${coachChar}${nonce}`;
    const sig = computeSig3(body);
    return `OTR-P${packIdx}${puckTierIdx}${coachChar}-${nonce}-${sig}`;
  }

  function generateCoachCardCode(cardId, puckTierIdx, coachChar) {
    const cid36 = Number(cardId).toString(36).toUpperCase().padStart(2, "0");
    const nonce = randomNonce(2);
    const body = `C${cid36}${puckTierIdx}${coachChar}${nonce}`;
    const sig = computeSig3(body);
    return `OTR-C${cid36}${puckTierIdx}${coachChar}-${nonce}-${sig}`;
  }

  function parseCoachDynamicCode(raw) {
    const clean = String(raw || "").toUpperCase().replace(/[^A-Z0-9]/g, "");
    if (!clean.startsWith("OTR")) return null;
    const kind = clean[3];
    if (kind === "P" && clean.length === 12) {
      const packIdx = Number(clean[4]);
      const puckTier = Number(clean[5]);
      const coachChar = clean[6];
      const nonce = clean.slice(7, 9);
      const sig = clean.slice(9, 12);
      const body = `P${packIdx}${puckTier}${coachChar}${nonce}`;
      if (computeSig3(body) !== sig) return null;
      const packType = PACK_CODE_MAP[packIdx];
      const pucks = PUCK_TIER_MAP[puckTier];
      const coachName = COACH_BY_CHAR[coachChar];
      if (!packType || pucks === undefined || !coachName) return null;
      return { normalized: clean, kind: "pack", packType, pucks, coachName };
    }
    if (kind === "C" && clean.length === 13) {
      const cid36 = clean.slice(4, 6);
      const puckTier = Number(clean[6]);
      const coachChar = clean[7];
      const nonce = clean.slice(8, 10);
      const sig = clean.slice(10, 13);
      const body = `C${cid36}${puckTier}${coachChar}${nonce}`;
      if (computeSig3(body) !== sig) return null;
      const cardId = parseInt(cid36, 36);
      const card = getCardById(cardId);
      const pucks = PUCK_TIER_MAP[puckTier];
      const coachName = COACH_BY_CHAR[coachChar];
      if (!card || card.isPersonal || pucks === undefined || !coachName) return null;
      return { normalized: clean, kind: "card", card, cardId, pucks, coachName };
    }
    return null;
  }

  // ---------- 3-Layer Save Shield (Compact OT2- Locker Key — Selfie Excluded!) ----------
  function encodeLockerKey() {
    const payload = {
      v: 5,
      n: state.name,
      j: state.num,
      p: state.pos,
      pk: state.pucks,
      sc: state.starterClaimed ? 1 : 0,
      mh: state.masteryHoloClaimed ? 1 : 0,
      sh: state.shiftsCompleted,
      tc: state.totalCorrect,
      ta: state.totalAnswered,
      ps: state.perfectStreak,
      sp: state.setPlayPerfect ? 1 : 0,
      c: state.cards,
      m: Object.keys(state.mastered).filter((k) => state.mastered[k]),
      rc: Object.keys(state.redeemedCodes).filter((k) => state.redeemedCodes[k]),
      ct: Object.keys(state.claimedTrades).filter((k) => state.claimedTrades[k]),
      ac: Object.keys(state.achievements).filter((k) => state.achievements[k]),
      uf: state.unlockedFrames,
      af: state.activeFrame,
      ut: state.unlockedThemes,
      at: state.activeTheme,
      l: state.lineup
    };
    const json = JSON.stringify(payload);
    const b64 = btoa(unescape(encodeURIComponent(json)));
    return "OT2-" + b64;
  }

  function decodeLockerKey(raw) {
    const trimmed = String(raw || "").trim();
    if (!trimmed || !trimmed.startsWith("OT2-")) throw new Error("Invalid key");
    const json = decodeURIComponent(escape(atob(trimmed.slice(4))));
    const d = JSON.parse(json);
    state.name = d.n || "Terrier";
    state.num = Number(d.j) || 83;
    state.pos = d.p || "G";
    state.pucks = Number(d.pk) || 0;
    state.starterClaimed = !!d.sc;
    state.masteryHoloClaimed = !!d.mh;
    state.shiftsCompleted = Number(d.sh) || 0;
    state.totalCorrect = Number(d.tc) || 0;
    state.totalAnswered = Number(d.ta) || 0;
    state.perfectStreak = Number(d.ps) || 0;
    state.setPlayPerfect = !!d.sp;
    state.cards = d.c || {};
    state.mastered = {};
    (d.m || []).forEach((k) => { state.mastered[k] = true; });
    state.redeemedCodes = {};
    (d.rc || []).forEach((k) => { state.redeemedCodes[k] = true; });
    state.claimedTrades = {};
    (d.ct || []).forEach((k) => { state.claimedTrades[k] = true; });
    state.achievements = {};
    (d.ac || []).forEach((k) => { state.achievements[k] = true; });
    state.unlockedFrames = Array.isArray(d.uf) ? d.uf : ["default"];
    if (!state.unlockedFrames.includes("default")) state.unlockedFrames.unshift("default");
    state.activeFrame = d.af || "default";
    state.unlockedThemes = Array.isArray(d.ut) ? d.ut : ["classic"];
    if (!state.unlockedThemes.includes("classic")) state.unlockedThemes.unshift("classic");
    state.activeTheme = d.at || "classic";
    state.lineup = Object.assign({ LW: null, C: null, RW: null, LD: null, RD: null, G: null }, d.l || {});
    sanitizeLineup();
    state.cardsSinceBackup = 0;
    state.needsBackupNudge = false;
  }

  // ---------- Metallic Chrome & Foil Card Renderers (v4.1) ----------
  function getCardColorVars(card) {
    return `--c1:${card.c1 || "#0f2942"};--c2:${card.c2 || "#09131e"};`;
  }

  function renderTeamCrestHTML(card, isLocked = false, lazy = false) {
    const teamCode = isLocked ? (
      card.rarity === "diamond" ? "ICE"
      : (card.rarity === "mythic" ? "MYT"
      : (card.rarity === "coach" ? "ORL"
      : (card.rarity === "achievement" ? "ORL" : card.team)))
    ) : card.team;

    if (isLocked && card.rarity !== "coach" && card.rarity !== "achievement") {
      return `<div class="team-crest-box"><span class="team-crest-code">${teamCode}</span></div>`;
    }

    const logoSrc = window.getTeamLogoUrl(card.team);
    const orlCls = card.team === "ORL" ? " orl-crest" : "";
    const lazyAttr = lazy ? ' loading="lazy" decoding="async"' : ' decoding="async"';
    return `
      <div class="team-crest-box">
        <span class="team-crest-code">${card.team}</span>
        <img src="${logoSrc}" alt="${card.team}" class="team-crest-img${orlCls}"${lazyAttr} onerror="this.style.display='none';" />
      </div>
    `;
  }

  function renderOvrShieldHTML(ovrVal, label = "OVR") {
    return `
      <div class="ovr-shield-wrap">
        <div class="ovr-shield">
          <div class="num">${ovrVal}</div>
          <div class="lbl">${label}</div>
        </div>
      </div>
    `;
  }

  function renderFoilLayersHTML() {
    return `
      <div class="foil-cracked"></div>
      <div class="foil-prism"></div>
      <div class="foil-glare"></div>
      <div class="foil-sparkle"></div>
    `;
  }

  function renderHeroCardHTML(card) {
    const rMeta = window.RARITY_META[card.rarity] || window.RARITY_META.base;
    const colorVars = getCardColorVars(card);
    const frameCls = (card.isPersonal && card.frame && card.frame !== "default") ? (" frame-" + card.frame) : "";
    const serial = card.isPersonal
      ? "TERRIER #00"
      : "#" + String(card.id).padStart(3, "0") + "/" + TOTAL_CARDS;

    let portraitHTML = "";
    if (card.isPersonal) {
      if (card.hasSelfie) {
        portraitHTML = `
          <img src="${card.img}" alt="${card.name}" class="hc-portrait selfie-circle" />
          <img src="logo.png" alt="Orillia Terriers" class="selfie-corner-crest" />
        `;
      } else {
        portraitHTML = `<img src="logo.png" alt="Orillia Terriers" class="hc-portrait" style="width:128px;height:128px;margin-bottom:10px;background:#fff;border-radius:50%;padding:10px;border:3px solid #14b8a6;" />`;
      }
    } else {
      const src = window.getCardImageUrl(card);
      portraitHTML = `<img src="${src}" alt="${card.name}" class="hc-portrait"
           onerror="this.style.display='none';this.nextElementSibling.style.display='flex';" />
         <div class="hc-jersey-fallback" style="display:none;margin-bottom:14px;">
           <span class="jnum">#${card.num}</span>
           <span class="jteam">${card.team} • ${card.pos}</span>
         </div>`;
    }

    const statEntries = Object.entries(card.stats || {}).map(([k, v]) => `
      <div class="stat-row">
        <div class="stat-top"><span>${k}</span><span>${v}</span></div>
        <div class="stat-bar"><div style="width:${Math.min(100, v)}%;"></div></div>
      </div>
    `).join("");

    return `
      <div class="hockey-card hero-card rarity-${card.rarity}${frameCls}" style="${colorVars}">
        <div class="hc-inner">
          <div class="hc-arena-bg"></div>
          <div class="card-watermark">#${card.num}</div>
          ${renderFoilLayersHTML()}

          <div class="hc-stage">
            <div class="hc-top">
              ${renderTeamCrestHTML(card, false)}
              <div class="hc-top-mid">
                <span class="hc-rarity">${rMeta.label}</span>
              </div>
              ${renderOvrShieldHTML(card.ovr, "OVR")}
            </div>

            <div class="hc-portrait-wrap">
              <div class="hc-spotlight"></div>
              ${portraitHTML}
            </div>
          </div>

          <div class="hc-plate">
            <div class="hc-name-row">
              <div class="hc-name">${card.name}</div>
              <div class="hc-num">#${card.num}</div>
            </div>
            <div class="hc-submeta">
              <span class="hc-trait">${card.trait}</span>
              <span class="hc-pos-pill">${card.team} • ${card.pos}</span>
            </div>
            <div class="hc-highlight">${card.highlight}</div>
            <div class="hc-stats">${statEntries}</div>
            <div class="hc-footer">
              <span>ORILLIA TERRIERS U11</span>
              <span>${serial}</span>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function renderMiniCardHTML(card, count, locked = false, showStackEdges = false) {
    const isSpecialLocked = locked && (card.rarity === "diamond" || card.rarity === "mythic" || card.rarity === "coach" || card.rarity === "achievement");
    const lockedExtraCls = isSpecialLocked ? (" locked-" + card.rarity) : "";
    const frameCls = (!locked && card.isPersonal && card.frame && card.frame !== "default") ? (" frame-" + card.frame) : "";
    const colorVars = locked ? "" : getCardColorVars(card);

    let imgHTML = "";
    if (locked) {
      const ico = card.rarity === "diamond" ? "💎"
        : (card.rarity === "mythic" ? "🔥"
        : (card.rarity === "coach" ? "📋"
        : (card.rarity === "achievement" ? "🏆" : "🔒")));
      imgHTML = `<div style="font-size:28px;opacity:${isSpecialLocked ? 0.94 : 0.45};">${ico}</div>`;
    } else if (card.isPersonal) {
      imgHTML = card.hasSelfie
        ? `<img src="${card.img}" alt="${card.name}" class="mini-img selfie-circle" />`
        : `<img src="logo.png" alt="Terriers" class="mini-img" style="width:66px;height:66px;margin-bottom:8px;background:#fff;border-radius:50%;padding:5px;" />`;
    } else {
      const src = window.getCardImageUrl(card);
      imgHTML = `<img src="${src}" alt="${card.name}" class="mini-img" loading="lazy" decoding="async"
           onerror="this.style.display='none';this.nextElementSibling.style.display='flex';" />
         <div class="hc-jersey-fallback" style="display:none;width:54px;height:54px;border-width:2px;margin-bottom:10px;">
           <span style="font-size:16px;">#${card.num}</span>
         </div>`;
    }

    const lockedNameLabel = card.rarity === "diamond" ? "DIAMOND CHASE"
      : (card.rarity === "mythic" ? "MYTHIC CHASE"
      : (card.rarity === "coach" ? card.name
      : (card.rarity === "achievement" ? card.name : "???")));

    const cardInner = `
      <div class="hockey-card mini-card rarity-${locked ? "base" : card.rarity}${frameCls} ${locked ? "locked" : ""}${lockedExtraCls}" style="${colorVars}">
        <div class="hc-inner">
          ${locked ? "" : `<div class="hc-arena-bg"></div>`}
          <div class="mini-stage">
            <div class="mini-top">
              ${renderTeamCrestHTML(card, locked, true)}
              ${renderOvrShieldHTML(locked ? "??" : card.ovr, "OVR")}
            </div>
            <div class="mini-img-wrap">${imgHTML}</div>
          </div>
          <div class="mini-plate">
            <div class="mini-name">${locked ? lockedNameLabel : card.name}</div>
            <div class="mini-sub">${card.pos} • #${card.num}</div>
          </div>
        </div>
      </div>
    `;

    if (!showStackEdges || locked || count < 2) {
      return cardInner;
    }

    const stackClass = count >= 3 ? "stack-3" : "stack-2";
    const edgeClass = "edge-" + card.rarity;
    return `
      <div class="dupe-stack-wrap ${stackClass}">
        <span class="qty-pill">x${count}</span>
        <span class="trade-chip-mini">🤝 TRADE</span>
        ${count >= 3 ? `<div class="dupe-edge e2 ${edgeClass}"></div>` : ""}
        <div class="dupe-edge e1 ${edgeClass}"></div>
        ${cardInner}
      </div>
    `;
  }

  // ---------- Interactive 3D Foil Tilt + Specular Glare + Mobile Gyroscope ----------
  let activeTiltCard = null;

  function applyCardTilt(hc, nx, ny) {
    if (!hc) return;
    const clampedX = Math.max(-1, Math.min(1, nx));
    const clampedY = Math.max(-1, Math.min(1, ny));
    hc.classList.add("is-tilting");
    hc.style.transform = `perspective(900px) rotateY(${(clampedX * 15).toFixed(2)}deg) rotateX(${(-clampedY * 13).toFixed(2)}deg)`;
    hc.style.setProperty("--mx", `${(50 + clampedX * 42).toFixed(1)}%`);
    hc.style.setProperty("--my", `${(50 + clampedY * 42).toFixed(1)}%`);
    hc.style.setProperty("--bg-x", `${(50 - clampedX * 45).toFixed(1)}%`);
    hc.style.setProperty("--bg-y", `${(50 - clampedY * 45).toFixed(1)}%`);
  }

  function resetCardTilt(hc) {
    if (!hc) return;
    hc.classList.remove("is-tilting");
    hc.style.transform = "";
    hc.style.setProperty("--mx", "50%");
    hc.style.setProperty("--my", "24%");
  }

  function attachFoilTilt(hc) {
    activeTiltCard = hc || null;
    if (!hc) return;
    const handlePointer = (clientX, clientY) => {
      const r = hc.getBoundingClientRect();
      if (!r.width || !r.height) return;
      const nx = ((clientX - r.left) / r.width - 0.5) * 2;
      const ny = ((clientY - r.top) / r.height - 0.5) * 2;
      applyCardTilt(hc, nx, ny);
    };
    hc.onmousemove = (e) => handlePointer(e.clientX, e.clientY);
    hc.ontouchmove = (e) => {
      if (e.touches && e.touches[0]) handlePointer(e.touches[0].clientX, e.touches[0].clientY);
    };
    hc.onmouseleave = () => resetCardTilt(hc);
    hc.ontouchend = () => resetCardTilt(hc);
  }

  // Passive mobile gyroscope shimmer (works automatically on Android Chrome when tilting phone!)
  if (typeof window !== "undefined" && "DeviceOrientationEvent" in window) {
    window.addEventListener("deviceorientation", (e) => {
      if (!activeTiltCard || !document.body.contains(activeTiltCard)) return;
      if (e.gamma === null || e.beta === null) return;
      const gx = Math.max(-1, Math.min(1, e.gamma / 28));
      const gy = Math.max(-1, Math.min(1, (e.beta - 42) / 28));
      activeTiltCard.style.setProperty("--mx", `${(50 + gx * 42).toFixed(1)}%`);
      activeTiltCard.style.setProperty("--my", `${(40 + gy * 42).toFixed(1)}%`);
      activeTiltCard.style.setProperty("--bg-x", `${(50 - gx * 48).toFixed(1)}%`);
      activeTiltCard.style.setProperty("--bg-y", `${(50 - gy * 48).toFixed(1)}%`);
    }, { passive: true });
  }

  // ---------- Navigation & UI Refresh ----------
  let activeZoneFilter = "all";
  let activeBinderFilter = "all";
  let binderSearchText = "";
  let activeShopTab = "packs";

  function switchView(viewId) {
    window.TerriersAudio.stopVoice();
    document.querySelectorAll(".view").forEach((v) => v.classList.remove("active"));
    const target = $(viewId);
    if (target) target.classList.add("active");

    document.querySelectorAll(".nav-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.tab === viewId);
    });

    if (viewId === "viewLobby") renderLobby();
    if (viewId === "viewBinder") renderBinder();
    if (viewId === "viewShop") renderShop();
    if (viewId === "viewLineup") renderLineup();
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  function refreshHeader() {
    $("hdrPucks").textContent = state.pucks;
    $("hdrCards").textContent = uniqueCardCount() + "/" + TOTAL_CARDS;
    $("hdrChase").textContent = chaseOwnedCount() + "/" + CHASE_TOTAL;
    $("playerTagChip").textContent = `${state.name} #${state.num} (${state.pos}) ✏️`;

    const vb = $("btnToggleVoice");
    vb.classList.toggle("active", state.voiceOn);
    vb.classList.toggle("muted", !state.voiceOn);

    const sb = $("btnToggleSfx");
    sb.classList.toggle("active", state.sfxOn);
    sb.classList.toggle("muted", !state.sfxOn);
  }

  function renderLobby() {
    refreshHeader();
    $("welcomeBanner").style.display = state.starterClaimed ? "none" : "flex";

    const showNudge = state.needsBackupNudge && uniqueCardCount() >= 3;
    $("backupNudge").style.display = showNudge ? "flex" : "none";

    ["defense", "goalie", "center", "wingers", "mix"].forEach((track) => {
      const card = document.querySelector(`.pos-card[data-track="${track}"]`);
      if (!card) return;
      const isM = !!state.mastered[track];
      card.classList.toggle("mastered", isM);
      const badge = card.querySelector(".master-badge");
      if (badge) badge.style.display = isM ? "inline-block" : "none";
    });

    const mc = masteredCount();
    $("masteryCount").textContent = mc;
    $("masteryFill").style.width = (mc / 5) * 100 + "%";
    const claimBtn = $("btnClaimMasteryHolo");
    if (mc >= 5 && !state.masteryHoloClaimed) {
      claimBtn.style.display = "flex";
      $("masteryRewardText").textContent = "READY TO CLAIM!";
    } else if (state.masteryHoloClaimed) {
      claimBtn.style.display = "none";
      $("masteryRewardText").textContent = "🌈 Master Pack Claimed!";
    } else {
      claimBtn.style.display = "none";
      $("masteryRewardText").textContent = "5/5 → Free 🌈 Holo Pack!";
    }
  }

  // ---------- Shift Gameplay & Rink Canvas ----------
  let currentShift = null;
  let rinkAnimFrame = null;
  let animStartTime = 0;
  let lastBadgePositions = [];

  function pickPlaysForShift(track, zone) {
    let pool = window.ALL_PLAYS.slice();
    if (zone !== "all") {
      pool = pool.filter((p) => p.zone === zone);
    }
    if (track !== "mix") {
      const byTrack = pool.filter((p) => p.track === track);
      if (byTrack.length >= 5) {
        pool = byTrack;
      } else if (byTrack.length > 0) {
        const extra = window.ALL_PLAYS.filter((p) => p.track === track && !byTrack.includes(p));
        pool = byTrack.concat(shuffle(extra).slice(0, 5 - byTrack.length));
      } else {
        pool = window.ALL_PLAYS.filter((p) => p.track === track);
      }
    } else if (zone === "all") {
      const dz = shuffle(pool.filter((p) => p.zone === "dzone")).slice(0, 2);
      const nz = shuffle(pool.filter((p) => p.zone === "nzone")).slice(0, 1);
      const oz = shuffle(pool.filter((p) => p.zone === "ozone")).slice(0, 1);
      const sp = shuffle(pool.filter((p) => p.zone === "setplay")).slice(0, 1);
      return shuffle(dz.concat(nz, oz, sp));
    }
    return shuffle(pool).slice(0, 5);
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function startShift(track) {
    const plays = pickPlaysForShift(track, activeZoneFilter);
    currentShift = {
      track,
      zone: activeZoneFilter,
      plays,
      idx: 0,
      results: [],
      missedPlay: null,
      pucksEarned: 0,
      answered: false,
      chosenIdx: null,
      inOvertime: false,
      overtimeWon: false,
      packClaimed: false
    };
    switchView("viewShift");
    loadCurrentPlay();
  }

  function startOvertimeRedemption() {
    if (!currentShift || !currentShift.missedPlay) return;
    window.TerriersAudio.playOvertimeSiren();
    currentShift.inOvertime = true;
    currentShift.answered = false;
    currentShift.chosenIdx = null;
    switchView("viewShift");
    loadCurrentPlay();
  }

  function getActivePlay() {
    if (!currentShift) return null;
    return currentShift.inOvertime ? currentShift.missedPlay : currentShift.plays[currentShift.idx];
  }

  const ZONE_LABELS = {
    dzone: "🛡️ D-Zone (Box + 1)",
    nzone: "⚡ Neutral Zone",
    ozone: "🚨 Offensive Zone",
    setplay: "📋 Terriers Set Play"
  };

  function loadCurrentPlay() {
    const play = getActivePlay();
    if (!play) return;
    currentShift.answered = false;
    currentShift.chosenIdx = null;

    const dotsEl = $("shiftDots");
    if (currentShift.inOvertime) {
      dotsEl.innerHTML = `<div class="dot ot" style="width:90px;"></div>`;
      $("shiftCounter").textContent = "OT!";
    } else {
      dotsEl.innerHTML = currentShift.plays.map((_, i) => {
        let cls = "dot";
        if (i < currentShift.results.length) cls += currentShift.results[i] ? " correct" : " wrong";
        else if (i === currentShift.idx) cls += " current";
        return `<div class="${cls}"></div>`;
      }).join("");
      $("shiftCounter").textContent = `${currentShift.idx + 1} / ${currentShift.plays.length}`;
    }

    $("promptCard").classList.toggle("ot-mode", currentShift.inOvertime);
    $("lblRole").textContent = "YOU ARE: " + play.pos;
    $("lblZone").textContent = ZONE_LABELS[play.zone] || play.zone;
    $("lblOT").style.display = currentShift.inOvertime ? "inline-flex" : "none";
    $("playTitle").textContent = play.title;
    $("playDesc").textContent = play.desc;

    const letters = ["A", "B", "C", "D"];
    $("ansGrid").innerHTML = play.zones.map((z, i) => `
      <button class="ans-btn" data-ans="${i}">
        <span class="letter">${letters[i]}</span>
        <span>${z.l}</span>
      </button>
    `).join("");

    document.querySelectorAll(".ans-btn").forEach((btn) => {
      btn.addEventListener("click", () => handleAnswer(Number(btn.dataset.ans)));
    });

    const fb = $("feedbackBox");
    fb.className = "feedback-box";

    animStartTime = performance.now();
    startRinkLoop();
    window.TerriersAudio.speakCoach(play.voice || play.title);
  }

  function handleAnswer(ansIdx) {
    if (!currentShift || currentShift.answered) return;
    const play = getActivePlay();
    if (!play) return;

    currentShift.answered = true;
    currentShift.chosenIdx = ansIdx;
    const isRight = ansIdx === play.correct;

    state.totalAnswered++;
    if (isRight) state.totalCorrect++;

    document.querySelectorAll(".ans-btn").forEach((btn, i) => {
      btn.disabled = true;
      if (i === play.correct) btn.classList.add("correct");
      else if (i === ansIdx && !isRight) btn.classList.add("wrong");
    });

    const fb = $("feedbackBox");
    const puckGain = isRight ? (currentShift.inOvertime ? 20 : 10) : 0;

    if (isRight) {
      window.TerriersAudio.playCorrect();
      currentShift.pucksEarned += puckGain;
      state.pucks += puckGain;
      fb.className = "feedback-box show ok";
      $("fbTitle").textContent = currentShift.inOvertime
        ? `🚨 OVERTIME WINNER! (+${puckGain} ⚫ Pucks)`
        : `✅ GREAT READ! (+${puckGain} ⚫ Pucks)`;
      if (currentShift.inOvertime) {
        currentShift.overtimeWon = true;
      } else {
        currentShift.results.push(true);
      }
    } else {
      window.TerriersAudio.playWrong();
      fb.className = "feedback-box show bad";
      $("fbTitle").textContent = currentShift.inOvertime
        ? "⏱️ Good Try in OT — Check the Right Spot!"
        : "❌ Almost! Look at the Green Zone!";
      if (!currentShift.inOvertime) {
        currentShift.results.push(false);
        currentShift.missedPlay = play;
      }
    }

    $("fbTip").textContent = play.tip;
    $("btnNextPlay").textContent = currentShift.inOvertime
      ? "See Overtime Result →"
      : (currentShift.idx + 1 >= currentShift.plays.length ? "Finish Shift →" : "Next Play →");

    saveState();
    refreshHeader();
    window.TerriersAudio.speakCoach(play.tip);
  }

  function advanceShift() {
    if (!currentShift) return;
    window.TerriersAudio.stopVoice();
    if (currentShift.inOvertime) {
      finishShiftSummary();
      return;
    }
    currentShift.idx++;
    if (currentShift.idx >= currentShift.plays.length) {
      finishShiftSummary();
    } else {
      loadCurrentPlay();
    }
  }

  function finishShiftSummary() {
    stopRinkLoop();
    const baseCorrect = currentShift.results.filter(Boolean).length;
    const finalScore = currentShift.overtimeWon ? 5 : baseCorrect;
    const isPerfect = finalScore >= 5;

    if (!currentShift.bonusGiven) {
      currentShift.bonusGiven = true;
      const bonus = isPerfect ? 30 : 15;
      currentShift.pucksEarned += bonus;
      state.pucks += bonus;
      state.shiftsCompleted++;
      if (isPerfect) {
        state.perfectStreak = (state.perfectStreak || 0) + 1;
        if (currentShift.zone === "setplay") state.setPlayPerfect = true;
      } else if (baseCorrect < 4) {
        state.perfectStreak = 0;
      }
    } else if (currentShift.overtimeWon && !currentShift.otStreakCredited) {
      currentShift.otStreakCredited = true;
      state.perfectStreak = (state.perfectStreak || 0) + 1;
      if (currentShift.zone === "setplay") state.setPlayPerfect = true;
    }

    if (isPerfect && currentShift.track) {
      state.mastered[currentShift.track] = true;
    }

    saveState();
    refreshHeader();

    $("sumScore").textContent = currentShift.overtimeWon ? "5 / 5 (OT!)" : `${baseCorrect} / 5`;
    $("sumPucks").textContent = `Total Earned This Shift: +${currentShift.pucksEarned} ⚫ Terrier Pucks!`;

    const canOT = (baseCorrect === 4 && !currentShift.inOvertime && !currentShift.overtimeWon && currentShift.missedPlay);
    $("otCallout").style.display = canOT ? "block" : "none";

    const packBtn = $("btnOpenShiftPack");
    if (isPerfect) {
      $("sumSubtitle").textContent = "🏆 PERFECT SHIFT! Position Mastered + All-Star Gold Pack!";
      packBtn.textContent = "🏆 OPEN ALL-STAR GOLD PACK!";
      packBtn.className = "btn btn-gold btn-full";
      packBtn.dataset.packtype = "gold";
    } else if (baseCorrect >= 3) {
      $("sumSubtitle").textContent = "🔥 Solid Shift! You Earned a Terriers Ice Pack!";
      packBtn.textContent = "🎁 OPEN TERRIERS ICE PACK!";
      packBtn.className = "btn btn-teal btn-full";
      packBtn.dataset.packtype = "ice";
    } else {
      $("sumSubtitle").textContent = "💪 Keep Practicing! You Still Earned a Rookie Pack!";
      packBtn.textContent = "🎁 OPEN ROOKIE CARD PACK!";
      packBtn.className = "btn btn-teal btn-full";
      packBtn.dataset.packtype = "ice";
    }

    packBtn.style.display = currentShift.packClaimed ? "none" : "flex";
    switchView("viewSummary");

    // Check milestones (queued cleanly!)
    evaluateAchievements(true);
  }

  // ---------- Animated Full-Ice Rink Canvas ----------
  function startRinkLoop() {
    stopRinkLoop();
    const step = (ts) => {
      drawRink(ts);
      rinkAnimFrame = requestAnimationFrame(step);
    };
    rinkAnimFrame = requestAnimationFrame(step);
  }

  function stopRinkLoop() {
    if (rinkAnimFrame) {
      cancelAnimationFrame(rinkAnimFrame);
      rinkAnimFrame = null;
    }
  }

  function drawRink(ts) {
    const canvas = $("rinkCanvas");
    const play = getActivePlay();
    if (!canvas || !play) return;
    const ctx = canvas.getContext("2d");
    const W = canvas.width;
    const H = canvas.height;
    const px = (x) => (x / 100) * W;
    const py = (y) => (y / 100) * H;

    ctx.clearRect(0, 0, W, H);
    const iceGrad = ctx.createLinearGradient(0, 0, 0, H);
    iceGrad.addColorStop(0, "#f8fafc");
    iceGrad.addColorStop(1, "#e2ecf5");
    ctx.fillStyle = iceGrad;
    ctx.fillRect(0, 0, W, H);

    ctx.strokeStyle = "#cbd5e1";
    ctx.lineWidth = 6;
    ctx.strokeRect(3, 3, W - 6, H - 6);

    if (play.rink === "dzone") {
      ctx.fillStyle = "#2563eb";
      ctx.fillRect(0, py(15), W, 8);
      ctx.fillStyle = "#dc2626";
      ctx.fillRect(0, py(84), W, 4);
      ctx.fillStyle = "rgba(13, 148, 136, 0.10)";
      ctx.beginPath();
      ctx.moveTo(px(36), py(44));
      ctx.lineTo(px(64), py(44));
      ctx.lineTo(px(64), py(70));
      ctx.lineTo(px(58), py(84));
      ctx.lineTo(px(42), py(84));
      ctx.lineTo(px(36), py(70));
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "rgba(13, 148, 136, 0.42)";
      ctx.font = "900 13px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("THE HOUSE", px(50), py(52));

      drawFaceoffCircle(ctx, px(26), py(68), 66);
      drawFaceoffCircle(ctx, px(74), py(68), 66);
      drawCrease(ctx, px(50), py(84), 46, true);
      drawNet(ctx, px(50), py(84), 68, 22, true);
    } else if (play.rink === "ozone") {
      ctx.fillStyle = "#dc2626";
      ctx.fillRect(0, py(16), W, 4);
      ctx.fillStyle = "#2563eb";
      ctx.fillRect(0, py(84), W, 8);
      ctx.fillStyle = "rgba(245, 158, 11, 0.11)";
      ctx.beginPath();
      ctx.moveTo(px(36), py(52));
      ctx.lineTo(px(64), py(52));
      ctx.lineTo(px(58), py(16));
      ctx.lineTo(px(42), py(16));
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "rgba(217, 119, 6, 0.55)";
      ctx.font = "900 13px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("▲ SCORING SLOT ▲", px(50), py(46));

      drawFaceoffCircle(ctx, px(26), py(32), 66);
      drawFaceoffCircle(ctx, px(74), py(32), 66);
      drawCrease(ctx, px(50), py(16), 46, false);
      drawNet(ctx, px(50), py(16), 68, 22, false);
      drawPlayerDot(ctx, px(50), py(19), "G", false, false);
    } else if (play.rink === "nzone") {
      ctx.fillStyle = "#2563eb";
      ctx.fillRect(0, py(20), W, 8);
      ctx.fillRect(0, py(80), W, 8);
      ctx.fillStyle = "#dc2626";
      ctx.fillRect(0, py(50) - 3, W, 6);
      ctx.strokeStyle = "#2563eb";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(px(50), py(50), 66, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = "#2563eb";
      ctx.beginPath();
      ctx.arc(px(50), py(50), 7, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "rgba(13, 148, 136, 0.65)";
      ctx.font = "900 13px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("▲ TERRIERS ATTACKING UP ▲", px(50), py(12));
    } else if (play.rink === "goalie_full") {
      ctx.fillStyle = "#dc2626";
      ctx.fillRect(0, py(12), W, 3);
      ctx.fillRect(0, py(88), W, 3);
      ctx.fillRect(0, py(50) - 2, W, 5);
      ctx.fillStyle = "#2563eb";
      ctx.fillRect(0, py(34), W, 6);
      ctx.fillRect(0, py(66), W, 6);
      ctx.strokeStyle = "#2563eb";
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(px(50), py(50), 46, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = "#0d9488";
      ctx.fillRect(0, py(37), 16, py(14));
      ctx.fillStyle = "#0f172a";
      ctx.font = "900 12px sans-serif";
      ctx.textAlign = "left";
      ctx.fillText("🚪 BENCH DOOR", 22, py(45));
      drawCrease(ctx, px(50), py(88), 42, true);
      drawNet(ctx, px(50), py(88), 62, 18, true);
      drawNet(ctx, px(50), py(12), 56, 16, false);
    }

    const elapsed = (ts - animStartTime) / 1000;
    const pulse = 0.5 + 0.5 * Math.sin(elapsed * 4.5);

    play.zones.forEach((z, idx) => {
      const zx = px(z.x), zy = py(z.y);
      let stroke = "#0284c7", fill = "rgba(14, 165, 233, 0.16)";
      if (currentShift.answered) {
        if (idx === play.correct) {
          stroke = "#16a34a"; fill = "rgba(34, 197, 94, 0.30)";
        } else if (idx === currentShift.chosenIdx) {
          stroke = "#dc2626"; fill = "rgba(239, 68, 68, 0.25)";
        } else {
          stroke = "rgba(100,116,139,0.35)"; fill = "rgba(148,163,184,0.08)";
        }
      }
      ctx.save();
      ctx.beginPath();
      ctx.arc(zx, zy, 34 + (currentShift.answered ? 0 : pulse * 3), 0, Math.PI * 2);
      ctx.fillStyle = fill;
      ctx.fill();
      ctx.setLineDash([7, 5]);
      ctx.lineWidth = 3;
      ctx.strokeStyle = stroke;
      ctx.stroke();
      ctx.restore();
    });

    const pStart = [px(play.puckStart[0]), py(play.puckStart[1])];
    const pEnd = [px(play.puckEnd[0]), py(play.puckEnd[1])];
    ctx.save();
    ctx.strokeStyle = "rgba(15, 23, 42, 0.55)";
    ctx.lineWidth = 3;
    ctx.setLineDash([7, 6]);
    ctx.beginPath();
    ctx.moveTo(pStart[0], pStart[1]);
    ctx.lineTo(pEnd[0], pEnd[1]);
    ctx.stroke();
    ctx.setLineDash([]);
    const angle = Math.atan2(pEnd[1] - pStart[1], pEnd[0] - pStart[0]);
    if (Math.hypot(pEnd[0] - pStart[0], pEnd[1] - pStart[1]) > 14) {
      ctx.fillStyle = "#0f172a";
      ctx.beginPath();
      ctx.moveTo(pEnd[0], pEnd[1]);
      ctx.lineTo(pEnd[0] - 12 * Math.cos(angle - 0.45), pEnd[1] - 12 * Math.sin(angle - 0.45));
      ctx.lineTo(pEnd[0] - 12 * Math.cos(angle + 0.45), pEnd[1] - 12 * Math.sin(angle + 0.45));
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();

    const allPlayerCoords = [];
    play.opps.forEach((o) => {
      const ox = px(o.x), oy = py(o.y);
      allPlayerCoords.push([ox, oy]);
      drawPlayerDot(ctx, ox, oy, "OPP", false, false);
    });

    play.team.forEach((t) => {
      const tx = px(t.x), ty = py(t.y);
      allPlayerCoords.push([tx, ty]);
      drawPlayerDot(ctx, tx, ty, t.r, true, !!t.you, pulse);
    });

    const tLoop = Math.min(1, (elapsed % 2.4) / 1.45);
    const curPx = pStart[0] + (pEnd[0] - pStart[0]) * tLoop + 10;
    const curPy = pStart[1] + (pEnd[1] - pStart[1]) * tLoop + 8;
    ctx.fillStyle = "#020617";
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(curPx, curPy, 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    const letters = ["A", "B", "C", "D"];
    lastBadgePositions = [];
    play.zones.forEach((z, idx) => {
      const zx = px(z.x), zy = py(z.y);
      const candidates = [
        [zx, zy],
        [zx, zy - 30], [zx + 30, zy], [zx - 30, zy], [zx, zy + 30],
        [zx + 24, zy - 24], [zx - 24, zy - 24], [zx + 24, zy + 24], [zx - 24, zy + 24]
      ];
      let best = candidates[0];
      let bestScore = -1;
      for (const [cx, cy] of candidates) {
        if (cx < 22 || cx > W - 22 || cy < 22 || cy > H - 22) continue;
        let minDist = 9999;
        for (const [plx, ply] of allPlayerCoords) {
          const d = Math.hypot(cx - plx, cy - ply);
          if (d < minDist) minDist = d;
        }
        if (minDist >= 34) { best = [cx, cy]; break; }
        if (minDist > bestScore) { bestScore = minDist; best = [cx, cy]; }
      }

      lastBadgePositions.push({ idx, zx, zy, bx: best[0], by: best[1] });

      let bg = "#0f172a", border = "#38bdf8", fg = "#ffffff";
      if (currentShift.answered) {
        if (idx === play.correct) { bg = "#16a34a"; border = "#bbf7d0"; }
        else if (idx === currentShift.chosenIdx) { bg = "#dc2626"; border = "#fecaca"; }
        else { bg = "#334155"; border = "#94a3b8"; }
      }

      ctx.save();
      ctx.shadowColor = "rgba(0,0,0,0.45)";
      ctx.shadowBlur = 6;
      ctx.fillStyle = bg;
      ctx.strokeStyle = border;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(best[0], best[1], 16, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.shadowBlur = 0;
      ctx.fillStyle = fg;
      ctx.font = "900 16px sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(letters[idx], best[0], best[1] + 1);
      ctx.restore();
    });
  }

  function drawFaceoffCircle(ctx, x, y, r) {
    ctx.strokeStyle = "rgba(220, 38, 38, 0.55)";
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = "#dc2626";
    ctx.beginPath();
    ctx.arc(x, y, 5, 0, Math.PI * 2);
    ctx.fill();
  }

  function drawCrease(ctx, x, y, r, isBottom) {
    ctx.fillStyle = "rgba(56, 189, 248, 0.34)";
    ctx.strokeStyle = "#dc2626";
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    if (isBottom) ctx.arc(x, y, r, Math.PI, 0, false);
    else ctx.arc(x, y, r, 0, Math.PI, false);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }

  function drawNet(ctx, x, y, w, h, isBottom) {
    ctx.fillStyle = "rgba(255, 255, 255, 0.9)";
    ctx.strokeStyle = "#b91c1c";
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    if (isBottom) ctx.rect(x - w / 2, y, w, h);
    else ctx.rect(x - w / 2, y - h, w, h);
    ctx.fill();
    ctx.stroke();
  }

  function drawPlayerDot(ctx, x, y, label, isTerrier, isYou, pulse = 0) {
    ctx.save();
    if (isYou) {
      ctx.strokeStyle = "rgba(245, 158, 11, 0.9)";
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(x, y, 24 + pulse * 4, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.fillStyle = isYou ? "#f59e0b" : (isTerrier ? "#0d9488" : "#ffffff");
    ctx.strokeStyle = isYou ? "#78350f" : (isTerrier ? "#042f2e" : "#0f172a");
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.arc(x, y, isYou ? 20 : 18, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = isYou ? "#111827" : (isTerrier ? "#ffffff" : "#0f172a");
    ctx.font = label.length > 2 ? "900 11px sans-serif" : "900 13px sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(label, x, y + 1);
    ctx.restore();
  }

  function setupCanvasTap() {
    const canvas = $("rinkCanvas");
    canvas.addEventListener("click", (e) => {
      if (!currentShift || currentShift.answered) return;
      const rect = canvas.getBoundingClientRect();
      const sx = ((e.clientX - rect.left) / rect.width) * canvas.width;
      const sy = ((e.clientY - rect.top) / rect.height) * canvas.height;
      let hit = null, bestD = 52;
      for (const bp of lastBadgePositions) {
        const d = Math.min(Math.hypot(sx - bp.zx, sy - bp.zy), Math.hypot(sx - bp.bx, sy - bp.by));
        if (d < bestD) { bestD = d; hit = bp.idx; }
      }
      if (hit !== null) handleAnswer(hit);
    });
  }

  // ---------- Rebalanced Pack Rolling (True Rare Odds + Guaranteed NEW Cap!) ----------
  let activePack = null;

  function grantCardToBinder(card) {
    const prev = state.cards[card.id] || 0;
    const isNew = prev === 0;
    state.cards[card.id] = prev + 1;
    let dupePucks = 0;
    if (isNew) {
      state.cardsSinceBackup++;
    } else {
      dupePucks = window.RARITY_META[card.rarity].dupePucks;
      state.pucks += dupePucks;
    }
    if (card.rarity === "diamond" || card.rarity === "holo" || card.rarity === "mythic" || state.cardsSinceBackup >= 6) {
      state.needsBackupNudge = true;
    }
    return { card, isNew, dupePucks };
  }

  function rollPackCards(packType) {
    // Strictly exclude Coach-Only & Achievement cards from normal pack drops!
    const pool = window.NHL_CARDS.filter(isPackDroppable);
    const byRarity = (r) => pool.filter((c) => c.rarity === r);
    const pickRandom = (arr) => arr[Math.floor(Math.random() * arr.length)];

    function rollByWeights(wDiamond, wMythic, wHolo, wGold, wSilver) {
      const r = Math.random();
      if (r < wDiamond) return pickRandom(byRarity("diamond"));
      if (r < wDiamond + wMythic) return pickRandom(byRarity("mythic"));
      if (r < wDiamond + wMythic + wHolo) return pickRandom(byRarity("holo"));
      if (r < wDiamond + wMythic + wHolo + wGold) return pickRandom(byRarity("gold"));
      if (r < wDiamond + wMythic + wHolo + wGold + wSilver) return pickRandom(byRarity("silver"));
      return pickRandom(byRarity("base"));
    }

    function pickDistinctFrom(subPool, count) {
      return shuffle(subPool).slice(0, count);
    }

    let chosen = [];
    if (packType === "starter") {
      const leafs = pool.filter((c) => c.team === "TOR" && c.rarity !== "mythic" && c.rarity !== "diamond");
      chosen = [
        pickRandom(byRarity("base")),
        pickRandom(leafs),
        rollByWeights(0.005, 0.02, 0.14, 0.55, 0.285)
      ];
    } else if (packType === "diamond") {
      // Series 2 Diamond Chase Pack (500 Pucks): 5.5% Diamond, 12% Mythic, 28% Holo + Series 2 boost!
      const s2Pool = pool.filter((c) => c.series === 2 && c.rarity !== "diamond");
      const slot2 = (Math.random() < 0.55 && s2Pool.length > 0)
        ? pickRandom(s2Pool)
        : rollByWeights(0.015, 0.04, 0.20, 0.50, 0.245);
      chosen = [
        rollByWeights(0.005, 0.02, 0.12, 0.45, 0.405),
        slot2,
        rollByWeights(0.055, 0.12, 0.28, 0.545, 0.00)
      ];
    } else if (packType === "mythic") {
      // Mythic Chase Vault Pack (350 Pucks): 2.5% Diamond, 14% Mythic, 32% Holo
      chosen = [
        rollByWeights(0.004, 0.018, 0.12, 0.44, 0.418),
        rollByWeights(0.008, 0.035, 0.20, 0.52, 0.237),
        rollByWeights(0.025, 0.14, 0.32, 0.515, 0.00)
      ];
    } else if (packType === "holo") {
      chosen = [
        rollByWeights(0.005, 0.02, 0.16, 0.50, 0.315),
        rollByWeights(0.01, 0.04, 0.24, 0.52, 0.19),
        rollByWeights(0.03, 0.10, 0.87, 0.00, 0.00)
      ];
    } else if (packType === "gold") {
      chosen = [
        rollByWeights(0.002, 0.008, 0.06, 0.28, 0.45),
        rollByWeights(0.004, 0.014, 0.10, 0.44, 0.36),
        rollByWeights(0.012, 0.03, 0.16, 0.72, 0.078)
      ];
    } else if (packType === "leafs") {
      chosen = pickDistinctFrom(pool.filter((c) => c.team === "TOR"), 3);
    } else if (packType === "goalie") {
      chosen = pickDistinctFrom(pool.filter((c) => c.pos === "G" && c.rarity !== "diamond"), 3);
    } else if (packType === "defense") {
      chosen = pickDistinctFrom(pool.filter((c) => (c.pos === "LD" || c.pos === "RD") && c.rarity !== "diamond"), 3);
    } else if (packType === "forward") {
      chosen = pickDistinctFrom(pool.filter((c) => (c.pos === "C" || c.pos === "LW" || c.pos === "RW") && c.rarity !== "diamond"), 3);
    } else if (packType === "newcard") {
      // RARITY FIX: Guaranteed NEW Pack is capped to Base, Silver, and Gold only!
      // Holo, Mythic & Diamond Chase cards can NEVER be bought via Guaranteed NEW!
      const missingCommonToGold = pool.filter(
        (c) => !state.cards[c.id] && (c.rarity === "base" || c.rarity === "silver" || c.rarity === "gold")
      );
      const slot3 = missingCommonToGold.length > 0
        ? pickRandom(missingCommonToGold)
        : rollByWeights(0.008, 0.02, 0.14, 0.832, 0.00);
      chosen = [
        rollByWeights(0.002, 0.006, 0.05, 0.24, 0.42),
        rollByWeights(0.003, 0.01, 0.08, 0.34, 0.40),
        slot3
      ];
    } else {
      // Standard Terriers Ice Pack (True rare chase odds: ~0.6% Diamond, ~1.2% Mythic on slot 3)
      chosen = [
        rollByWeights(0.001, 0.004, 0.025, 0.13, 0.36),
        rollByWeights(0.002, 0.006, 0.04, 0.18, 0.38),
        rollByWeights(0.006, 0.012, 0.075, 0.28, 0.38)
      ];
    }

    chosen.sort((a, b) => window.RARITY_META[a.rarity].rank - window.RARITY_META[b.rarity].rank);

    let totalDupePucks = 0;
    let newCount = 0;
    const pulls = chosen.map((card) => {
      const res = grantCardToBinder(card);
      if (res.isNew) newCount++;
      totalDupePucks += res.dupePucks;
      return res;
    });

    saveState();
    refreshHeader();
    return { type: packType, pulls, idx: 0, flipped: false, totalDupePucks, newCount };
  }

  const PACK_TITLES = {
    starter: { title: "COACH'S WELCOME PACK",        label: "WELCOME PACK",    cls: "" },
    ice:     { title: "TERRIERS ICE PACK",           label: "ICE PACK",        cls: "" },
    gold:    { title: "ALL-STAR GOLD PACK",          label: "GOLD ALL-STAR",   cls: "pack-gold" },
    holo:    { title: "MASTER ULTRA-RARE PACK",      label: "ULTRA HOLO PACK", cls: "pack-holo" },
    mythic:  { title: "🔥 MYTHIC CHASE VAULT",       label: "MYTHIC VAULT",    cls: "pack-mythic" },
    diamond: { title: "💎 SERIES 2 DIAMOND CHASE",   label: "DIAMOND CHASE",   cls: "pack-diamond" },
    leafs:   { title: "MAPLE LEAFS FAN PACK",        label: "MAPLE LEAFS",     cls: "pack-leafs" },
    newcard: { title: "GUARANTEED NEW (BASE–GOLD)",  label: "GUARANTEED NEW",  cls: "pack-holo" },
    goalie:  { title: "GOALIE VAULT PACK",           label: "GOALIE VAULT",    cls: "" },
    defense: { title: "DEFENSEMEN PACK",             label: "BLUE LINE PACK",  cls: "" },
    forward: { title: "FORWARDS PACK",               label: "SNIPER PACK",     cls: "" }
  };

  function openPackModal(packType, customHeader = null) {
    activePack = rollPackCards(packType);
    const meta = PACK_TITLES[packType] || PACK_TITLES.ice;
    $("packTypeTitle").textContent = customHeader || meta.title;
    $("packEditionBadge").textContent = "SERIES 2 • 160-CARD SET";
    $("packBannerLabel").textContent = meta.label;
    $("packCountSub").textContent = "3 Collectible Cards";
    $("foilPackEl").className = "foil-pack " + meta.cls;

    $("packSealedPhase").style.display = "block";
    $("packRevealPhase").style.display = "none";
    $("packRecapPhase").style.display = "none";
    $("packOverlay").classList.add("open");

    window.TerriersAudio.startPackSuspense();
  }

  function openSingleCardReveal(card, titleText, bannerLabel, packCls = "pack-gold") {
    const res = grantCardToBinder(card);
    saveState();
    refreshHeader();
    activePack = {
      type: "single",
      pulls: [res],
      idx: 0,
      flipped: false,
      totalDupePucks: res.dupePucks,
      newCount: res.isNew ? 1 : 0,
      customBanner: titleText
    };
    $("packTypeTitle").textContent = titleText;
    $("packEditionBadge").textContent = "SPECIAL DELIVERY";
    $("packBannerLabel").textContent = bannerLabel;
    $("packCountSub").textContent = "1 Exclusive Collectible Card";
    $("foilPackEl").className = "foil-pack " + packCls;

    $("packSealedPhase").style.display = "block";
    $("packRevealPhase").style.display = "none";
    $("packRecapPhase").style.display = "none";
    $("packOverlay").classList.add("open");
    window.TerriersAudio.startPackSuspense();
  }

  function openAlreadyOwnedSpecialReveal(card, titleText, bannerLabel, packCls = "pack-holo") {
    activePack = {
      type: "single",
      pulls: [{ card, isNew: true, dupePucks: 0 }],
      idx: 0,
      flipped: false,
      totalDupePucks: 0,
      newCount: 1,
      customBanner: titleText
    };
    $("packTypeTitle").textContent = titleText;
    $("packEditionBadge").textContent = "MILESTONE EARNED!";
    $("packBannerLabel").textContent = bannerLabel;
    $("packCountSub").textContent = "Skill-Locked Trophy Card";
    $("foilPackEl").className = "foil-pack " + packCls;

    $("packSealedPhase").style.display = "block";
    $("packRevealPhase").style.display = "none";
    $("packRecapPhase").style.display = "none";
    $("packOverlay").classList.add("open");
    window.TerriersAudio.startPackSuspense();
  }

  function ripOpenFoilPack() {
    if (!activePack) return;
    window.TerriersAudio.playPackRip();
    $("packSealedPhase").style.display = "none";
    $("packRevealPhase").style.display = "flex";
    renderRevealCard();
  }

  function renderRevealCard() {
    const pull = activePack.pulls[activePack.idx];
    const remaining = activePack.pulls.length - 1 - activePack.idx;
    activePack.flipped = false;

    $("stackGhost1").style.display = remaining >= 1 ? "block" : "none";
    $("stackGhost2").style.display = remaining >= 2 ? "block" : "none";

    $("revealHeader").textContent = activePack.pulls.length === 1
      ? (activePack.customBanner || "SPECIAL CARD — TAP TO REVEAL!")
      : `CARD ${activePack.idx + 1} OF ${activePack.pulls.length} — TAP TO REVEAL!`;
    $("revealHint").textContent = "Tap the card to flip it over!";

    const flipEl = $("flipCardEl");
    flipEl.className = "flip-container";

    const backEl = $("revealCardBack");
    backEl.className = "card-back";
    if (pull.card.rarity === "diamond") {
      backEl.classList.add("tease-diamond");
      $("revealTeaseText").textContent = "💎 ULTRA-RARE DIAMOND CHASE!! TAP!!";
    } else if (pull.card.rarity === "mythic") {
      backEl.classList.add("tease-mythic");
      $("revealTeaseText").textContent = "🔥 MYTHIC CHASE DETECTED!! TAP!!";
    } else if (pull.card.rarity === "holo" || pull.card.rarity === "achievement") {
      backEl.classList.add("tease-holo");
      $("revealTeaseText").textContent = pull.card.rarity === "achievement" ? "🏆 ACHIEVEMENT UNLOCKED! TAP!" : "🌈 ULTRA-RARE GLOW! TAP!";
    } else if (pull.card.rarity === "gold" || pull.card.rarity === "coach") {
      backEl.classList.add("tease-gold");
      $("revealTeaseText").textContent = pull.card.rarity === "coach" ? "📋 COACH EXCLUSIVE! TAP!" : "✨ GOLD SHIMMER! TAP!";
    } else {
      $("revealTeaseText").textContent = "TAP TO REVEAL";
    }

    const tagCls = pull.isNew
      ? (pull.card.rarity === "diamond" ? "diamond-new" : (pull.card.rarity === "mythic" ? "mythic-new" : "new"))
      : "dupe";
    const tagTxt = pull.isNew
      ? (pull.card.rarity === "diamond" ? "💎 NEW DIAMOND CHASE!!"
        : (pull.card.rarity === "mythic" ? "🔥 NEW MYTHIC CHASE!!"
        : (pull.card.rarity === "coach" ? "📋 COACH EXCLUSIVE!"
        : (pull.card.rarity === "achievement" ? "🏆 ACHIEVEMENT UNLOCKED!" : "✨ NEW CARD!"))))
      : `🟡 DUPLICATE • +${pull.dupePucks} ⚫ PUCKS`;

    $("revealCardFront").innerHTML = `
      <div class="reveal-card-wrap">
        <span class="pull-tag-bar ${tagCls}">${tagTxt}</span>
        ${renderHeroCardHTML(pull.card)}
      </div>
    `;
    $("btnNextRevealCard").style.display = "none";
  }

  function flipCurrentRevealCard() {
    if (!activePack || activePack.flipped) return;
    const pull = activePack.pulls[activePack.idx];
    const flipEl = $("flipCardEl");
    activePack.flipped = true;

    const rarity = pull.card.rarity;
    window.TerriersAudio.playPreFlipRiser(rarity);

    const delay = (rarity === "diamond" || rarity === "mythic") ? 640 : (rarity === "holo" ? 420 : ((rarity === "gold" || rarity === "coach" || rarity === "achievement") ? 280 : 60));
    if (delay >= 280) {
      flipEl.classList.add("charging");
    }

    setTimeout(() => {
      flipEl.classList.remove("charging");
      flipEl.classList.add("flipped");
      window.TerriersAudio.playCardReveal(rarity);

      if (rarity === "diamond" || rarity === "mythic" || rarity === "holo") {
        const flash = $("holoFlash");
        flash.classList.remove("boom", "mythic-boom", "diamond-boom");
        void flash.offsetWidth;
        flash.classList.add(rarity === "diamond" ? "diamond-boom" : (rarity === "mythic" ? "mythic-boom" : "boom"));
      }

      $("revealHeader").textContent = rarity === "diamond"
        ? `💎💎 DIAMOND CHASE: ${pull.card.name.toUpperCase()} (${pull.card.ovr} OVR)!!`
        : (rarity === "mythic"
          ? `🔥🔥 MYTHIC PULL: ${pull.card.name.toUpperCase()} (99 OVR)!!`
          : `${pull.card.name.toUpperCase()} (${pull.card.ovr} OVR)!`);
      $("revealHint").textContent = activePack.idx + 1 < activePack.pulls.length
        ? "👈 Swipe card left/right or tap button for next card!"
        : "👈 Swipe or tap button to finish!";

      const nextBtn = $("btnNextRevealCard");
      nextBtn.textContent = activePack.idx + 1 < activePack.pulls.length
        ? "Next Card →"
        : (activePack.pulls.length === 1 ? "Add to Binder ✓" : "See Pack Recap →");
      nextBtn.style.display = "flex";
      attachFoilTilt($("revealCardFront").querySelector(".hero-card"));
    }, delay);
  }

  function advanceRevealCard() {
    if (!activePack || !activePack.flipped) return;
    window.TerriersAudio.playSwipe();
    const flipEl = $("flipCardEl");
    flipEl.classList.add("swiping-out");

    setTimeout(() => {
      activePack.idx++;
      if (activePack.idx >= activePack.pulls.length) {
        if (activePack.pulls.length === 1) closePackOverlay(false);
        else showPackRecap();
      } else {
        renderRevealCard();
      }
    }, 220);
  }

  function showPackRecap() {
    $("packRevealPhase").style.display = "none";
    $("packRecapPhase").style.display = "block";
    $("packRecapTitle").textContent = "PACK COMPLETE!";
    const summaryParts = [];
    if (activePack.newCount > 0) summaryParts.push(`${activePack.newCount} NEW card${activePack.newCount > 1 ? "s" : ""}`);
    if (activePack.totalDupePucks > 0) summaryParts.push(`+${activePack.totalDupePucks} ⚫ Pucks from dupes`);
    $("packRecapSummary").textContent = summaryParts.join(" • ") || "Added to your collection!";

    $("packRecapGrid").innerHTML = activePack.pulls.map((p) => {
      const tag = p.isNew
        ? (p.card.rarity === "diamond" ? "💎 DIAMOND!" : (p.card.rarity === "mythic" ? "🔥 MYTHIC!" : "NEW!"))
        : `+${p.dupePucks}⚫`;
      return `
        <div style="position:relative;" onclick="window._inspectCard(${p.card.id})">
          ${renderMiniCardHTML(p.card, 1, false, false)}
          <div style="font-size:10px;font-weight:900;margin-top:4px;color:${p.isNew ? "#5eead4" : "#fbbf24"};">${tag}</div>
        </div>
      `;
    }).join("");
  }

  function closePackOverlay(goBinder = false) {
    window.TerriersAudio.stopPackSuspense();
    $("packOverlay").classList.remove("open"); activeTiltCard = null;
    activePack = null;
    if (pendingAchievementsQueue.length > 0) {
      setTimeout(flushAchievementQueue, 260);
      return;
    }
    if (goBinder) switchView("viewBinder");
    else renderLobby();
  }

  function setupRevealSwipe() {
    const deck = $("deckArea");
    let startX = 0, dragging = false;
    deck.addEventListener("touchstart", (e) => {
      startX = e.touches[0].clientX;
      dragging = true;
    }, { passive: true });
    deck.addEventListener("touchend", (e) => {
      if (!dragging) return;
      dragging = false;
      const dx = e.changedTouches[0].clientX - startX;
      if (Math.abs(dx) > 48 && activePack && activePack.flipped) {
        advanceRevealCard();
      }
    });
  }

  // ---------- 160-Card Binder & Inspector ----------
  let inspectedCardId = null;

  function renderBinder() {
    refreshHeader();
    const myCard = buildPersonalCard();
    $("myCardMiniSlot").innerHTML = renderMiniCardHTML(myCard, 1, false, false);
    $("myCardTitle").textContent = `${myCard.name} #${myCard.num} (${myCard.pos})`;
    $("myCardStage").textContent = myCard.stageLabel;
    $("myCardNextGoal").textContent = myCard.nextGoal;

    $("binderCount").textContent = `${uniqueCardCount()}/${TOTAL_CARDS}`;

    let list = window.NHL_CARDS.slice();
    if (activeBinderFilter === "diamond") list = list.filter((c) => c.rarity === "diamond");
    else if (activeBinderFilter === "mythic") list = list.filter((c) => c.rarity === "mythic");
    else if (activeBinderFilter === "coach") list = list.filter((c) => c.rarity === "coach");
    else if (activeBinderFilter === "achievement") list = list.filter((c) => c.rarity === "achievement");
    else if (activeBinderFilter === "series2") list = list.filter((c) => c.series === 2);
    else if (activeBinderFilter === "dupes") list = list.filter((c) => (state.cards[c.id] || 0) >= 2);
    else if (activeBinderFilter === "holo") list = list.filter((c) => c.rarity === "holo");
    else if (activeBinderFilter === "tor") list = list.filter((c) => c.team === "TOR");
    else if (activeBinderFilter === "goalies") list = list.filter((c) => c.pos === "G");
    else if (activeBinderFilter === "missing") list = list.filter((c) => !state.cards[c.id]);

    const q = binderSearchText.trim().toLowerCase();
    if (q) {
      list = list.filter((c) => {
        const owned = (state.cards[c.id] || 0) > 0 || c.rarity === "coach" || c.rarity === "achievement";
        const searchable = owned
          ? `${c.name} ${c.team} ${c.pos} #${c.num} ${c.rarity}`
          : `${c.team} ${c.pos} #${c.num} ${c.rarity}`;
        return searchable.toLowerCase().includes(q);
      });
    }

    if (list.length === 0) {
      $("binderGrid").innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:24px;color:var(--text-muted);font-size:13px;">${activeBinderFilter === "dupes" ? "No spare duplicates yet! When you pull x2 or x3 of a player, they'll stack up here ready to trade!" : "No matching cards found!"}</div>`;
      return;
    }

    $("binderGrid").innerHTML = list.map((card) => {
      const cnt = state.cards[card.id] || 0;
      const locked = cnt === 0;
      return `<div class="binder-cell" data-cid="${card.id}" data-locked="${locked ? "1" : "0"}">${renderMiniCardHTML(card, cnt, locked, true)}</div>`;
    }).join("");

    // Click events handled by single delegated listener on #binderGrid
  }

  function openInspector(cardId) {
    const card = getCardById(cardId);
    if (!card) return;
    inspectedCardId = cardId;
    const slot = $("inspectCardSlot");
    slot.innerHTML = renderHeroCardHTML(card);

    const ownedCount = card.isPersonal ? 1 : (state.cards[card.id] || 0);
    const tradeBtn = $("btnStartTradeFromInspect");
    const sharePersonalBtn = $("btnShareFromInspect");

    sharePersonalBtn.style.display = card.isPersonal ? "flex" : "none";

    if (!card.isPersonal && ownedCount >= 2) {
      $("inspectOwnedInfo").textContent = `You own x${ownedCount} copies — ${ownedCount - 1} extra ready to trade!`;
      tradeBtn.textContent = `🤝 Trade 1 Extra Copy (Keep x${ownedCount - 1})`;
      tradeBtn.style.display = "flex";
    } else {
      $("inspectOwnedInfo").textContent = card.isPersonal
        ? "Your personal Terriers card — customize photo in ✏️ & frame in Pro Shop!"
        : `You own x${ownedCount} copy • Drag across card for foil shimmer!`;
      tradeBtn.style.display = "none";
    }

    $("modalInspect").classList.add("open");

    attachFoilTilt(slot.querySelector(".hero-card"));
  }
  window._inspectCard = openInspector;

  // ---------- Privacy-Safe On-Device Selfie Processing + Personal Card PNG Placard ----------
  function handleSelfieFileInput(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        // Center-crop square 260x260 JPEG (keeps localStorage tiny ~20-35 KB!)
        const side = Math.min(img.width, img.height);
        const sx = (img.width - side) / 2;
        const sy = (img.height - side) / 2;
        const c = document.createElement("canvas");
        c.width = 260;
        c.height = 260;
        const ctx = c.getContext("2d");
        ctx.drawImage(img, sx, sy, side, side, 0, 0, 260, 260);
        const dataUrl = c.toDataURL("image/jpeg", 0.80);
        saveSelfie(dataUrl);
        updateProfileSelfiePreview();
        renderBinder();
        renderLineup();
        showToast("📸 Photo saved privately on this device!");
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  }

  function updateProfileSelfiePreview() {
    const img = $("selfiePreviewImg");
    const rmBtn = $("btnRemoveSelfie");
    if (localSelfieDataUrl) {
      img.src = localSelfieDataUrl;
      rmBtn.style.display = "inline-flex";
    } else {
      img.src = "logo.png";
      rmBtn.style.display = "none";
    }
  }

  async function sharePersonalCardImage() {
    showToast("📸 Rendering Chrome Hockey Card...");
    const card = buildPersonalCard();
    const frameObj = CARD_FRAMES.find((f) => f.id === card.frame) || CARD_FRAMES[0];
    const W = 640, H = 900;
    const canvas = document.createElement("canvas");
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext("2d");

    // Dark Arena Backdrop
    ctx.fillStyle = "#040a10";
    ctx.fillRect(0, 0, W, H);

    // Metallic Outer Bezel (Crisp 18px sports-card corners!)
    const bezelGrad = ctx.createLinearGradient(24, 24, W - 24, H - 24);
    if (card.frame === "playoff_flame") {
      bezelGrad.addColorStop(0, "#7f1d1d"); bezelGrad.addColorStop(0.25, "#fde047"); bezelGrad.addColorStop(0.5, "#f97316"); bezelGrad.addColorStop(0.75, "#fef08a"); bezelGrad.addColorStop(1, "#991b1b");
    } else if (card.frame === "diamond_prism" || card.frame === "ice_shatter") {
      bezelGrad.addColorStop(0, "#0284c7"); bezelGrad.addColorStop(0.25, "#ffffff"); bezelGrad.addColorStop(0.5, "#38bdf8"); bezelGrad.addColorStop(0.75, "#e0f2fe"); bezelGrad.addColorStop(1, "#075985");
    } else if (card.rarity === "mythic" || card.rarity === "gold") {
      bezelGrad.addColorStop(0, "#784f0e"); bezelGrad.addColorStop(0.22, "#fef9c3"); bezelGrad.addColorStop(0.5, "#d97706"); bezelGrad.addColorStop(0.76, "#fffbeb"); bezelGrad.addColorStop(1, "#6b4208");
    } else {
      bezelGrad.addColorStop(0, "#475569"); bezelGrad.addColorStop(0.25, "#f8fafc"); bezelGrad.addColorStop(0.5, "#94a3b8"); bezelGrad.addColorStop(0.75, "#ffffff"); bezelGrad.addColorStop(1, "#334155");
    }

    ctx.save();
    ctx.shadowColor = frameObj.border;
    ctx.shadowBlur = 24;
    roundRectPath(ctx, 26, 26, W - 52, H - 52, 20);
    ctx.fillStyle = bezelGrad;
    ctx.fill();
    ctx.restore();

    // Inner Card Face (Photorealistic Arena Backdrop + Safe Gradient Fallback)
    roundRectPath(ctx, 38, 38, W - 76, H - 76, 13);
    const cg = ctx.createLinearGradient(38, 38, W - 38, H - 38);
    cg.addColorStop(0, card.c1);
    cg.addColorStop(0.52, "#101e2e");
    cg.addColorStop(1, card.c2);
    ctx.fillStyle = cg;
    ctx.fill();

    const bgFile = (card.frame === "ice_shatter" || card.frame === "diamond_prism")
      ? "img/card-bg-diamond.jpg"
      : (card.frame === "neon_teal"
        ? "img/card-bg-special.jpg"
        : (card.frame === "playoff_flame" || card.rarity === "gold"
          ? "img/card-bg-gold.jpg"
          : (card.rarity === "mythic" ? "img/card-bg-mythic.jpg" : "img/card-bg-base.jpg")));
    const bgPhoto = await loadImageSafe(bgFile, false);

    ctx.save();
    roundRectPath(ctx, 38, 38, W - 76, H - 76, 13);
    ctx.clip();
    if (bgPhoto) {
      ctx.drawImage(bgPhoto, 38, 38, W - 76, H - 76);
      const vig = ctx.createLinearGradient(0, 38, 0, 520);
      vig.addColorStop(0, "rgba(6,13,22,0.22)");
      vig.addColorStop(0.65, "rgba(6,13,22,0.06)");
      vig.addColorStop(1, "rgba(6,13,22,0.72)");
      ctx.fillStyle = vig;
      ctx.fillRect(38, 38, W - 76, 482);
    }
    ctx.restore();

    // Inner specular hairline rim
    roundRectPath(ctx, 38, 38, W - 76, H - 76, 13);
    ctx.strokeStyle = "rgba(255,255,255,0.35)";
    ctx.lineWidth = 2;
    ctx.stroke();

    // Top-left Team Crest Box
    const logoImg = await loadImageSafe("logo.png", false);
    roundRectPath(ctx, 60, 58, 92, 108, 10);
    ctx.fillStyle = "rgba(6, 13, 22, 0.78)";
    ctx.fill();
    ctx.strokeStyle = "rgba(255,255,255,0.28)";
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = "#ffffff";
    ctx.font = "900 24px 'Barlow Condensed', sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("ORL", 106, 86);
    if (logoImg) {
      ctx.beginPath(); ctx.arc(106, 128, 30, 0, Math.PI * 2); ctx.fillStyle = "#ffffff"; ctx.fill();
      ctx.drawImage(logoImg, 80, 102, 52, 52);
    }

    // Center-top Rarity Stamp
    const rMeta = window.RARITY_META[card.rarity] || window.RARITY_META.base;
    roundRectPath(ctx, W / 2 - 92, 62, 184, 38, 7);
    ctx.fillStyle = card.rarity === "mythic" ? "#fde047" : (card.rarity === "gold" ? "#fbbf24" : "#14b8a6");
    ctx.fill();
    ctx.fillStyle = "#09131e";
    ctx.font = "900 21px 'Barlow Condensed', sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(rMeta.label, W / 2, 88);

    // Top-right Die-Cut Shield OVR Badge
    const drawShield = (sx, sy, sw, sh) => {
      ctx.beginPath();
      ctx.moveTo(sx, sy);
      ctx.lineTo(sx + sw, sy);
      ctx.lineTo(sx + sw, sy + sh * 0.76);
      ctx.lineTo(sx + sw / 2, sy + sh);
      ctx.lineTo(sx, sy + sh * 0.76);
      ctx.closePath();
    };
    drawShield(W - 166, 56, 106, 122);
    ctx.fillStyle = bezelGrad;
    ctx.fill();
    drawShield(W - 162, 60, 98, 114);
    ctx.fillStyle = "#09131e";
    ctx.fill();
    ctx.fillStyle = "#fde047";
    ctx.font = "900 60px 'Barlow Condensed', sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(String(card.ovr), W - 113, 122);
    ctx.fillStyle = "#e2e8f0";
    ctx.font = "800 18px 'Barlow Condensed', sans-serif";
    ctx.fillText("OVR", W - 113, 148);

    // Watermark jersey #
    ctx.fillStyle = "rgba(255,255,255,0.08)";
    ctx.font = "italic 900 190px 'Barlow Condensed', sans-serif";
    ctx.textAlign = "right";
    ctx.fillText("#" + card.num, W - 56, 350);

    // Portrait circle (Selfie or Terriers Logo)
    const cx = W / 2, cy = 322, pr = 136;
    const spot = ctx.createRadialGradient(cx, cy, 20, cx, cy, 185);
    spot.addColorStop(0, "rgba(255,255,255,0.38)");
    spot.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = spot;
    ctx.beginPath(); ctx.arc(cx, cy, 185, 0, Math.PI * 2); ctx.fill();

    const portraitImg = await loadImageSafe(card.img, false);
    if (portraitImg) {
      ctx.save();
      ctx.beginPath(); ctx.arc(cx, cy, pr, 0, Math.PI * 2); ctx.clip();
      if (!card.hasSelfie) {
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(cx - pr, cy - pr, pr * 2, pr * 2);
        ctx.drawImage(portraitImg, cx - 106, cy - 106, 212, 212);
      } else {
        ctx.drawImage(portraitImg, cx - pr, cy - pr, pr * 2, pr * 2);
      }
      ctx.restore();
    }
    ctx.beginPath(); ctx.arc(cx, cy, pr, 0, Math.PI * 2);
    ctx.strokeStyle = "#fde047";
    ctx.lineWidth = 7;
    ctx.stroke();

    if (card.hasSelfie && logoImg) {
      ctx.beginPath(); ctx.arc(cx + 98, cy + 94, 42, 0, Math.PI * 2);
      ctx.fillStyle = "#ffffff"; ctx.fill();
      ctx.strokeStyle = "#14b8a6"; ctx.lineWidth = 4; ctx.stroke();
      ctx.drawImage(logoImg, cx + 64, cy + 60, 68, 68);
    }

    // Full-Width Dark Metallic Bottom Nameplate
    ctx.save();
    roundRectPath(ctx, 38, 38, W - 76, H - 76, 13);
    ctx.clip();
    ctx.fillStyle = "rgba(6, 13, 22, 0.96)";
    ctx.fillRect(38, 496, W - 76, H - 534);
    ctx.fillStyle = frameObj.border;
    ctx.fillRect(38, 496, W - 76, 5);
    ctx.restore();

    ctx.fillStyle = "#ffffff";
    ctx.font = "900 48px 'Barlow Condensed', sans-serif";
    ctx.textAlign = "left";
    ctx.fillText(card.name.toUpperCase(), 70, 554);

    ctx.fillStyle = "#fde047";
    ctx.font = "900 40px 'Barlow Condensed', sans-serif";
    ctx.textAlign = "right";
    ctx.fillText("#" + card.num, W - 70, 554);

    ctx.fillStyle = "#99f6e4";
    ctx.font = "800 22px sans-serif";
    ctx.textAlign = "left";
    ctx.fillText(card.trait, 70, 590);

    ctx.fillStyle = "#cbd5e1";
    ctx.font = "800 20px 'Barlow Condensed', sans-serif";
    ctx.textAlign = "right";
    ctx.fillText(`ORL • ${card.pos}`, W - 70, 590);

    ctx.fillStyle = "#94a3b8";
    ctx.font = "700 18px sans-serif";
    ctx.textAlign = "left";
    ctx.fillText(`Binder: ${uniqueCardCount()}/${TOTAL_CARDS} Cards  •  Mastered: ${masteredCount()}/5`, 70, 624);

    // 4 Condensed Stat Bars
    Object.entries(card.stats).forEach(([k, v], i) => {
      const col = i % 2;
      const row = Math.floor(i / 2);
      const sx = 70 + col * 260;
      const sy = 674 + row * 70;
      ctx.fillStyle = "#e2e8f0";
      ctx.font = "900 24px 'Barlow Condensed', sans-serif";
      ctx.textAlign = "left";
      ctx.fillText(k, sx, sy);
      ctx.textAlign = "right";
      ctx.fillStyle = "#fde047";
      ctx.fillText(String(v), sx + 236, sy);

      roundRectPath(ctx, sx, sy + 12, 236, 12, 4);
      ctx.fillStyle = "rgba(255,255,255,0.14)";
      ctx.fill();
      roundRectPath(ctx, sx, sy + 12, Math.max(20, (236 * Math.min(100, v)) / 100), 12, 4);
      const bgStat = ctx.createLinearGradient(sx, sy, sx + 236, sy);
      bgStat.addColorStop(0, "#14b8a6");
      bgStat.addColorStop(1, "#fbbf24");
      ctx.fillStyle = bgStat;
      ctx.fill();
    });

    // Footer Bar
    ctx.fillStyle = "rgba(255,255,255,0.14)";
    ctx.fillRect(70, H - 96, W - 140, 2);
    ctx.fillStyle = "#cbd5e1";
    ctx.font = "800 19px 'Barlow Condensed', sans-serif";
    ctx.textAlign = "left";
    ctx.fillText("ORILLIA TERRIERS U11 SELECT", 70, H - 64);
    ctx.textAlign = "right";
    ctx.fillText(`FRAME: ${frameObj.name.toUpperCase()}`, W - 70, H - 64);

    canvas.toBlob(async (blob) => {
      if (!blob) {
        showToast("Couldn't render card image—try again!");
        return;
      }
      const fileName = `terriers-card-${(card.name || "player").toLowerCase().replace(/[^a-z0-9]/g, "")}.png`;
      const file = new File([blob], fileName, { type: "image/png" });
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        try {
          await navigator.share({
            title: `${card.name} #${card.num} — Orillia Terriers Hockey Card (${card.ovr} OVR)`,
            files: [file]
          });
          return;
        } catch (_) {}
      }
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = fileName;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 4000);
      showToast("📸 Chrome hockey card saved! Share it with family or team chat!");
    }, "image/png");
  }

  // ---------- Offline Duplicate Trading ----------
  let lastGeneratedTrade = null;

  function createTradeForInspectedCard() {
    const card = getCardById(inspectedCardId);
    if (!card || card.isPersonal) return;
    const cnt = state.cards[card.id] || 0;
    if (cnt < 2) {
      showToast("You need at least 2 copies to trade one away!");
      return;
    }
    const ok = confirm(`Package 1 extra copy of ${card.name} (#${card.num}) into a trade code?\n\nYou will still keep ${cnt - 1} in your binder!`);
    if (!ok) return;

    state.cards[card.id] = cnt - 1;
    const code = generateTradeCode(card.id);
    lastGeneratedTrade = { code, cardName: card.name, cardId: card.id, ovr: card.ovr };
    state.sentTrades.unshift({ code, cardName: card.name, cardId: card.id, ts: Date.now() });
    if (state.sentTrades.length > 8) state.sentTrades = state.sentTrades.slice(0, 8);
    saveState();
    refreshHeader();
    renderBinder();

    $("modalInspect").classList.remove("open"); activeTiltCard = null;
    $("tradeOutDesc").textContent = `1 extra ${card.name} (${card.ovr} OVR) was packaged into this trade code. Text it to your teammate's parent!`;
    $("tradeOutCodeText").textContent = code;
    $("tradeOutSub").textContent = `${card.name} • #${card.num} (${card.team})`;
    $("modalTradeCodeOut").classList.add("open");

    // Check Trade Pioneer achievement!
    evaluateAchievements(false);
  }

  function openTradeHubModal() {
    $("inpTradeCode").value = "";
    const recentSec = $("recentTradesSection");
    const listEl = $("recentTradesList");
    if (state.sentTrades && state.sentTrades.length > 0) {
      recentSec.style.display = "block";
      listEl.innerHTML = state.sentTrades.slice(0, 5).map((t) => `
        <div style="display:flex;align-items:center;justify-content:space-between;background:var(--bg-deep);border:1px solid var(--border);border-radius:10px;padding:7px 9px;gap:6px;">
          <div style="min-width:0;">
            <div style="font-size:11.5px;font-weight:900;color:#fde047;font-family:monospace;">${t.code}</div>
            <div style="font-size:10.5px;color:var(--text-muted);">${t.cardName}</div>
          </div>
          <button class="btn btn-ghost btn-sm" data-copytrd="${t.code}">📋 Copy</button>
        </div>
      `).join("");
      listEl.querySelectorAll("[data-copytrd]").forEach((b) => {
        b.addEventListener("click", () => copyOrPrompt(b.dataset.copytrd, "Trade code copied!"));
      });
    } else {
      recentSec.style.display = "none";
    }
    $("modalTradeHub").classList.add("open");
  }

  function redeemIncomingTrade() {
    const raw = $("inpTradeCode").value;
    const parsed = parseTradeCode(raw);
    if (!parsed) {
      showToast("❌ Invalid Trade Code—double-check the TRD-... letters & numbers!");
      return;
    }
    if (state.claimedTrades[parsed.normalized]) {
      showToast("You already unwrapped that trade code!");
      return;
    }
    state.claimedTrades[parsed.normalized] = true;
    saveState();
    $("modalTradeHub").classList.remove("open");
    $("inpTradeCode").value = "";

    const packCls = parsed.card.rarity === "diamond" ? "pack-diamond"
      : (parsed.card.rarity === "mythic" ? "pack-mythic"
      : (parsed.card.rarity === "holo" ? "pack-holo" : "pack-gold"));
    openSingleCardReveal(parsed.card, "🤝 TEAMMATE TRADE DELIVERY!", "TRADE CARD", packCls);

    // Queue Trade Pioneer achievement to pop right after they unwrap the traded card!
    evaluateAchievements(true);
  }

  // ---------- Hidden Coach's Clipboard (5-Tap Logo Unlock) ----------
  let logoTapCount = 0;
  let logoTapTimer = null;
  let activeCoach = null;
  let coachGenMode = "pack";
  let lastCoachGen = null;

  function handleLogoTap() {
    logoTapCount++;
    clearTimeout(logoTapTimer);
    if (logoTapCount >= 5) {
      logoTapCount = 0;
      $("inpCoachPin").value = "";
      $("modalCoachPin").classList.add("open");
      setTimeout(() => $("inpCoachPin").focus(), 100);
      return;
    }
    logoTapTimer = setTimeout(() => { logoTapCount = 0; }, 3200);
  }

  function populateCoachCardDropdown(filterText = "") {
    const sel = $("selCoachCard");
    const q = filterText.trim().toLowerCase();
    // Put Coach Exclusives (#129-#133) & Diamond Chase (#139-#142) right at the top for fast practice awards!
    const sorted = window.NHL_CARDS.slice().sort((a, b) => {
      const pA = a.rarity === "coach" ? 0 : (a.rarity === "diamond" ? 1 : (a.rarity === "achievement" ? 2 : 3));
      const pB = b.rarity === "coach" ? 0 : (b.rarity === "diamond" ? 1 : (b.rarity === "achievement" ? 2 : 3));
      if (pA !== pB) return pA - pB;
      return a.id - b.id;
    });
    const list = sorted.filter((c) => {
      if (!q) return true;
      return `${c.name} ${c.team} ${c.pos} #${c.num} ${c.rarity}`.toLowerCase().includes(q);
    });
    sel.innerHTML = list.map((c) => {
      const r = window.RARITY_META[c.rarity].label;
      return `<option value="${c.id}">#${String(c.id).padStart(3, "0")} ${c.name} (${c.team} ${c.pos} • ${c.ovr} ${r})</option>`;
    }).join("");
  }

  function unlockCoachClipboard() {
    const raw = ($("inpCoachPin").value || "").trim().toUpperCase();
    const coach = COACH_ROSTER[raw];
    if (!coach) {
      showToast("Not a recognized coach name!");
      return;
    }
    activeCoach = coach;
    $("modalCoachPin").classList.remove("open");
    $("inpCoachPin").value = "";
    $("clipboardCoachTitle").textContent = `📋 ${coach.name}'s Clipboard`;
    $("coachCodeOutputWrap").style.display = "none";
    $("inpCoachCardFilter").value = "";
    populateCoachCardDropdown("");
    $("modalCoachClipboard").classList.add("open");
    showToast(`Welcome, ${coach.name}!`);
  }

  function generateClipboardReward() {
    if (!activeCoach) return;
    const puckTier = Number($("selCoachPucks").value) || 0;
    const pucksVal = PUCK_TIER_MAP[puckTier];
    let code = "";
    let desc = "";

    if (coachGenMode === "pack") {
      const packIdx = Number($("selCoachPack").value);
      const packLabel = $("selCoachPack").selectedOptions[0].textContent;
      code = generateCoachPackCode(packIdx, puckTier, activeCoach.code);
      desc = `${activeCoach.name} Reward: ${packLabel}` + (pucksVal > 0 ? ` + ${pucksVal} ⚫ Pucks` : "");
    } else {
      const cardId = Number($("selCoachCard").value);
      const card = getCardById(cardId);
      if (!card) return;
      code = generateCoachCardCode(cardId, puckTier, activeCoach.code);
      desc = `${activeCoach.name} Gift: ${card.name} (${card.ovr} OVR)` + (pucksVal > 0 ? ` + ${pucksVal} ⚫ Pucks` : "");
    }

    lastCoachGen = { code, desc };
    $("coachGenCodeText").textContent = code;
    $("coachGenCodeDesc").textContent = desc;
    $("coachCodeOutputWrap").style.display = "block";
    showToast("Whiteboard code generated!");
  }

  // ---------- Pro Shop (Card Packs + Custom Swag Puck Sinks!) ----------
  function renderShop() {
    refreshHeader();
    $("shopPucks").textContent = state.pucks;
    $("tabShopPacks").classList.toggle("active", activeShopTab === "packs");
    $("tabShopSwag").classList.toggle("active", activeShopTab === "swag");
    $("shopPacksSection").style.display = activeShopTab === "packs" ? "block" : "none";
    $("shopSwagSection").style.display = activeShopTab === "swag" ? "block" : "none";

    // Card Packs Grid
    $("shopGrid").innerHTML = SHOP_PACKS.map((sp) => {
      const canAfford = state.pucks >= sp.price;
      return `
        <div class="shop-item ${sp.specialCls || ""}">
          <div>
            <h3>${sp.name}</h3>
            <p style="margin-top:4px;">${sp.desc}</p>
          </div>
          <button class="btn ${sp.btn} btn-sm btn-full" data-buy="${sp.id}" data-price="${sp.price}" ${canAfford ? "" : "style='opacity:0.55;'"}>
            Buy • ${sp.price} ⚫
          </button>
        </div>
      `;
    }).join("");

    document.querySelectorAll("[data-buy]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const price = Number(btn.dataset.price);
        const type = btn.dataset.buy;
        if (state.pucks < price) {
          showToast(`Need ${price - state.pucks} more ⚫ Pucks! Play a shift!`);
          return;
        }
        state.pucks -= price;
        saveState();
        renderShop();
        openPackModal(type);
      });
    });

    // Custom Frames Grid
    $("shopFramesGrid").innerHTML = CARD_FRAMES.map((fr) => {
      const owned = state.unlockedFrames.includes(fr.id);
      const equipped = state.activeFrame === fr.id;
      const canAfford = state.pucks >= fr.price;
      const btnCls = equipped ? "btn-ghost" : (owned ? "btn-teal" : "btn-gold");
      const btnTxt = equipped ? "✓ Equipped" : (owned ? "Equip Frame" : `Buy • ${fr.price} ⚫`);
      return `
        <div class="shop-item">
          <div>
            <h3>${fr.name}</h3>
            <div class="swag-swatch" style="background:${fr.swatch};border-color:${fr.border};"></div>
            <p>${fr.desc}</p>
          </div>
          <button class="btn ${btnCls} btn-sm btn-full" data-frame="${fr.id}" ${(!owned && !canAfford) ? "style='opacity:0.55;'" : ""}>
            ${btnTxt}
          </button>
        </div>
      `;
    }).join("");

    document.querySelectorAll("[data-frame]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const fid = btn.dataset.frame;
        const fr = CARD_FRAMES.find((f) => f.id === fid);
        if (!fr) return;
        if (state.unlockedFrames.includes(fid)) {
          state.activeFrame = fid;
          saveState();
          renderShop();
          showToast(`Equipped ${fr.name} on your personal card!`);
          return;
        }
        if (state.pucks < fr.price) {
          showToast(`Need ${fr.price - state.pucks} more ⚫ Pucks for ${fr.name}!`);
          return;
        }
        state.pucks -= fr.price;
        state.unlockedFrames.push(fid);
        state.activeFrame = fid;
        saveState();
        renderShop();
        window.TerriersAudio.playCardReveal("gold");
        showToast(`✨ Unlocked & equipped ${fr.name}!`);
      });
    });

    // Starting 6 Rink Themes Grid
    $("shopThemesGrid").innerHTML = RINK_THEMES.map((th) => {
      const owned = state.unlockedThemes.includes(th.id);
      const equipped = state.activeTheme === th.id;
      const canAfford = state.pucks >= th.price;
      const btnCls = equipped ? "btn-ghost" : (owned ? "btn-teal" : "btn-gold");
      const btnTxt = equipped ? "✓ Equipped" : (owned ? "Equip Rink" : `Buy • ${th.price} ⚫`);
      return `
        <div class="shop-item">
          <div>
            <h3>${th.name}</h3>
            <div class="swag-swatch" style="background:${th.swatch};border-color:${th.accent};"></div>
            <p>${th.desc}</p>
          </div>
          <button class="btn ${btnCls} btn-sm btn-full" data-theme="${th.id}" ${(!owned && !canAfford) ? "style='opacity:0.55;'" : ""}>
            ${btnTxt}
          </button>
        </div>
      `;
    }).join("");

    document.querySelectorAll("[data-theme]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const tid = btn.dataset.theme;
        const th = RINK_THEMES.find((t) => t.id === tid);
        if (!th) return;
        if (state.unlockedThemes.includes(tid)) {
          state.activeTheme = tid;
          saveState();
          renderShop();
          showToast(`Equipped ${th.name} for your Starting 6!`);
          return;
        }
        if (state.pucks < th.price) {
          showToast(`Need ${th.price - state.pucks} more ⚫ Pucks for ${th.name}!`);
          return;
        }
        state.pucks -= th.price;
        state.unlockedThemes.push(tid);
        state.activeTheme = tid;
        saveState();
        renderShop();
        window.TerriersAudio.playCardReveal("gold");
        showToast(`🏒 Unlocked & equipped ${th.name} Rink!`);
      });
    });
  }

  // ---------- Broadcast Starting 6 Lineup ----------
  const LINEUP_SLOTS = ["LW", "C", "RW", "LD", "RD", "G"];
  let pickingSlot = null;

  function posCategory(pos) {
    if (pos === "G") return "G";
    if (pos === "LD" || pos === "RD") return "D";
    return "F";
  }

  function isEligibleForSlot(card, slot) {
    if (!card) return false;
    return posCategory(card.pos) === posCategory(slot);
  }

  function sanitizeLineup() {
    const seen = new Set();
    LINEUP_SLOTS.forEach((slot) => {
      const cid = state.lineup[slot];
      if (!cid) return;
      const key = String(cid);
      const card = getCardById(cid);
      const owned = cid === "MY_CARD" || (state.cards[cid] && state.cards[cid] > 0);
      if (!card || !owned || !isEligibleForSlot(card, slot) || seen.has(key)) {
        state.lineup[slot] = null;
      } else {
        seen.add(key);
      }
    });
  }

  function findSlotForCard(cardId) {
    const key = String(cardId);
    return LINEUP_SLOTS.find((s) => state.lineup[s] !== null && String(state.lineup[s]) === key) || null;
  }

  function computeLineupMetrics() {
    let totalOvr = 0, filled = 0, naturalMatches = 0;
    LINEUP_SLOTS.forEach((slot) => {
      const cid = state.lineup[slot];
      const card = cid ? getCardById(cid) : null;
      if (card) {
        filled++;
        totalOvr += card.ovr;
        if (card.pos === slot) naturalMatches++;
      }
    });
    const baseOvr = filled > 0 ? Math.round(totalOvr / filled) : 0;
    const chemBonus = (filled === 6 && naturalMatches === 6) ? 1 : 0;
    const finalOvr = filled > 0 ? Math.min(99, baseOvr + chemBonus) : 0;

    let tier = "BUILD YOUR SQUAD", tierCls = "";
    if (filled === 6) {
      if (finalOvr >= 97) { tier = "💎 DIAMOND DYNASTY"; tierCls = "tier-mythic"; }
      else if (finalOvr >= 94) { tier = "🏆 ELITE POWERHOUSE"; tierCls = "tier-gold"; }
      else if (finalOvr >= 91) { tier = "⭐ ALL-STAR LINEUP"; tierCls = "tier-gold"; }
      else if (finalOvr >= 88) { tier = "⚡ SELECT CONTENDERS"; tierCls = ""; }
      else { tier = "🏒 ROOKIE SQUAD"; tierCls = ""; }
    } else if (filled > 0) {
      tier = `${filled}/6 FILLED`;
    }
    return { filled, naturalMatches, baseOvr, chemBonus, finalOvr, tier, tierCls };
  }

  function renderLineup() {
    sanitizeLineup();
    refreshHeader();
    const m = computeLineupMetrics();

    // Apply equipped Starting 6 Rink Theme!
    const iceBox = $("lineupIceBox");
    iceBox.className = "lineup-ice-v3" + (state.activeTheme && state.activeTheme !== "classic" ? (" theme-" + state.activeTheme) : "");

    $("lineupOvrNum").textContent = m.filled > 0 ? m.finalOvr : "--";
    const tp = $("squadTierPill");
    tp.textContent = m.tier;
    tp.className = "squad-tier-pill " + m.tierCls;
    $("squadTitle").textContent = `${state.name} #${state.num}'s Starting 6`;
    $("squadSub").textContent = m.chemBonus > 0
      ? `✨ 6/6 Natural Positions (+1 OVR Chem Boost!)`
      : `${m.filled}/6 Filled • ${m.naturalMatches}/6 Exact Position Matches`;

    LINEUP_SLOTS.forEach((slot) => {
      const el = $("slot" + slot);
      const cid = state.lineup[slot];
      const card = cid ? getCardById(cid) : null;
      if (card) {
        const isNatural = card.pos === slot;
        const colorVars = getCardColorVars(card);
        const frameCls = (card.isPersonal && card.frame && card.frame !== "default") ? (" frame-" + card.frame) : "";
        let img = "";
        if (card.isPersonal) {
          img = card.hasSelfie
            ? `<img src="${card.img}" alt="${card.name}" class="mini-img selfie-circle" style="width:62px;height:62px;margin-bottom:5px;" />`
            : `<img src="logo.png" alt="Terriers" class="mini-img" style="width:58px;height:58px;margin-bottom:7px;background:#fff;border-radius:50%;padding:4px;" />`;
        } else {
          const src = window.getCardImageUrl(card);
          img = `<img src="${src}" alt="${card.name}" class="mini-img"
               onerror="this.style.display='none';this.nextElementSibling.style.display='flex';" />
             <div class="hc-jersey-fallback" style="display:none;width:48px;height:48px;border-width:2px;margin-bottom:10px;">
               <span style="font-size:15px;">#${card.num}</span>
             </div>`;
        }
        el.innerHTML = `
          <div class="hockey-card mini-card lineup-slot-card rarity-${card.rarity}${frameCls}" style="${colorVars}">
            <div class="hc-inner">
              <div class="hc-arena-bg"></div>
              <div class="mini-stage">
                <div class="mini-top">
                  <span class="slot-badge-pos ${isNatural ? "natural" : ""}">${slot}${isNatural ? "★" : ""}</span>
                  ${renderOvrShieldHTML(card.ovr, "OVR")}
                </div>
                <div class="mini-img-wrap">${img}</div>
              </div>
              <div class="mini-plate">
                <div class="mini-name">${card.name}</div>
                <div class="mini-sub">${card.team} • #${card.num} (${card.pos})</div>
              </div>
            </div>
          </div>
        `;
      } else {
        el.innerHTML = `
          <div class="lineup-slot-empty">
            <span class="epos">${slot}</span>
            <span style="font-size:22px;opacity:0.45;">＋</span>
            <span style="font-size:10px;color:var(--text-muted);font-weight:700;">Tap to Pick</span>
          </div>
        `;
      }
    });
  }

  function autoFillBestLineup() {
    const myCard = buildPersonalCard();
    const owned = [myCard].concat(window.NHL_CARDS.filter((c) => state.cards[c.id] > 0));
    const used = new Set();
    const newLineup = { LW: null, C: null, RW: null, LD: null, RD: null, G: null };

    LINEUP_SLOTS.forEach((slot) => {
      const exact = owned
        .filter((c) => !used.has(String(c.id)) && c.pos === slot)
        .sort((a, b) => b.ovr - a.ovr);
      if (exact.length > 0) {
        newLineup[slot] = exact[0].id;
        used.add(String(exact[0].id));
      }
    });

    LINEUP_SLOTS.forEach((slot) => {
      if (newLineup[slot]) return;
      const flex = owned
        .filter((c) => !used.has(String(c.id)) && isEligibleForSlot(c, slot))
        .sort((a, b) => b.ovr - a.ovr);
      if (flex.length > 0) {
        newLineup[slot] = flex[0].id;
        used.add(String(flex[0].id));
      }
    });

    state.lineup = newLineup;
    saveState();
    renderLineup();
    const m = computeLineupMetrics();
    showToast(`⚡ Auto-filled Best 6! Team OVR: ${m.finalOvr || "--"}`);
  }

  function openSlotPicker(slot) {
    pickingSlot = slot;
    const cat = posCategory(slot);
    const catLabel = cat === "G" ? "Goalies" : (cat === "D" ? "Defensemen (LD/RD)" : "Forwards (LW/C/RW)");
    $("slotPickerTitle").textContent = `Pick ${slot} Player`;
    $("slotPickerHint").textContent = `Showing eligible ${catLabel} • Exact ${slot} matches give Chemistry Boost! No duplicate players allowed.`;

    const clearBtn = $("btnClearSlot");
    clearBtn.style.display = state.lineup[slot] ? "flex" : "none";

    const myCard = buildPersonalCard();
    const owned = window.NHL_CARDS.filter((c) => state.cards[c.id] > 0);
    const pool = [myCard].concat(owned).filter((c) => isEligibleForSlot(c, slot));

    pool.sort((a, b) => {
      const aNat = a.pos === slot ? 1 : 0;
      const bNat = b.pos === slot ? 1 : 0;
      if (bNat !== aNat) return bNat - aNat;
      return b.ovr - a.ovr;
    });

    const listEl = $("slotPickerList");
    if (pool.length === 0) {
      listEl.innerHTML = `<p style="font-size:12.5px;color:var(--text-muted);">Open more packs (or check the Pro Shop position packs) to collect ${catLabel}!</p>`;
    } else {
      listEl.innerHTML = pool.map((c) => {
        const curSlot = findSlotForCard(c.id);
        const isHere = curSlot === slot;
        const isElsewhere = curSlot && curSlot !== slot;
        const isNat = c.pos === slot;
        const icon = c.isPersonal ? "⭐ "
          : (c.rarity === "diamond" ? "💎 "
          : (c.rarity === "mythic" ? "🔥 "
          : (c.rarity === "coach" ? "📋 "
          : (c.rarity === "achievement" ? "🏆 "
          : (c.rarity === "holo" ? "🌈 " : "")))));
        const statusTag = isHere
          ? `<span style="color:#5eead4;font-size:10px;"> ✓ IN ${slot}</span>`
          : (isElsewhere ? `<span style="color:#fbbf24;font-size:10px;"> ↔ MOVE FROM ${curSlot}</span>` : (isNat ? `<span style="color:#5eead4;font-size:10px;"> ★ EXACT FIT</span>` : ""));
        return `
          <button class="picker-row-btn ${isElsewhere ? "in-use" : (isNat ? "natural-match" : "")}" data-pick="${c.id}">
            <div>
              <div>${icon}${c.name} <span style="opacity:0.75;">#${c.num}</span></div>
              <div style="font-size:10.5px;color:var(--text-muted);">${c.team} • ${c.pos}${statusTag}</div>
            </div>
            <span style="color:var(--gold-bright);font-size:14px;font-weight:900;">${c.ovr}</span>
          </button>
        `;
      }).join("");

      listEl.querySelectorAll("[data-pick]").forEach((b) => {
        b.addEventListener("click", () => {
          const pickedId = b.dataset.pick === "MY_CARD" ? "MY_CARD" : Number(b.dataset.pick);
          const existingSlot = findSlotForCard(pickedId);
          if (existingSlot && existingSlot !== pickingSlot) {
            state.lineup[existingSlot] = null;
          }
          state.lineup[pickingSlot] = pickedId;
          saveState();
          $("modalSlotPicker").classList.remove("open");
          renderLineup();
        });
      });
    }
    $("modalSlotPicker").classList.add("open");
  }

  function shareLineupText() {
    const m = computeLineupMetrics();
    const lines = [
      `🏒 ${state.name} #${state.num}'s Orillia Terriers U11 Starting 6 — TEAM OVR: ${m.finalOvr || "--"} (${m.tier})`
    ];
    LINEUP_SLOTS.forEach((s) => {
      const c = state.lineup[s] ? getCardById(state.lineup[s]) : null;
      lines.push(`${s}: ${c ? `${c.name} #${c.num} (${c.ovr} OVR)` : "Empty"}`);
    });
    if (m.chemBonus > 0) lines.push("✨ 6/6 Natural Position Chemistry (+1 OVR!)");
    lines.push(`🃏 Binder: ${uniqueCardCount()}/${TOTAL_CARDS} | 💎 Chase: ${chaseOwnedCount()}/${CHASE_TOTAL}`);
    shareText("Orillia Terriers Starting 6", lines.join("\n"));
  }

  function loadImageSafe(src, crossOrigin = false) {
    return new Promise((resolve) => {
      const img = new Image();
      if (crossOrigin) img.crossOrigin = "anonymous";
      const timer = setTimeout(() => resolve(null), 2200);
      img.onload = () => { clearTimeout(timer); resolve(img); };
      img.onerror = () => { clearTimeout(timer); resolve(null); };
      img.src = src;
    });
  }

  function roundRectPath(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }

  async function shareLineupImage() {
    showToast("📸 Rendering Starting 6 graphic...");
    const m = computeLineupMetrics();
    const themeObj = RINK_THEMES.find((t) => t.id === state.activeTheme) || RINK_THEMES[0];
    const W = 900, H = 1140;
    const canvas = document.createElement("canvas");
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext("2d");

    const bg = ctx.createRadialGradient(W / 2, 160, 40, W / 2, H / 2, 760);
    bg.addColorStop(0, themeObj.bgTop);
    bg.addColorStop(0.55, themeObj.bgMid);
    bg.addColorStop(1, themeObj.bgBot);
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    ctx.strokeStyle = "rgba(56, 189, 248, 0.22)";
    ctx.lineWidth = 8;
    ctx.beginPath(); ctx.moveTo(40, 560); ctx.lineTo(W - 40, 560); ctx.stroke();
    ctx.strokeStyle = "rgba(239, 68, 68, 0.24)";
    ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(40, 960); ctx.lineTo(W - 40, 960); ctx.stroke();
    ctx.beginPath(); ctx.arc(170, 340, 95, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.arc(W - 170, 340, 95, 0, Math.PI * 2); ctx.stroke();

    roundRectPath(ctx, 36, 30, W - 72, 148, 24);
    ctx.fillStyle = "rgba(11, 27, 40, 0.94)";
    ctx.fill();
    ctx.strokeStyle = themeObj.accent;
    ctx.lineWidth = 3;
    ctx.stroke();

    const logoImg = await loadImageSafe("logo.png", false);
    if (logoImg) {
      roundRectPath(ctx, 58, 48, 112, 112, 20);
      ctx.fillStyle = "#ffffff";
      ctx.fill();
      ctx.drawImage(logoImg, 66, 56, 96, 96);
    }

    ctx.fillStyle = "#5eead4";
    ctx.font = "900 20px sans-serif";
    ctx.textAlign = "left";
    ctx.fillText("ORILLIA TERRIERS U11 SELECT", 192, 78);

    ctx.fillStyle = "#ffffff";
    ctx.font = "900 34px sans-serif";
    ctx.fillText(`${state.name} #${state.num}'s STARTING 6`, 192, 118);

    ctx.fillStyle = "#fbbf24";
    ctx.font = "800 20px sans-serif";
    ctx.fillText(`${m.tier}  •  Binder: ${uniqueCardCount()}/${TOTAL_CARDS}`, 192, 152);

    roundRectPath(ctx, W - 186, 46, 130, 116, 20);
    ctx.fillStyle = "#081c26";
    ctx.fill();
    ctx.strokeStyle = "#fbbf24";
    ctx.lineWidth = 4;
    ctx.stroke();
    ctx.fillStyle = "#fbbf24";
    ctx.font = "900 56px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(m.filled > 0 ? String(m.finalOvr) : "--", W - 121, 112);
    ctx.fillStyle = "#e2e8f0";
    ctx.font = "900 16px sans-serif";
    ctx.fillText("TEAM OVR", W - 121, 144);

    const coords = {
      LW: [60,  220], C: [338, 220], RW: [616, 220],
      LD: [198, 520], RD: [478, 520],
      G:  [338, 815]
    };
    const CW = 224, CH = 258;
    const borderColors = {
      base: "#64748b", silver: "#e2e8f0", gold: "#fbbf24", holo: "#f472b6",
      mythic: "#fde047", diamond: "#7dd3fc", coach: "#14b8a6", achievement: "#a78bfa"
    };

    for (const slot of LINEUP_SLOTS) {
      const [x, y] = coords[slot];
      const cid = state.lineup[slot];
      const card = cid ? getCardById(cid) : null;

      roundRectPath(ctx, x, y, CW, CH, 20);
      if (!card) {
        ctx.fillStyle = "rgba(15, 23, 42, 0.72)";
        ctx.fill();
        ctx.strokeStyle = "rgba(94, 234, 212, 0.45)";
        ctx.lineWidth = 3;
        ctx.stroke();
        ctx.fillStyle = "#5eead4";
        ctx.font = "900 26px sans-serif";
        ctx.textAlign = "center";
        ctx.fillText(slot, x + CW / 2, y + CH / 2 - 6);
        ctx.fillStyle = "#94a3b8";
        ctx.font = "700 18px sans-serif";
        ctx.fillText("OPEN SLOT", x + CW / 2, y + CH / 2 + 26);
        continue;
      }

      const cg = ctx.createLinearGradient(x, y, x + CW, y + CH);
      cg.addColorStop(0, card.c1);
      cg.addColorStop(0.6, "#0b1623");
      cg.addColorStop(1, card.c2);
      ctx.fillStyle = cg;
      ctx.fill();
      const s6BgFile = card.rarity === "diamond" ? "img/card-bg-diamond.jpg"
        : (card.rarity === "mythic" ? "img/card-bg-mythic.jpg"
        : (card.rarity === "gold" ? "img/card-bg-gold.jpg"
        : ((card.rarity === "coach" || card.rarity === "achievement") ? "img/card-bg-special.jpg" : "img/card-bg-base.jpg")));
      const s6Bg = await loadImageSafe(s6BgFile, false);
      if (s6Bg) {
        ctx.save();
        roundRectPath(ctx, x, y, CW, CH, 20);
        ctx.clip();
        ctx.drawImage(s6Bg, x, y, CW, CH);
        ctx.restore();
      }
      ctx.strokeStyle = borderColors[card.rarity] || "#14b8a6";
      ctx.lineWidth = (card.rarity === "mythic" || card.rarity === "diamond") ? 6 : 4;
      ctx.stroke();

      ctx.fillStyle = card.pos === slot ? "#14b8a6" : "#0f172a";
      roundRectPath(ctx, x + 12, y + 12, 68, 28, 12);
      ctx.fill();
      ctx.fillStyle = card.pos === slot ? "#042f2e" : "#5eead4";
      ctx.font = "900 16px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(slot + (card.pos === slot ? "★" : ""), x + 46, y + 32);

      ctx.fillStyle = "#fbbf24";
      ctx.font = "900 28px sans-serif";
      ctx.textAlign = "right";
      ctx.fillText(String(card.ovr), x + CW - 14, y + 36);

      // Portrait (Selfie / Local img / NHL headshot with safe fallback!)
      let drewPhoto = false;
      if (card.isPersonal) {
        const pImg = await loadImageSafe(card.img, false);
        if (pImg) {
          ctx.save();
          ctx.beginPath(); ctx.arc(x + CW / 2, y + 114, 54, 0, Math.PI * 2); ctx.clip();
          if (!card.hasSelfie) {
            ctx.fillStyle = "#ffffff"; ctx.fillRect(x + CW / 2 - 54, y + 60, 108, 108);
            ctx.drawImage(pImg, x + CW / 2 - 44, y + 70, 88, 88);
          } else {
            ctx.drawImage(pImg, x + CW / 2 - 54, y + 60, 108, 108);
          }
          ctx.restore();
          drewPhoto = true;
        }
      } else if (card.img) {
        const localIm = await loadImageSafe(card.img, false);
        if (localIm) {
          ctx.drawImage(localIm, x + CW / 2 - 58, y + 50, 116, 116);
          drewPhoto = true;
        }
      } else if (card.nhlId) {
        const mug = await loadImageSafe(window.getHeadshotUrl(card.nhlId), true);
        if (mug) {
          ctx.drawImage(mug, x + CW / 2 - 58, y + 50, 116, 116);
          drewPhoto = true;
        }
      }
      if (!drewPhoto) {
        ctx.beginPath();
        ctx.arc(x + CW / 2, y + 114, 50, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(15, 23, 42, 0.82)";
        ctx.fill();
        ctx.strokeStyle = borderColors[card.rarity] || "#fff";
        ctx.lineWidth = 3;
        ctx.stroke();
        ctx.fillStyle = "#ffffff";
        ctx.font = "900 34px sans-serif";
        ctx.textAlign = "center";
        ctx.fillText("#" + card.num, x + CW / 2, y + 120);
        ctx.fillStyle = "#cbd5e1";
        ctx.font = "800 14px sans-serif";
        ctx.fillText(card.team, x + CW / 2, y + 142);
      }

      roundRectPath(ctx, x + 10, y + 178, CW - 20, 68, 12);
      ctx.fillStyle = "rgba(6, 13, 20, 0.88)";
      ctx.fill();
      ctx.fillStyle = "#ffffff";
      ctx.font = "900 18px sans-serif";
      ctx.textAlign = "center";
      const displayName = card.name.length > 17 ? card.name.slice(0, 16) + "…" : card.name;
      ctx.fillText(displayName, x + CW / 2, y + 206);
      ctx.fillStyle = "#94a3b8";
      ctx.font = "800 14px sans-serif";
      ctx.fillText(`${card.team} • #${card.num} • ${window.RARITY_META[card.rarity].label}`, x + CW / 2, y + 230);
    }

    ctx.fillStyle = "#94a3b8";
    ctx.font = "800 16px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(`Orillia Terriers U11 Series 2  •  Rink: ${themeObj.name}`, W / 2, H - 22);

    canvas.toBlob(async (blob) => {
      if (!blob) {
        showToast("Couldn't render image—use Copy Text instead!");
        return;
      }
      const fileName = `terriers-starting6-${(state.name || "player").toLowerCase().replace(/[^a-z0-9]/g, "")}.png`;
      const file = new File([blob], fileName, { type: "image/png" });
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        try {
          await navigator.share({
            title: `${state.name}'s Orillia Terriers Starting 6 (${m.finalOvr} OVR)`,
            files: [file]
          });
          return;
        } catch (_) {}
      }
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = fileName;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 4000);
      showToast("📸 Lineup image saved! Share it in team chat!");
    }, "image/png");
  }

  // ---------- Modals & Coach Code Redemption ----------
  function openProfileModal() {
    $("inpName").value = state.name || "Terrier";
    $("inpNum").value = state.num || 83;
    $("inpPos").value = state.pos || "G";
    updateProfileSelfiePreview();
    $("modalProfile").classList.add("open");
  }

  function openBackupModal() {
    const key = encodeLockerKey();
    $("txtExportKey").value = key;
    $("txtImportKey").value = "";
    $("modalBackup").classList.add("open");
  }

  function redeemCoachCode() {
    const raw = ($("inpCoachCode").value || "").trim().toUpperCase();
    if (!raw) return;

    if (raw.replace(/[^A-Z0-9]/g, "").startsWith("OTR")) {
      const dyn = parseCoachDynamicCode(raw);
      if (!dyn) {
        showToast("❌ Invalid Coach Reward Code—check the spelling!");
        return;
      }
      if (state.redeemedCodes[dyn.normalized]) {
        showToast("You already claimed that Coach Reward Code!");
        return;
      }
      state.redeemedCodes[dyn.normalized] = true;
      state.pucks += dyn.pucks;
      saveState();
      refreshHeader();
      $("modalCoachCode").classList.remove("open");
      $("inpCoachCode").value = "";

      if (dyn.kind === "pack") {
        showToast(`📋 ${dyn.coachName} Bonus!` + (dyn.pucks ? ` +${dyn.pucks} ⚫ Pucks!` : ""));
        setTimeout(() => openPackModal(dyn.packType, `📋 REWARD FROM ${dyn.coachName.toUpperCase()}!`), 300);
      } else {
        showToast(`📋 ${dyn.coachName} awarded you a special card!` + (dyn.pucks ? ` +${dyn.pucks} ⚫` : ""));
        const cls = dyn.card.rarity === "diamond" ? "pack-diamond"
          : (dyn.card.rarity === "mythic" ? "pack-mythic"
          : (dyn.card.rarity === "holo" ? "pack-holo" : "pack-gold"));
        setTimeout(() => openSingleCardReveal(dyn.card, `📋 GIFT FROM ${dyn.coachName.toUpperCase()}!`, "COACH AWARD", cls), 300);
      }
      return;
    }

    const reward = COACH_CODES[raw];
    if (!reward) {
      showToast("Unknown Coach Code—double-check the spelling!");
      return;
    }
    if (state.redeemedCodes[raw]) {
      showToast("You already claimed that Coach Code!");
      return;
    }
    state.redeemedCodes[raw] = true;
    state.pucks += reward.pucks;
    saveState();
    refreshHeader();
    $("modalCoachCode").classList.remove("open");
    $("inpCoachCode").value = "";
    showToast(reward.msg);
    if (reward.pack) {
      setTimeout(() => openPackModal(reward.pack), 350);
    }
  }

  function bindAllEvents() {
    $("brandLogoBtn").addEventListener("click", handleLogoTap);

    document.querySelectorAll(".nav-btn").forEach((b) => {
      b.addEventListener("click", () => switchView(b.dataset.tab));
    });

    $("btnTopPucks").addEventListener("click", () => switchView("viewShop"));
    $("btnTopCards").addEventListener("click", () => switchView("viewBinder"));
    $("btnTopChase").addEventListener("click", () => {
      activeBinderFilter = "diamond";
      document.querySelectorAll("#binderFilters .zone-pill").forEach((p) => {
        p.classList.toggle("active", p.dataset.filter === "diamond");
      });
      switchView("viewBinder");
    });
    $("btnQuickShop").addEventListener("click", () => switchView("viewShop"));
    $("btnOpenProfile").addEventListener("click", openProfileModal);
    $("playerTagChip").addEventListener("click", openProfileModal);
    $("btnEditMyCard").addEventListener("click", openProfileModal);

    // Pro Shop Tabs
    $("tabShopPacks").addEventListener("click", () => { activeShopTab = "packs"; renderShop(); });
    $("tabShopSwag").addEventListener("click", () => { activeShopTab = "swag"; renderShop(); });

    // On-Device Selfie Buttons
    $("btnTakeSelfie").addEventListener("click", () => $("inpSelfieCamera").click());
    $("btnPickPhoto").addEventListener("click", () => $("inpSelfieGallery").click());
    $("inpSelfieCamera").addEventListener("change", (e) => {
      if (e.target.files && e.target.files[0]) handleSelfieFileInput(e.target.files[0]);
      e.target.value = "";
    });
    $("inpSelfieGallery").addEventListener("change", (e) => {
      if (e.target.files && e.target.files[0]) handleSelfieFileInput(e.target.files[0]);
      e.target.value = "";
    });
    $("btnRemoveSelfie").addEventListener("click", () => {
      saveSelfie(null);
      updateProfileSelfiePreview();
      renderBinder();
      renderLineup();
      showToast("Removed local photo — back to Orillia Terriers crest!");
    });

    $("btnToggleVoice").addEventListener("click", () => {
      state.voiceOn = !state.voiceOn;
      if (!state.voiceOn) window.TerriersAudio.stopVoice();
      saveState();
      refreshHeader();
      showToast(state.voiceOn ? "🗣️ Coach Voice ON" : "🗣️ Coach Voice OFF");
    });

    $("btnToggleSfx").addEventListener("click", () => {
      state.sfxOn = !state.sfxOn;
      if (!state.sfxOn) window.TerriersAudio.stopPackSuspense();
      saveState();
      refreshHeader();
      showToast(state.sfxOn ? "🔊 Arena Music & SFX ON" : "🔇 Arena Music & SFX OFF");
    });

    $("btnClaimStarter").addEventListener("click", () => {
      state.starterClaimed = true;
      saveState();
      renderLobby();
      openPackModal("starter");
    });

    $("btnClaimMasteryHolo").addEventListener("click", () => {
      state.masteryHoloClaimed = true;
      saveState();
      renderLobby();
      openPackModal("holo");
    });

    document.querySelectorAll("#zonePills .zone-pill").forEach((pill) => {
      pill.addEventListener("click", () => {
        activeZoneFilter = pill.dataset.zone;
        document.querySelectorAll("#zonePills .zone-pill").forEach((p) => p.classList.toggle("active", p === pill));
      });
    });

    document.querySelectorAll("#posGrid .pos-card").forEach((card) => {
      card.addEventListener("click", () => startShift(card.dataset.track));
    });

    $("btnBackBench").addEventListener("click", () => {
      stopRinkLoop();
      switchView("viewLobby");
    });
    $("btnHearCoach").addEventListener("click", () => {
      const p = getActivePlay();
      if (p) window.TerriersAudio.speakCoach(p.voice || p.title);
    });
    $("btnReplayPlay").addEventListener("click", () => {
      animStartTime = performance.now();
    });
    $("btnNextPlay").addEventListener("click", advanceShift);

    $("btnStartOvertime").addEventListener("click", startOvertimeRedemption);
    $("btnOpenShiftPack").addEventListener("click", () => {
      if (!currentShift || currentShift.packClaimed) return;
      currentShift.packClaimed = true;
      $("btnOpenShiftPack").style.display = "none";
      const pt = $("btnOpenShiftPack").dataset.packtype || "ice";
      openPackModal(pt);
    });
    $("btnSummaryBench").addEventListener("click", () => switchView("viewLobby"));

    $("foilPackEl").addEventListener("click", ripOpenFoilPack);
    $("flipCardEl").addEventListener("click", () => {
      if (activePack && !activePack.flipped) flipCurrentRevealCard();
    });
    $("btnNextRevealCard").addEventListener("click", advanceRevealCard);
    $("btnAddToBinder").addEventListener("click", () => closePackOverlay(false));
    $("btnPackToBinder").addEventListener("click", () => closePackOverlay(true));
    setupRevealSwipe();

    // Binder & Personal Card Share
    $("myCardMiniSlot").addEventListener("click", () => openInspector("MY_CARD"));
    $("btnInspectMyCard").addEventListener("click", () => openInspector("MY_CARD"));
    $("btnShareMyCard").addEventListener("click", sharePersonalCardImage);
    $("btnShareFromInspect").addEventListener("click", sharePersonalCardImage);

    let binderSearchTimer = null;
    $("inpBinderSearch").addEventListener("input", (e) => {
      binderSearchText = e.target.value || "";
      clearTimeout(binderSearchTimer);
      binderSearchTimer = setTimeout(renderBinder, 120);
    });

    // Single delegated click handler for all 160 binder cells (zero listener churn!)
    $("binderGrid").addEventListener("click", (e) => {
      const el = e.target.closest(".binder-cell");
      if (!el) return;
      const cid = Number(el.dataset.cid);
      if (el.dataset.locked === "1") {
        const c = getCardById(cid);
        if (c && c.unlockRule) {
          showToast(c.unlockRule);
        } else if (c && c.rarity === "diamond") {
          showToast("💎 Ultra-Rare Diamond Chase! Pull from packs or trade with a teammate!");
        } else {
          showToast("Play shifts or visit the Pro Shop to unlock this card!");
        }
      } else {
        openInspector(cid);
      }
    });
    document.querySelectorAll("#binderFilters .zone-pill").forEach((pill) => {
      pill.addEventListener("click", () => {
        activeBinderFilter = pill.dataset.filter;
        document.querySelectorAll("#binderFilters .zone-pill").forEach((p) => p.classList.toggle("active", p === pill));
        renderBinder();
      });
    });

    $("btnStartTradeFromInspect").addEventListener("click", createTradeForInspectedCard);
    $("btnCloseInspect").addEventListener("click", () => $("modalInspect").classList.remove("open"));
    $("modalInspect").addEventListener("click", (e) => {
      if (e.target === $("modalInspect")) $("modalInspect").classList.remove("open"); activeTiltCard = null;
    });

    $("btnOpenTradeHub").addEventListener("click", openTradeHubModal);
    $("btnBinderTrade").addEventListener("click", openTradeHubModal);
    $("btnCloseTradeHub").addEventListener("click", () => $("modalTradeHub").classList.remove("open"));
    $("btnRedeemTradeCode").addEventListener("click", redeemIncomingTrade);

    $("btnCloseTradeOut").addEventListener("click", () => $("modalTradeCodeOut").classList.remove("open"));
    $("btnDoneTradeOut").addEventListener("click", () => $("modalTradeCodeOut").classList.remove("open"));
    $("btnCopyTradeOut").addEventListener("click", () => {
      if (lastGeneratedTrade) copyOrPrompt(lastGeneratedTrade.code, "Trade code copied! Text it to your teammate!");
    });
    $("btnShareTradeOut").addEventListener("click", () => {
      if (!lastGeneratedTrade) return;
      shareText(
        "Orillia Terriers Card Trade",
        `🤝 ${state.name} #${state.num} sent you a hockey card trade (${lastGeneratedTrade.cardName})!\nOpen Orillia Terriers Hockey IQ → Trade Card and enter:\n${lastGeneratedTrade.code}`
      );
    });

    LINEUP_SLOTS.forEach((slot) => {
      $("slot" + slot).addEventListener("click", () => openSlotPicker(slot));
    });
    $("btnAutoFillLineup").addEventListener("click", autoFillBestLineup);
    $("btnShareLineup").addEventListener("click", shareLineupText);
    $("btnShareLineupImage").addEventListener("click", shareLineupImage);
    $("btnCloseSlotPicker").addEventListener("click", () => $("modalSlotPicker").classList.remove("open"));
    $("btnClearSlot").addEventListener("click", () => {
      if (pickingSlot) {
        state.lineup[pickingSlot] = null;
        saveState();
        $("modalSlotPicker").classList.remove("open");
        renderLineup();
      }
    });

    $("btnCloseProfile").addEventListener("click", () => $("modalProfile").classList.remove("open"));
    $("btnSaveProfile").addEventListener("click", () => {
      const n = ($("inpName").value || "").trim() || "Terrier";
      const j = Math.max(1, Math.min(99, Number($("inpNum").value) || 83));
      const p = $("inpPos").value || "G";
      state.name = n;
      state.num = j;
      state.pos = p;
      sanitizeLineup();
      saveState();
      $("modalProfile").classList.remove("open");
      refreshHeader();
      renderBinder();
      renderLineup();
      showToast(`Saved: ${n} #${j} (${p})!`);
    });

    $("btnOpenCoachCode").addEventListener("click", () => $("modalCoachCode").classList.add("open"));
    $("btnCloseCoachCode").addEventListener("click", () => $("modalCoachCode").classList.remove("open"));
    $("btnRedeemCode").addEventListener("click", redeemCoachCode);

    $("btnCloseCoachPin").addEventListener("click", () => $("modalCoachPin").classList.remove("open"));
    $("btnUnlockClipboard").addEventListener("click", unlockCoachClipboard);
    $("inpCoachPin").addEventListener("keydown", (e) => {
      if (e.key === "Enter") unlockCoachClipboard();
    });

    $("btnCloseClipboard").addEventListener("click", () => $("modalCoachClipboard").classList.remove("open"));
    $("tabCoachPack").addEventListener("click", () => {
      coachGenMode = "pack";
      $("tabCoachPack").classList.add("active");
      $("tabCoachCard").classList.remove("active");
      $("coachPackPanel").style.display = "block";
      $("coachCardPanel").style.display = "none";
      $("coachCodeOutputWrap").style.display = "none";
    });
    $("tabCoachCard").addEventListener("click", () => {
      coachGenMode = "card";
      $("tabCoachCard").classList.add("active");
      $("tabCoachPack").classList.remove("active");
      $("coachPackPanel").style.display = "none";
      $("coachCardPanel").style.display = "block";
      $("coachCodeOutputWrap").style.display = "none";
    });
    $("inpCoachCardFilter").addEventListener("input", (e) => {
      populateCoachCardDropdown(e.target.value || "");
    });
    $("btnGenCoachCode").addEventListener("click", generateClipboardReward);
    $("btnCopyCoachGen").addEventListener("click", () => {
      if (lastCoachGen) copyOrPrompt(lastCoachGen.code, "Coach whiteboard code copied!");
    });
    $("btnShareCoachGen").addEventListener("click", () => {
      if (!lastCoachGen) return;
      shareText(
        "Orillia Terriers Coach Reward",
        `🏒 ${lastCoachGen.desc}!\nOpen Orillia Terriers Hockey IQ → Coach Code and enter:\n${lastCoachGen.code}`
      );
    });

    $("btnOpenBackup").addEventListener("click", openBackupModal);
    $("btnBinderBackup").addEventListener("click", openBackupModal);
    $("btnNudgeBackup").addEventListener("click", openBackupModal);
    $("btnCloseBackup").addEventListener("click", () => $("modalBackup").classList.remove("open"));

    $("btnCopyKey").addEventListener("click", () => {
      const key = $("txtExportKey").value;
      state.cardsSinceBackup = 0;
      state.needsBackupNudge = false;
      saveState();
      renderLobby();
      copyOrPrompt(key, "Locker Key copied! Save it somewhere safe!");
    });

    $("btnEmailKey").addEventListener("click", () => {
      const key = $("txtExportKey").value;
      state.cardsSinceBackup = 0;
      state.needsBackupNudge = false;
      saveState();
      renderLobby();
      const subject = encodeURIComponent(`Orillia Terriers Hockey IQ Backup — ${state.name} #${state.num} (${uniqueCardCount()}/${TOTAL_CARDS} Cards)`);
      const body = encodeURIComponent(
        `Keep this email safe! If we ever switch phones or clear browser history, paste this Locker Key into the "Backup" button in the Orillia Terriers Hockey IQ app:\n\n` +
        `Player: ${state.name} #${state.num} (${state.pos})\n` +
        `Cards Collected: ${uniqueCardCount()}/${TOTAL_CARDS} (Chase: ${chaseOwnedCount()}/${CHASE_TOTAL})\n` +
        `Terrier Pucks: ${state.pucks}\n\n` +
        `LOCKER KEY:\n${key}\n`
      );
      window.location.href = `mailto:?subject=${subject}&body=${body}`;
      showToast("Opening email draft with your Backup Key!");
    });

    $("btnRestoreKey").addEventListener("click", () => {
      const raw = $("txtImportKey").value;
      try {
        decodeLockerKey(raw);
        saveState();
        $("modalBackup").classList.remove("open");
        renderLobby();
        showToast(`✅ Restored ${state.name}'s binder (${uniqueCardCount()}/${TOTAL_CARDS} cards)!`);
      } catch (_) {
        showToast("❌ Invalid Locker Key—make sure you pasted the whole OT2-... code!");
      }
    });

    setupCanvasTap();
  }

  loadState();
  bindAllEvents();
  evaluateAchievements(false); // Retroactively award milestones (e.g. 5/5 Mastered or 20 Shifts) for existing players!
  renderLobby();
})();
