// =========================================================
// ORILLIA TERRIERS U11 SELECT — MAIN APPLICATION ENGINE
// =========================================================
(function () {
  const STORAGE_KEY = "terriers_u11_state_v2";
  const LEGACY_STORAGE_KEY = "terriers_u11_state";
  const TOTAL_CARDS = window.NHL_CARDS.length;

  const COACH_CODES = {
    TERRIERS:  { pack: "gold",    pucks: 50,  msg: "Go Terriers! Gold All-Star Pack + 50 Pucks!" },
    RIMAROUND: { pack: "gold",    pucks: 40,  msg: "Set Play Bonus! Gold Pack + 40 Pucks!" },
    HOUSE:     { pack: "gold",    pucks: 25,  msg: "Protect The House! Gold Pack + 25 Pucks!" },
    BOXPLUS1:  { pack: "ice",     pucks: 75,  msg: "Box + 1 Pro! Ice Pack + 75 Pucks!" },
    STOLARZ41: { pack: "leafs",   pucks: 41,  msg: "Stolarz #41 Special! Leafs Fan Pack + 41 Pucks!" },
    BREAKOUT:  { pack: "newcard", pucks: 25,  msg: "Clean Breakout! Guaranteed NEW Card Pack + 25 Pucks!" },
    FINN83:    { pack: "gold",    pucks: 83,  msg: "Finn #83 Crease Lock! Gold All-Star Pack + 83 Pucks!" },
    WINNING:   { pack: null,      pucks: 150, msg: "Big W Bonus! +150 Terrier Pucks!" }
  };

  const SHOP_PACKS = [
    { id: "newcard", name: "✨ Guaranteed NEW Pack", price: 150, desc: "Guarantees at least 1 card you don't own yet!", btn: "btn-holo" },
    { id: "leafs",   name: "🍁 Maple Leafs Fan Pack", price: 120, desc: "All 3 cards are 2026-27 Toronto Maple Leafs!", btn: "btn-teal" },
    { id: "gold",    name: "🏆 All-Star Gold Pack",   price: 100, desc: "High odds for All-Star Gold & Ultra-Rare Holo!", btn: "btn-gold" },
    { id: "goalie",  name: "🥅 Goalie Vault Pack",    price: 90,  desc: "All 3 cards are NHL Goalies (incl. Stolarz)!", btn: "btn-teal" },
    { id: "defense", name: "🛡️ Defensemen Pack",     price: 90,  desc: "All 3 cards are shutdown & offensive D-men!", btn: "btn-teal" },
    { id: "forward", name: "🚀 Forwards Pack",        price: 90,  desc: "All 3 cards are elite Centers & Wingers!", btn: "btn-teal" }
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
      cards: {},         // { cardId: count }
      mastered: {},      // { defense: true, goalie: true, center: true, wingers: true, mix: true }
      redeemedCodes: {}, // { CODE: true }
      lineup: { LW: null, C: null, RW: null, LD: null, RD: null, G: null },
      voiceOn: true,
      sfxOn: true,
      cardsSinceBackup: 0,
      needsBackupNudge: false
    };
  }

  let state = defaultState();
  window.AppState = state;

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY) || localStorage.getItem(LEGACY_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        state = Object.assign(defaultState(), parsed);
        state.cards = state.cards || {};
        state.mastered = state.mastered || {};
        state.redeemedCodes = state.redeemedCodes || {};
        state.lineup = Object.assign({ LW: null, C: null, RW: null, LD: null, RD: null, G: null }, state.lineup || {});
      }
    } catch (_) {}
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
    toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
  }

  function uniqueCardCount() {
    return Object.keys(state.cards).filter((k) => state.cards[k] > 0).length;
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
      rarity = "holo"; ovr = 99; stageLabel = "99 OVR Rainbow Holo Legend!";
      nextGoal = "MAX LEVEL! All 5 Position Tracks Mastered!";
      c1 = "#0d9488"; c2 = "#7e22ce"; trait = "👑 Full-Ice Terriers Captain";
    } else if (m >= 3 || s >= 5) {
      rarity = "gold"; ovr = 94; stageLabel = "All-Star Gold 94 OVR";
      nextGoal = "Master all 5 Position Tracks → 99 OVR Rainbow Holo!";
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

  // ---------- 3-Layer Save Shield (OT2- Compact Key + Legacy OT11- Support) ----------
  function encodeLockerKey() {
    const payload = {
      v: 2,
      n: state.name,
      j: state.num,
      p: state.pos,
      pk: state.pucks,
      sc: state.starterClaimed ? 1 : 0,
      mh: state.masteryHoloClaimed ? 1 : 0,
      sh: state.shiftsCompleted,
      tc: state.totalCorrect,
      ta: state.totalAnswered,
      c: state.cards,
      m: Object.keys(state.mastered).filter((k) => state.mastered[k]),
      rc: Object.keys(state.redeemedCodes).filter((k) => state.redeemedCodes[k]),
      l: state.lineup
    };
    const json = JSON.stringify(payload);
    const b64 = btoa(unescape(encodeURIComponent(json)));
    return "OT2-" + b64;
  }

  function decodeLockerKey(raw) {
    const trimmed = String(raw || "").trim();
    if (!trimmed) throw new Error("Empty key");
    if (trimmed.startsWith("OT2-")) {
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
      state.cards = d.c || {};
      state.mastered = {};
      (d.m || []).forEach((k) => { state.mastered[k] = true; });
      state.redeemedCodes = {};
      (d.rc || []).forEach((k) => { state.redeemedCodes[k] = true; });
      state.lineup = Object.assign({ LW: null, C: null, RW: null, LD: null, RD: null, G: null }, d.l || {});
      state.cardsSinceBackup = 0;
      state.needsBackupNudge = false;
      return;
    }
    if (trimmed.startsWith("OT11-")) {
      const json = decodeURIComponent(escape(atob(trimmed.slice(5))));
      const d = JSON.parse(json);
      if (d.cards) state.cards = d.cards;
      if (d.name) state.name = d.name;
      if (d.num) state.num = Number(d.num) || 83;
      if (d.pucks) state.pucks = Number(d.pucks) || 0;
      state.starterClaimed = true;
      state.cardsSinceBackup = 0;
      state.needsBackupNudge = false;
      return;
    }
    throw new Error("Invalid key prefix");
  }

  // ---------- Card HTML Renderers ----------
  function renderHeroCardHTML(card, extraBadgeHTML = "") {
    const rMeta = window.RARITY_META[card.rarity] || window.RARITY_META.base;
    const bgStyle = `background: linear-gradient(155deg, ${card.c1} 0%, #09131e 58%, ${card.c2} 100%);`;
    const serial = card.isPersonal ? "TERRIER #00" : "#" + String(card.id).padStart(2, "0") + "/" + TOTAL_CARDS;
    const portraitHTML = card.isPersonal
      ? `<img src="logo.png" alt="Orillia Terriers" class="hc-portrait" style="background:#fff;border-radius:50%;padding:10px;border:3px solid #14b8a6;" />`
      : `<img src="${window.getHeadshotUrl(card.nhlId)}" alt="${card.name}" class="hc-portrait"
           onerror="this.style.display='none';this.nextElementSibling.style.display='flex';" />
         <div class="hc-jersey-fallback" style="display:none;">
           <span class="jnum">#${card.num}</span>
           <span class="jteam">${card.team} • ${card.pos}</span>
         </div>`;

    const statEntries = Object.entries(card.stats || {}).map(([k, v]) => `
      <div class="stat-row">
        <div class="stat-top"><span>${k}</span><span>${v}</span></div>
        <div class="stat-bar"><div style="width:${Math.min(100, v)}%;"></div></div>
      </div>
    `).join("");

    return `
      <div class="hockey-card hero-card rarity-${card.rarity}" style="${bgStyle}">
        ${extraBadgeHTML}
        <div class="card-stripes"></div>
        <div class="card-holo-sheen"></div>
        <div class="card-watermark">#${card.num}</div>

        <div class="hc-top">
          <div>
            <span class="hc-rarity">${rMeta.label}</span>
            <div class="hc-teamline">${card.team} • ${card.pos}</div>
          </div>
          <div class="hc-ovr">
            <div class="num">${card.ovr}</div>
            <div class="lbl">OVR</div>
          </div>
        </div>

        <div class="hc-portrait-wrap">
          <div class="hc-spotlight"></div>
          ${portraitHTML}
        </div>

        <div class="hc-info">
          <div class="hc-name-row">
            <div class="hc-name">${card.name}</div>
            <div class="hc-num">#${card.num}</div>
          </div>
          <div class="hc-trait">${card.trait}</div>
          <div class="hc-highlight">${card.highlight}</div>
          <div class="hc-stats">${statEntries}</div>
        </div>

        <div class="hc-footer">
          <span>ORILLIA TERRIERS U11</span>
          <span>${serial}</span>
        </div>
      </div>
    `;
  }

  function renderMiniCardHTML(card, count, locked = false) {
    const bgStyle = locked
      ? ""
      : `background: linear-gradient(155deg, ${card.c1} 0%, #09131e 62%, ${card.c2} 100%);`;
    const imgHTML = locked
      ? `<div style="font-size:28px;opacity:0.45;">🔒</div>`
      : card.isPersonal
        ? `<img src="logo.png" alt="Terriers" class="mini-img" style="background:#fff;border-radius:50%;padding:5px;" />`
        : `<img src="${window.getHeadshotUrl(card.nhlId)}" alt="${card.name}" class="mini-img"
             onerror="this.style.display='none';this.nextElementSibling.style.display='flex';" />
           <div class="hc-jersey-fallback" style="display:none;width:54px;height:54px;border-width:2px;">
             <span style="font-size:16px;">#${card.num}</span>
           </div>`;

    return `
      <div class="hockey-card mini-card rarity-${locked ? "base" : card.rarity} ${locked ? "locked" : ""}" style="${bgStyle}">
        ${count > 1 ? `<span class="qty-pill">x${count}</span>` : ""}
        <div class="card-stripes"></div>
        ${locked ? "" : `<div class="card-holo-sheen"></div>`}
        <div class="mini-top">
          <span style="opacity:${count > 1 ? 0 : 0.9};">${card.team}</span>
          <span style="color:var(--gold-bright);">${locked ? "??" : card.ovr}</span>
        </div>
        <div class="mini-img-wrap">${imgHTML}</div>
        <div class="mini-name">${locked ? "???" : card.name}</div>
        <div class="mini-sub">${card.pos} • #${card.num}</div>
      </div>
    `;
  }

  // ---------- Navigation & UI Refresh ----------
  let activeZoneFilter = "all";
  let activeBinderFilter = "all";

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

    // Backup Shield Nudge
    const showNudge = state.needsBackupNudge && uniqueCardCount() >= 3;
    $("backupNudge").style.display = showNudge ? "flex" : "none";

    // Position Mastery Badges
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
      $("masteryRewardText").textContent = "🌈 Master Holo Claimed!";
    } else {
      claimBtn.style.display = "none";
      $("masteryRewardText").textContent = "5/5 → Free 🌈 Holo Pack!";
    }
  }

  // ---------- Shift Gameplay & Rink Canvas ----------
  let currentShift = null;
  let rinkAnimFrame = null;
  let animStartTime = 0;
  let lastBadgePositions = []; // For canvas tap hit-testing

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
        // If filtering Set Plays (5 total) + specific position, include that position's set play first + top up from same position
        const extra = window.ALL_PLAYS.filter((p) => p.track === track && !byTrack.includes(p));
        pool = byTrack.concat(shuffle(extra).slice(0, 5 - byTrack.length));
      } else {
        pool = window.ALL_PLAYS.filter((p) => p.track === track);
      }
    } else if (zone === "all") {
      // Full Ice Mix: balanced sample from D-Zone, N-Zone, O-Zone, and Set Plays!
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
      plays,
      idx: 0,
      results: [], // true / false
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

    // Progress dots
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

    // Answer buttons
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

    // Speak Coach Voice callout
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
    const puckGain = isRight ? (currentShift.inOvertime ? 25 : 10) : 0;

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

    // Award completion bonus once
    if (!currentShift.bonusGiven) {
      currentShift.bonusGiven = true;
      const bonus = isPerfect ? 35 : 20;
      currentShift.pucksEarned += bonus;
      state.pucks += bonus;
      state.shiftsCompleted++;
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

    // Ice surface
    ctx.clearRect(0, 0, W, H);
    const iceGrad = ctx.createLinearGradient(0, 0, 0, H);
    iceGrad.addColorStop(0, "#f8fafc");
    iceGrad.addColorStop(1, "#e2ecf5");
    ctx.fillStyle = iceGrad;
    ctx.fillRect(0, 0, W, H);

    // Subtle rink boards border
    ctx.strokeStyle = "#cbd5e1";
    ctx.lineWidth = 6;
    ctx.strokeRect(3, 3, W - 6, H - 6);

    // Draw Rink Markings based on rink type
    if (play.rink === "dzone") {
      // Blue line (top)
      ctx.fillStyle = "#2563eb";
      ctx.fillRect(0, py(15), W, 8);
      // Red goal line (bottom)
      ctx.fillStyle = "#dc2626";
      ctx.fillRect(0, py(84), W, 4);
      // "THE HOUSE" light shaded danger area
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

      // Faceoff circles
      drawFaceoffCircle(ctx, px(26), py(68), 66);
      drawFaceoffCircle(ctx, px(74), py(68), 66);

      // Crease & Goal (Bottom)
      drawCrease(ctx, px(50), py(84), 46, true);
      drawNet(ctx, px(50), py(84), 68, 22, true);
    } else if (play.rink === "ozone") {
      // Red goal line (top)
      ctx.fillStyle = "#dc2626";
      ctx.fillRect(0, py(16), W, 4);
      // Blue line (bottom)
      ctx.fillStyle = "#2563eb";
      ctx.fillRect(0, py(84), W, 8);
      // Scoring slot shading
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

      // Top Crease & Opponent Net + Opponent Goalie
      drawCrease(ctx, px(50), py(16), 46, false);
      drawNet(ctx, px(50), py(16), 68, 22, false);
      drawPlayerDot(ctx, px(50), py(19), "G", false, false);
    } else if (play.rink === "nzone") {
      // Top O-Blue Line & Bottom D-Blue Line
      ctx.fillStyle = "#2563eb";
      ctx.fillRect(0, py(20), W, 8);
      ctx.fillRect(0, py(80), W, 8);
      // Center Red Line
      ctx.fillStyle = "#dc2626";
      ctx.fillRect(0, py(50) - 3, W, 6);
      // Center Circle
      ctx.strokeStyle = "#2563eb";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(px(50), py(50), 66, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = "#2563eb";
      ctx.beginPath();
      ctx.arc(px(50), py(50), 7, 0, Math.PI * 2);
      ctx.fill();
      // Direction cue
      ctx.fillStyle = "rgba(13, 148, 136, 0.65)";
      ctx.font = "900 13px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("▲ TERRIERS ATTACKING UP ▲", px(50), py(12));
    } else if (play.rink === "goalie_full") {
      // Full-ice goalie transition view
      ctx.fillStyle = "#dc2626";
      ctx.fillRect(0, py(12), W, 3);
      ctx.fillRect(0, py(88), W, 3);
      ctx.fillRect(0, py(50) - 2, W, 5);
      ctx.fillStyle = "#2563eb";
      ctx.fillRect(0, py(34), W, 6);
      ctx.fillRect(0, py(66), W, 6);
      // Center circle
      ctx.strokeStyle = "#2563eb";
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(px(50), py(50), 46, 0, Math.PI * 2);
      ctx.stroke();
      // Terriers Bench Door (left boards y=44)
      ctx.fillStyle = "#0d9488";
      ctx.fillRect(0, py(37), 16, py(14));
      ctx.fillStyle = "#0f172a";
      ctx.font = "900 12px sans-serif";
      ctx.textAlign = "left";
      ctx.fillText("🚪 BENCH DOOR", 22, py(45));
      // Both nets
      drawCrease(ctx, px(50), py(88), 42, true);
      drawNet(ctx, px(50), py(88), 62, 18, true);
      drawNet(ctx, px(50), py(12), 56, 16, false);
    }

    // Draw dashed target zone circles (behind players)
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

    // Draw Puck Trail + Arrowhead + Animated Puck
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
    // Arrowhead at pEnd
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

    // Draw Opponents (5)
    const allPlayerCoords = [];
    play.opps.forEach((o) => {
      const ox = px(o.x), oy = py(o.y);
      allPlayerCoords.push([ox, oy]);
      drawPlayerDot(ctx, ox, oy, "OPP", false, false);
    });

    // Draw Terriers (6)
    play.team.forEach((t) => {
      const tx = px(t.x), ty = py(t.y);
      allPlayerCoords.push([tx, ty]);
      drawPlayerDot(ctx, tx, ty, t.r, true, !!t.you, pulse);
    });

    // Draw moving puck slightly offset from player center so OPP/role labels stay readable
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

    // TOPMOST LAYER: Always-visible floating A / B / C / D badges with collision avoidance!
    const letters = ["A", "B", "C", "D"];
    lastBadgePositions = [];
    play.zones.forEach((z, idx) => {
      const zx = px(z.x), zy = py(z.y);
      // Candidate positions: center first, then 8 outer rim points if overlapped by a player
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
      // Gold glowing ring around YOU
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

  // Click/Tap directly on the Rink Canvas zones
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

  // ---------- Pack Rolling & Stacked 1-by-1 Swipeable Reveal ----------
  let activePack = null; // { type, pulls: [{card, isNew, dupePucks}], idx, flipped, totalDupePucks }

  function rollPackCards(packType) {
    const all = window.NHL_CARDS;
    const byRarity = (r) => all.filter((c) => c.rarity === r);
    const pickRandom = (arr) => arr[Math.floor(Math.random() * arr.length)];

    function rollByWeights(wHolo, wGold, wSilver) {
      const r = Math.random();
      if (r < wHolo) return pickRandom(byRarity("holo"));
      if (r < wHolo + wGold) return pickRandom(byRarity("gold"));
      if (r < wHolo + wGold + wSilver) return pickRandom(byRarity("silver"));
      return pickRandom(byRarity("base"));
    }

    let chosen = [];
    if (packType === "starter") {
      // Coach's Welcome Pack: 1 guaranteed Maple Leaf + 1 Silver/Gold + 1 Base/Silver
      const leafs = all.filter((c) => c.team === "TOR" && c.rarity !== "holo");
      chosen = [pickRandom(byRarity("base")), pickRandom(leafs), rollByWeights(0.18, 0.52, 0.30)];
    } else if (packType === "holo") {
      chosen = [rollByWeights(0.15, 0.55, 0.30), rollByWeights(0.25, 0.55, 0.20), pickRandom(byRarity("holo"))];
    } else if (packType === "gold") {
      chosen = [rollByWeights(0.08, 0.32, 0.45), rollByWeights(0.12, 0.48, 0.35), rollByWeights(0.28, 0.65, 0.07)];
    } else if (packType === "leafs") {
      const leafs = all.filter((c) => c.team === "TOR");
      chosen = [pickRandom(leafs), pickRandom(leafs), pickRandom(leafs)];
    } else if (packType === "goalie") {
      const gs = all.filter((c) => c.pos === "G");
      chosen = [pickRandom(gs), pickRandom(gs), pickRandom(gs)];
    } else if (packType === "defense") {
      const ds = all.filter((c) => c.pos === "LD" || c.pos === "RD");
      chosen = [pickRandom(ds), pickRandom(ds), pickRandom(ds)];
    } else if (packType === "forward") {
      const fs = all.filter((c) => c.pos === "C" || c.pos === "LW" || c.pos === "RW");
      chosen = [pickRandom(fs), pickRandom(fs), pickRandom(fs)];
    } else if (packType === "newcard") {
      const missing = all.filter((c) => !state.cards[c.id]);
      const guaranteed = missing.length > 0 ? pickRandom(missing) : pickRandom(byRarity("holo"));
      chosen = [rollByWeights(0.08, 0.25, 0.40), rollByWeights(0.12, 0.35, 0.40), guaranteed];
    } else {
      // Standard Ice Pack
      chosen = [rollByWeights(0.04, 0.16, 0.35), rollByWeights(0.06, 0.22, 0.38), rollByWeights(0.14, 0.36, 0.38)];
    }

    // Sort so the RAREST card is always saved for Card #3!
    chosen.sort((a, b) => window.RARITY_META[a.rarity].rank - window.RARITY_META[b.rarity].rank);

    // Apply to state & calculate NEW vs DUPE +⚫ Pucks
    let totalDupePucks = 0;
    let pulledHolo = false;
    let newCount = 0;
    const pulls = chosen.map((card) => {
      const prev = state.cards[card.id] || 0;
      const isNew = prev === 0;
      state.cards[card.id] = prev + 1;
      let dupePucks = 0;
      if (isNew) {
        newCount++;
        state.cardsSinceBackup++;
      } else {
        dupePucks = window.RARITY_META[card.rarity].dupePucks;
        totalDupePucks += dupePucks;
        state.pucks += dupePucks;
      }
      if (card.rarity === "holo") pulledHolo = true;
      return { card, isNew, dupePucks };
    });

    if (pulledHolo || state.cardsSinceBackup >= 6) {
      state.needsBackupNudge = true;
    }
    saveState();
    refreshHeader();
    return { type: packType, pulls, idx: 0, flipped: false, totalDupePucks, newCount };
  }

  const PACK_TITLES = {
    starter: { title: "COACH'S WELCOME PACK", label: "WELCOME PACK", cls: "" },
    ice:     { title: "TERRIERS ICE PACK", label: "ICE PACK", cls: "" },
    gold:    { title: "ALL-STAR GOLD PACK", label: "GOLD ALL-STAR", cls: "pack-gold" },
    holo:    { title: "MASTER ULTRA-RARE PACK", label: "ULTRA HOLO PACK", cls: "pack-holo" },
    leafs:   { title: "MAPLE LEAFS FAN PACK", label: "MAPLE LEAFS PACK", cls: "pack-leafs" },
    newcard: { title: "GUARANTEED NEW PACK", label: "GUARANTEED NEW", cls: "pack-holo" },
    goalie:  { title: "GOALIE VAULT PACK", label: "GOALIE VAULT", cls: "" },
    defense: { title: "DEFENSEMEN PACK", label: "BLUE LINE PACK", cls: "" },
    forward: { title: "FORWARDS PACK", label: "SNIPER PACK", cls: "" }
  };

  function openPackModal(packType) {
    activePack = rollPackCards(packType);
    const meta = PACK_TITLES[packType] || PACK_TITLES.ice;
    $("packTypeTitle").textContent = meta.title;
    $("packBannerLabel").textContent = meta.label;
    $("foilPackEl").className = "foil-pack " + meta.cls;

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

    $("revealHeader").textContent = `CARD ${activePack.idx + 1} OF ${activePack.pulls.length} — TAP TO REVEAL!`;
    $("revealHint").textContent = remaining === 0 ? "Final card of the pack! Could it be a big pull?!" : "Tap the card to flip it over!";

    const flipEl = $("flipCardEl");
    flipEl.className = "flip-container";

    const backEl = $("revealCardBack");
    backEl.className = "card-back";
    if (pull.card.rarity === "holo") {
      backEl.classList.add("tease-holo");
      $("revealTeaseText").textContent = "🌈 ULTRA-RARE GLOW! TAP!";
    } else if (pull.card.rarity === "gold") {
      backEl.classList.add("tease-gold");
      $("revealTeaseText").textContent = "✨ GOLD SHIMMER! TAP!";
    } else {
      $("revealTeaseText").textContent = "TAP TO REVEAL";
    }

    const badgeHTML = pull.isNew
      ? `<span class="pull-tag new">NEW!</span>`
      : `<span class="pull-tag dupe">DUPE +${pull.dupePucks} ⚫</span>`;
    $("revealCardFront").innerHTML = renderHeroCardHTML(pull.card, badgeHTML);
    $("btnNextRevealCard").style.display = "none";
  }

  function flipCurrentRevealCard() {
    if (!activePack || activePack.flipped) return;
    const pull = activePack.pulls[activePack.idx];
    const flipEl = $("flipCardEl");
    activePack.flipped = true;

    const rarity = pull.card.rarity;
    window.TerriersAudio.playPreFlipRiser(rarity);

    const delay = rarity === "holo" ? 420 : (rarity === "gold" ? 280 : 60);
    if (rarity === "holo" || rarity === "gold") {
      flipEl.classList.add("charging");
    }

    setTimeout(() => {
      flipEl.classList.remove("charging");
      flipEl.classList.add("flipped");
      window.TerriersAudio.playCardReveal(rarity);

      if (rarity === "holo") {
        const flash = $("holoFlash");
        flash.classList.remove("boom");
        void flash.offsetWidth;
        flash.classList.add("boom");
      }

      $("revealHeader").textContent = `${pull.card.name.toUpperCase()} (${pull.card.ovr} OVR)!`;
      $("revealHint").textContent = activePack.idx + 1 < activePack.pulls.length
        ? "👈 Swipe card left/right or tap button for next card!"
        : "👈 Swipe or tap button to finish pack!";

      const nextBtn = $("btnNextRevealCard");
      nextBtn.textContent = activePack.idx + 1 < activePack.pulls.length
        ? "Next Card →"
        : "See Pack Recap →";
      nextBtn.style.display = "flex";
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
        showPackRecap();
      } else {
        renderRevealCard();
      }
    }, 220);
  }

  function showPackRecap() {
    $("packRevealPhase").style.display = "none";
    $("packRecapPhase").style.display = "block";
    const summaryParts = [];
    if (activePack.newCount > 0) summaryParts.push(`${activePack.newCount} NEW card${activePack.newCount > 1 ? "s" : ""}`);
    if (activePack.totalDupePucks > 0) summaryParts.push(`+${activePack.totalDupePucks} ⚫ Pucks from dupes`);
    $("packRecapSummary").textContent = summaryParts.join(" • ") || "Added to your collection!";

    $("packRecapGrid").innerHTML = activePack.pulls.map((p) => {
      const tag = p.isNew ? "NEW!" : `+${p.dupePucks}⚫`;
      return `
        <div style="position:relative;" onclick="window._inspectCard(${p.card.id})">
          ${renderMiniCardHTML(p.card, 1, false)}
          <div style="font-size:10px;font-weight:900;margin-top:4px;color:${p.isNew ? "#5eead4" : "#fbbf24"};">${tag}</div>
        </div>
      `;
    }).join("");
  }

  function closePackOverlay(goBinder = false) {
    window.TerriersAudio.stopPackSuspense();
    $("packOverlay").classList.remove("open");
    activePack = null;
    if (goBinder) switchView("viewBinder");
    else renderLobby();
  }

  // Swipe touch/pointer gestures on the reveal deck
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

  // ---------- Card Binder & Inspector ----------
  function renderBinder() {
    refreshHeader();
    const myCard = buildPersonalCard();
    $("myCardMiniSlot").innerHTML = renderMiniCardHTML(myCard, 1, false);
    $("myCardTitle").textContent = `${myCard.name} #${myCard.num} (${myCard.pos})`;
    $("myCardStage").textContent = myCard.stageLabel;
    $("myCardNextGoal").textContent = myCard.nextGoal;

    $("binderCount").textContent = `${uniqueCardCount()}/${TOTAL_CARDS}`;

    let list = window.NHL_CARDS.slice();
    if (activeBinderFilter === "tor") list = list.filter((c) => c.team === "TOR");
    else if (activeBinderFilter === "goalies") list = list.filter((c) => c.pos === "G");
    else if (activeBinderFilter === "rare") list = list.filter((c) => c.rarity === "gold" || c.rarity === "holo");
    else if (activeBinderFilter === "missing") list = list.filter((c) => !state.cards[c.id]);

    $("binderGrid").innerHTML = list.map((card) => {
      const cnt = state.cards[card.id] || 0;
      const locked = cnt === 0;
      return `<div data-cid="${card.id}" data-locked="${locked ? "1" : "0"}">${renderMiniCardHTML(card, cnt, locked)}</div>`;
    }).join("");

    document.querySelectorAll("#binderGrid > div").forEach((el) => {
      el.addEventListener("click", () => {
        if (el.dataset.locked === "1") {
          showToast("Play shifts or visit the Pro Shop to unlock this card!");
        } else {
          openInspector(Number(el.dataset.cid));
        }
      });
    });
  }

  function openInspector(cardId) {
    const card = getCardById(cardId);
    if (!card) return;
    const slot = $("inspectCardSlot");
    slot.innerHTML = renderHeroCardHTML(card);
    $("modalInspect").classList.add("open");

    // 3D interactive foil tilt
    const hc = slot.querySelector(".hero-card");
    if (hc) {
      const handleMove = (clientX, clientY) => {
        const r = hc.getBoundingClientRect();
        const nx = ((clientX - r.left) / r.width - 0.5) * 2;
        const ny = ((clientY - r.top) / r.height - 0.5) * 2;
        hc.style.transform = `perspective(800px) rotateY(${nx * 14}deg) rotateX(${-ny * 12}deg)`;
      };
      hc.onmousemove = (e) => handleMove(e.clientX, e.clientY);
      hc.ontouchmove = (e) => handleMove(e.touches[0].clientX, e.touches[0].clientY);
      hc.onmouseleave = () => { hc.style.transform = ""; };
      hc.ontouchend = () => { hc.style.transform = ""; };
    }
  }
  window._inspectCard = openInspector;

  // ---------- Pro Shop ----------
  function renderShop() {
    refreshHeader();
    $("shopPucks").textContent = state.pucks;
    $("shopGrid").innerHTML = SHOP_PACKS.map((sp) => {
      const canAfford = state.pucks >= sp.price;
      return `
        <div class="shop-item">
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
  }

  // ---------- Starting 6 Lineup ----------
  const LINEUP_SLOTS = ["LW", "C", "RW", "LD", "RD", "G"];
  let pickingSlot = null;

  function renderLineup() {
    refreshHeader();
    let totalOvr = 0, filled = 0;
    LINEUP_SLOTS.forEach((slot) => {
      const el = $("slot" + slot);
      const cid = state.lineup[slot];
      const card = cid ? getCardById(cid) : null;
      if (card) {
        filled++;
        totalOvr += card.ovr;
        el.classList.add("filled");
        const img = card.isPersonal
          ? `<img src="logo.png" alt="Terriers" style="background:#fff;border-radius:50%;padding:4px;" />`
          : `<img src="${window.getHeadshotUrl(card.nhlId)}" alt="${card.name}" onerror="this.style.display='none';" />`;
        el.innerHTML = `
          <span class="slot-pos">${slot} • ${card.ovr}</span>
          ${img}
          <span class="slot-name">${card.name}</span>
        `;
      } else {
        el.classList.remove("filled");
        el.innerHTML = `
          <span class="slot-pos">${slot}</span>
          <span style="font-size:20px;opacity:0.45;">＋</span>
          <span style="font-size:10px;color:var(--text-muted);">Tap to Pick</span>
        `;
      }
    });
    $("lineupOvr").textContent = filled > 0 ? `Team OVR: ${Math.round(totalOvr / filled)}` : "Team OVR: --";
  }

  function openSlotPicker(slot) {
    pickingSlot = slot;
    $("slotPickerTitle").textContent = `Pick Player for ${slot}`;
    const myCard = buildPersonalCard();
    const owned = window.NHL_CARDS.filter((c) => state.cards[c.id] > 0);

    // Filter matching position first (Goalie slot prefers G, skater slots prefer skaters)
    const eligible = slot === "G"
      ? [myCard].concat(owned.filter((c) => c.pos === "G"))
      : [myCard].concat(owned.filter((c) => c.pos !== "G"));

    const listEl = $("slotPickerList");
    if (eligible.length === 0) {
      listEl.innerHTML = `<p style="font-size:12.5px;color:var(--text-muted);">Open some packs first to collect players for this slot!</p>`;
    } else {
      listEl.innerHTML = eligible.map((c) => `
        <button class="btn btn-ghost btn-full" style="justify-content:space-between;" data-pick="${c.id}">
          <span>${c.isPersonal ? "⭐ " : ""}${c.name} (#${c.num} • ${c.team} ${c.pos})</span>
          <span style="color:var(--gold-bright);">${c.ovr} OVR</span>
        </button>
      `).join("");
      listEl.querySelectorAll("[data-pick]").forEach((b) => {
        b.addEventListener("click", () => {
          state.lineup[pickingSlot] = b.dataset.pick === "MY_CARD" ? "MY_CARD" : Number(b.dataset.pick);
          saveState();
          $("modalSlotPicker").classList.remove("open");
          renderLineup();
        });
      });
    }
    $("modalSlotPicker").classList.add("open");
  }

  function shareLineup() {
    const lines = [`🏒 ${state.name} #${state.num}'s Orillia Terriers U11 Starting 6:`];
    LINEUP_SLOTS.forEach((s) => {
      const c = state.lineup[s] ? getCardById(state.lineup[s]) : null;
      lines.push(`${s}: ${c ? `${c.name} (${c.ovr} OVR)` : "Empty"}`);
    });
    lines.push(`🃏 Binder: ${uniqueCardCount()}/${TOTAL_CARDS} | 🏆 Mastered: ${masteredCount()}/5`);
    const txt = lines.join("\n");
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(txt).then(() => showToast("Copied Starting 6! Paste into team chat!"));
    } else {
      prompt("Copy your Starting 6:", txt);
    }
  }

  // ---------- Modals & Controls Wiring ----------
  function openProfileModal() {
    $("inpName").value = state.name || "Terrier";
    $("inpNum").value = state.num || 83;
    $("inpPos").value = state.pos || "G";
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
    // Bottom nav
    document.querySelectorAll(".nav-btn").forEach((b) => {
      b.addEventListener("click", () => switchView(b.dataset.tab));
    });

    // Header shortcuts
    $("btnTopPucks").addEventListener("click", () => switchView("viewShop"));
    $("btnTopCards").addEventListener("click", () => switchView("viewBinder"));
    $("btnQuickShop").addEventListener("click", () => switchView("viewShop"));
    $("btnOpenProfile").addEventListener("click", openProfileModal);
    $("playerTagChip").addEventListener("click", openProfileModal);
    $("btnEditMyCard").addEventListener("click", openProfileModal);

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

    // Welcome Pack & Mastery Holo Pack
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

    // Zone selector pills
    document.querySelectorAll("#zonePills .zone-pill").forEach((pill) => {
      pill.addEventListener("click", () => {
        activeZoneFilter = pill.dataset.zone;
        document.querySelectorAll("#zonePills .zone-pill").forEach((p) => p.classList.toggle("active", p === pill));
      });
    });

    // Position track buttons
    document.querySelectorAll("#posGrid .pos-card").forEach((card) => {
      card.addEventListener("click", () => startShift(card.dataset.track));
    });

    // Shift view controls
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

    // Summary view controls
    $("btnStartOvertime").addEventListener("click", startOvertimeRedemption);
    $("btnOpenShiftPack").addEventListener("click", () => {
      if (!currentShift || currentShift.packClaimed) return;
      currentShift.packClaimed = true;
      $("btnOpenShiftPack").style.display = "none";
      const pt = $("btnOpenShiftPack").dataset.packtype || "ice";
      openPackModal(pt);
    });
    $("btnSummaryBench").addEventListener("click", () => switchView("viewLobby"));

    // Pack overlay controls
    $("foilPackEl").addEventListener("click", ripOpenFoilPack);
    $("flipCardEl").addEventListener("click", () => {
      if (activePack && !activePack.flipped) flipCurrentRevealCard();
    });
    $("btnNextRevealCard").addEventListener("click", advanceRevealCard);
    $("btnAddToBinder").addEventListener("click", () => closePackOverlay(false));
    $("btnPackToBinder").addEventListener("click", () => closePackOverlay(true));
    setupRevealSwipe();

    // Binder filters & personal card inspect
    $("myCardMiniSlot").addEventListener("click", () => openInspector("MY_CARD"));
    $("btnInspectMyCard").addEventListener("click", () => openInspector("MY_CARD"));
    document.querySelectorAll("#binderFilters .zone-pill").forEach((pill) => {
      pill.addEventListener("click", () => {
        activeBinderFilter = pill.dataset.filter;
        document.querySelectorAll("#binderFilters .zone-pill").forEach((p) => p.classList.toggle("active", p === pill));
        renderBinder();
      });
    });

    // Lineup slots
    LINEUP_SLOTS.forEach((slot) => {
      $("slot" + slot).addEventListener("click", () => openSlotPicker(slot));
    });
    $("btnShareLineup").addEventListener("click", shareLineup);
    $("btnCloseSlotPicker").addEventListener("click", () => $("modalSlotPicker").classList.remove("open"));

    // Inspector modal close
    $("btnCloseInspect").addEventListener("click", () => $("modalInspect").classList.remove("open"));
    $("modalInspect").addEventListener("click", (e) => {
      if (e.target === $("modalInspect")) $("modalInspect").classList.remove("open");
    });

    // Profile modal
    $("btnCloseProfile").addEventListener("click", () => $("modalProfile").classList.remove("open"));
    $("btnSaveProfile").addEventListener("click", () => {
      const n = ($("inpName").value || "").trim() || "Terrier";
      const j = Math.max(1, Math.min(99, Number($("inpNum").value) || 83));
      const p = $("inpPos").value || "G";
      state.name = n;
      state.num = j;
      state.pos = p;
      saveState();
      $("modalProfile").classList.remove("open");
      refreshHeader();
      renderBinder();
      showToast(`Saved: ${n} #${j} (${p})!`);
    });

    // Coach code modal
    $("btnOpenCoachCode").addEventListener("click", () => $("modalCoachCode").classList.add("open"));
    $("btnCloseCoachCode").addEventListener("click", () => $("modalCoachCode").classList.remove("open"));
    $("btnRedeemCode").addEventListener("click", redeemCoachCode);

    // Backup / Save Shield modal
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
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(key).then(() => showToast("Locker Key copied! Save it somewhere safe!"));
      } else {
        $("txtExportKey").select();
        document.execCommand("copy");
        showToast("Locker Key copied!");
      }
    });

    $("btnEmailKey").addEventListener("click", () => {
      const key = $("txtExportKey").value;
      state.cardsSinceBackup = 0;
      state.needsBackupNudge = false;
      saveState();
      renderLobby();
      const subject = encodeURIComponent(`Orillia Terriers Hockey IQ Backup — ${state.name} #${state.num} (${uniqueCardCount()}/${TOTAL_CARDS} Cards)`);
      const body = encodeURIComponent(
        `Keep this email safe! If we ever switch phones or clear browser history, paste this Locker Key into the "Save / Backup" button in the Orillia Terriers Hockey IQ app:\n\n` +
        `Player: ${state.name} #${state.num} (${state.pos})\n` +
        `Cards Collected: ${uniqueCardCount()}/${TOTAL_CARDS}\n` +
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

  // ---------- Boot ----------
  loadState();
  bindAllEvents();
  renderLobby();
})();
