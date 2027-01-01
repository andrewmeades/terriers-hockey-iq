// =========================================================
// ORILLIA TERRIERS U11 — PURE WEB AUDIO ARENA ENGINE + VOICE
// Zero external CDN dependencies — works offline at the rink!
// v3.1 Voice Hardening: Synchronous tap speak(), voice warmup,
// GC-safe utterance lock, and visibilitychange queue recovery.
// =========================================================
(function () {
  let ctx = null;
  let suspenseTimer = null;
  let suspenseStep = 0;

  // Persistent voice state (prevents Chrome utterance GC & cold voice list)
  let cachedVoices = [];
  let activeUtterance = null;

  function loadVoices() {
    try {
      if (!("speechSynthesis" in window)) return [];
      const list = window.speechSynthesis.getVoices();
      if (list && list.length > 0) cachedVoices = list;
      return cachedVoices;
    } catch (_) {
      return [];
    }
  }

  function pickLocalEnglishVoice() {
    const voices = loadVoices();
    if (!voices.length) return null;
    // Prefer on-device local English voices (en-CA / en-US / en-*) so it works offline at the rink
    const localEn = voices.filter((v) => v.localService && /^en([-_]|$)/i.test(v.lang || ""));
    if (localEn.length) {
      return (
        localEn.find((v) => /^en[-_]CA$/i.test(v.lang)) ||
        localEn.find((v) => /^en[-_]US$/i.test(v.lang)) ||
        localEn[0]
      );
    }
    const anyEn = voices.filter((v) => /^en([-_]|$)/i.test(v.lang || ""));
    return anyEn[0] || voices[0] || null;
  }

  if ("speechSynthesis" in window) {
    loadVoices();
    try {
      window.speechSynthesis.onvoiceschanged = loadVoices;
    } catch (_) {}
  }

  // Clear any wedged speech queue when returning to a backgrounded tab
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") {
      loadVoices();
      try {
        if ("speechSynthesis" in window && (window.speechSynthesis.speaking || window.speechSynthesis.pending)) {
          window.speechSynthesis.cancel();
        }
      } catch (_) {}
    }
  });

  function getCtx() {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) ctx = new AC();
    }
    if (ctx && ctx.state === "suspended") {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function isSfxOn() {
    return window.AppState ? window.AppState.sfxOn !== false : true;
  }

  function isVoiceOn() {
    return window.AppState ? window.AppState.voiceOn !== false : true;
  }

  function playTone(freq, startOffset, duration, type = "sawtooth", gainVal = 0.14, slideTo = null) {
    const c = getCtx();
    if (!c) return;
    const now = c.currentTime + startOffset;
    const osc = c.createOscillator();
    const gain = c.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (slideTo) {
      osc.frequency.exponentialRampToValueAtTime(slideTo, now + duration);
    }
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(gainVal, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + duration);
    osc.connect(gain);
    gain.connect(c.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  function playKick(offset = 0, vol = 0.28) {
    const c = getCtx();
    if (!c) return;
    const now = c.currentTime + offset;
    const osc = c.createOscillator();
    const gain = c.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(145, now);
    osc.frequency.exponentialRampToValueAtTime(38, now + 0.13);
    gain.gain.setValueAtTime(vol, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
    osc.connect(gain);
    gain.connect(c.destination);
    osc.start(now);
    osc.stop(now + 0.17);
  }

  function playClap(offset = 0, vol = 0.12) {
    const c = getCtx();
    if (!c) return;
    const now = c.currentTime + offset;
    const bufferSize = Math.floor(c.sampleRate * 0.09);
    const buffer = c.createBuffer(1, bufferSize, c.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.25));
    }
    const noise = c.createBufferSource();
    noise.buffer = buffer;
    const filter = c.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.value = 1400;
    const gain = c.createGain();
    gain.gain.setValueAtTime(vol, now);
    noise.connect(filter);
    filter.connect(gain);
    gain.connect(c.destination);
    noise.start(now);
  }

  function playCrowdRoar(duration = 1.2, vol = 0.16) {
    const c = getCtx();
    if (!c) return;
    const now = c.currentTime;
    const len = Math.floor(c.sampleRate * duration);
    const buf = c.createBuffer(1, len, c.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) {
      const env = Math.sin((i / len) * Math.PI);
      d[i] = (Math.random() * 2 - 1) * env;
    }
    const src = c.createBufferSource();
    src.buffer = buf;
    const bp = c.createBiquadFilter();
    bp.type = "bandpass";
    bp.frequency.value = 950;
    bp.Q.value = 0.8;
    const g = c.createGain();
    g.gain.setValueAtTime(vol, now);
    src.connect(bp); bp.connect(g); g.connect(c.destination);
    src.start(now);
  }

  // Zombie Nation–inspired bouncing stadium chant loop
  const CHANT_NOTES = [
    220.00, 0, 261.63, 293.66,
    329.63, 0, 329.63, 293.66,
    261.63, 0, 293.66, 261.63,
    220.00, 0, 196.00, 220.00
  ];

  function startPackSuspense() {
    stopPackSuspense();
    if (!isSfxOn()) return;
    getCtx();
    suspenseStep = 0;
    const stepMs = 185;
    const tick = () => {
      if (!isSfxOn()) { stopPackSuspense(); return; }
      const idx = suspenseStep % CHANT_NOTES.length;
      const note = CHANT_NOTES[idx];
      if (idx % 2 === 0) playKick(0, 0.24);
      if (idx % 4 === 2) playClap(0, 0.11);
      if (note > 0) {
        playTone(note, 0, 0.15, "sawtooth", 0.09);
        playTone(note * 2, 0, 0.12, "triangle", 0.05);
      }
      suspenseStep++;
    };
    tick();
    suspenseTimer = setInterval(tick, stepMs);
  }

  function stopPackSuspense() {
    if (suspenseTimer) {
      clearInterval(suspenseTimer);
      suspenseTimer = null;
    }
  }

  // Foil Rip + Classic Arena Organ "CHARGE!"
  function playPackRip() {
    stopPackSuspense();
    if (!isSfxOn()) return;
    const c = getCtx();
    if (!c) return;
    const len = Math.floor(c.sampleRate * 0.22);
    const buf = c.createBuffer(1, len, c.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len);
    const src = c.createBufferSource();
    src.buffer = buf;
    const bp = c.createBiquadFilter();
    bp.type = "highpass";
    bp.frequency.value = 1800;
    const g = c.createGain();
    g.gain.setValueAtTime(0.22, c.currentTime);
    src.connect(bp); bp.connect(g); g.connect(c.destination);
    src.start();

    const organ = [
      [392.00, 0.08, 0.11],
      [523.25, 0.20, 0.11],
      [659.25, 0.32, 0.11],
      [783.99, 0.44, 0.22],
      [659.25, 0.68, 0.11],
      [783.99, 0.80, 0.36]
    ];
    organ.forEach(([f, t, dur]) => {
      playTone(f, t, dur, "triangle", 0.14);
      playTone(f * 2, t, dur, "sine", 0.05);
    });
  }

  function playPreFlipRiser(rarity) {
    if (!isSfxOn()) return;
    if (rarity === "diamond" || rarity === "mythic") {
      playKick(0, 0.30);
      playKick(0.22, 0.30);
      playKick(0.44, 0.32);
      playTone(140, 0, 0.64, "sawtooth", 0.13, 1046);
      playTone(220, 0.08, 0.56, "triangle", 0.12, 1568);
    } else if (rarity === "holo") {
      playTone(180, 0, 0.45, "sawtooth", 0.12, 880);
      playTone(270, 0.08, 0.37, "triangle", 0.10, 1320);
    } else if (rarity === "gold") {
      playTone(220, 0, 0.34, "triangle", 0.11, 660);
    } else {
      playTone(260, 0, 0.14, "sine", 0.08, 440);
    }
  }

  function playCardReveal(rarity) {
    if (!isSfxOn()) return;
    if (rarity === "diamond") {
      // ULTRA-RARE DIAMOND CHASE: CRYSTAL SPARKLES + DOUBLE GOAL HORN + CROWD ROAR!
      playCrowdRoar(1.6, 0.20);
      [116.54, 146.83, 174.61, 118.2].forEach(f => {
        playTone(f, 0.0, 0.55, "sawtooth", 0.12);
        playTone(f, 0.62, 0.95, "sawtooth", 0.12);
      });
      [783.99, 1046.5, 1318.5, 1568.0, 2093.0, 2637.0, 3136.0].forEach((f, i) => {
        playTone(f, 0.08 + i * 0.07, 0.52, "sine", 0.12);
      });
    } else if (rarity === "coach" || rarity === "achievement") {
      playCrowdRoar(0.9, 0.13);
      [[392,0,0.14],[523.25,0.11,0.14],[659.25,0.22,0.16],[783.99,0.34,0.22],[1046.5,0.48,0.48]].forEach(([f,t,d]) => {
        playTone(f, t, d, "triangle", 0.13);
      });
    } else if (rarity === "mythic") {
      // DOUBLE NHL GOAL HORN + CROWD ROAR + CHAMPIONSHIP CHIMES!
      playCrowdRoar(1.45, 0.18);
      [116.54, 146.83, 174.61, 118.2].forEach(f => {
        playTone(f, 0.0, 0.55, "sawtooth", 0.12);
        playTone(f, 0.62, 0.90, "sawtooth", 0.12);
      });
      [523.25, 659.25, 783.99, 1046.5, 1318.5, 1568.0, 2093.0].forEach((f, i) => {
        playTone(f, 0.12 + i * 0.08, 0.46, "triangle", 0.12);
      });
    } else if (rarity === "holo") {
      [116.54, 146.83, 174.61, 118.2].forEach(f => {
        playTone(f, 0.0, 0.85, "sawtooth", 0.11);
      });
      [523.25, 659.25, 783.99, 1046.5, 1318.5, 1568.0].forEach((f, i) => {
        playTone(f, 0.18 + i * 0.075, 0.38, "triangle", 0.11);
      });
    } else if (rarity === "gold") {
      [[392,0,0.14],[523.25,0.12,0.14],[659.25,0.24,0.18],[783.99,0.40,0.42]].forEach(([f,t,d]) => {
        playTone(f, t, d, "sawtooth", 0.09);
        playTone(f * 0.5, t, d, "triangle", 0.08);
      });
    } else if (rarity === "silver") {
      playTone(440, 0, 0.14, "triangle", 0.10);
      playTone(659.25, 0.10, 0.24, "triangle", 0.11);
    } else {
      playTone(392, 0, 0.12, "sine", 0.09);
      playTone(523.25, 0.08, 0.18, "sine", 0.10);
    }
  }

  function playCorrect() {
    if (!isSfxOn()) return;
    playTone(523.25, 0, 0.11, "triangle", 0.13);
    playTone(659.25, 0.09, 0.11, "triangle", 0.13);
    playTone(783.99, 0.18, 0.24, "triangle", 0.15);
  }

  function playWrong() {
    if (!isSfxOn()) return;
    playTone(175, 0, 0.18, "sawtooth", 0.11, 135);
    playTone(135, 0.16, 0.22, "sawtooth", 0.10, 105);
  }

  function playOvertimeSiren() {
    if (!isSfxOn()) return;
    playTone(320, 0, 0.35, "sawtooth", 0.11, 620);
    playTone(620, 0.35, 0.35, "sawtooth", 0.11, 320);
  }

  function playSwipe() {
    if (!isSfxOn()) return;
    playTone(480, 0, 0.09, "sine", 0.06, 220);
  }

  // Synchronous tap-safe Coach Voice (no setTimeout dropping Chrome/Safari user gesture)
  function speakCoach(text) {
    if (!isVoiceOn()) return;
    if (!("speechSynthesis" in window)) return;
    try {
      const synth = window.speechSynthesis;
      const clean = String(text || "")
        .replace(/\bLD\b/g, "Left D")
        .replace(/\bRD\b/g, "Right D")
        .replace(/\bLW\b/g, "Left Wing")
        .replace(/\bRW\b/g, "Right Wing")
        .replace(/\bD-to-D\b/g, "D to D")
        .replace(/\bO-Zone\b/gi, "Offensive Zone")
        .replace(/\bD-Zone\b/gi, "Defensive Zone");

      if (synth.speaking || synth.pending) {
        synth.cancel();
      }

      const utter = new SpeechSynthesisUtterance(clean);
      utter.lang = "en-CA";
      utter.rate = 0.98;
      utter.pitch = 1.0;
      utter.volume = 1.0;

      const voice = pickLocalEnglishVoice();
      if (voice) utter.voice = voice;

      // Keep strong reference so Chrome doesn't GC the utterance mid-playback
      activeUtterance = utter;
      utter.onend = () => { if (activeUtterance === utter) activeUtterance = null; };
      utter.onerror = () => { if (activeUtterance === utter) activeUtterance = null; };

      synth.speak(utter);
    } catch (_) {}
  }

  function stopVoice() {
    try {
      activeUtterance = null;
      if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    } catch (_) {}
  }

  window.TerriersAudio = {
    startPackSuspense,
    stopPackSuspense,
    playPackRip,
    playPreFlipRiser,
    playCardReveal,
    playCorrect,
    playWrong,
    playOvertimeSiren,
    playSwipe,
    speakCoach,
    stopVoice
  };
})();
