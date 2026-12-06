/* Polish Quest — speech synthesis, speech recognition, sound effects (all free browser APIs). */
(function () {
  'use strict';
  const PQ = window.PQ;

  const synth = window.speechSynthesis || null;
  let voices = [];
  function loadVoices() { try { voices = synth ? synth.getVoices() : []; } catch (e) { voices = []; } }
  if (synth) { loadVoices(); if ('onvoiceschanged' in synth) synth.onvoiceschanged = loadVoices; }

  const Rec = window.SpeechRecognition || window.webkitSpeechRecognition || null;
  let actx = null;

  const A = {
    get canSpeak() { return !!synth; },
    get canListen() { return !!Rec; },
    polishVoices() { return voices.filter((v) => /^pl/i.test(v.lang)); },
    hasPolishVoice() { return A.polishVoices().length > 0; },

    voice() {
      const pl = A.polishVoices();
      const want = PQ.G.s.settings.voice;
      return pl.find((v) => v.name === want) || pl.find((v) => /natural|google|online/i.test(v.name)) || pl[0] || null;
    },

    /** Speak Polish text. Resolves when done (or immediately when unsupported). */
    say(text, opts) {
      opts = opts || {};
      return new Promise((resolve) => {
        if (!synth || !text) return resolve(false);
        try {
          synth.cancel();
          const u = new SpeechSynthesisUtterance(PQ.G.tpl(text));
          u.lang = 'pl-PL';
          const v = A.voice(); if (v) u.voice = v;
          u.rate = opts.rate || PQ.G.s.settings.rate || 0.85;
          u.onend = () => resolve(true);
          u.onerror = () => resolve(false);
          synth.speak(u);
          setTimeout(() => resolve(true), 12000);
        } catch (e) { resolve(false); }
      });
    },
    stop() { try { synth && synth.cancel(); } catch (e) { /* ignore */ } },

    /** Listen once in Polish. Resolves {ok, text, alts} or {ok:false, error}. */
    listen() {
      return new Promise((resolve) => {
        if (!Rec) return resolve({ ok: false, error: 'unsupported' });
        let done = false;
        try {
          const r = new Rec();
          r.lang = 'pl-PL'; r.interimResults = false; r.maxAlternatives = 5;
          r.onresult = (e) => {
            done = true;
            const alts = Array.from(e.results[0]).map((a) => a.transcript);
            resolve({ ok: true, text: alts[0] || '', alts });
          };
          r.onerror = (e) => { if (!done) { done = true; resolve({ ok: false, error: e.error || 'error' }); } };
          r.onend = () => { if (!done) { done = true; resolve({ ok: false, error: 'no-speech' }); } };
          r.start();
          setTimeout(() => { if (!done) { try { r.stop(); } catch (_) { /* ignore */ } } }, 7000);
        } catch (e) { resolve({ ok: false, error: 'blocked' }); }
      });
    },

    /** 0..1 similarity between what was heard and the target phrase. */
    similarity(heard, target) {
      const a = PQ.U.stripDia(PQ.U.norm(heard)), b = PQ.U.stripDia(PQ.U.norm(PQ.G.tpl(target)));
      if (!a || !b) return 0;
      return 1 - PQ.U.lev(a, b) / Math.max(a.length, b.length);
    },

    sfx(kind) {
      if (!PQ.G.s.settings.sfx) return;
      try {
        actx = actx || new (window.AudioContext || window.webkitAudioContext)();
        const notes = { good: [660, 880], bad: [220, 180], coin: [988, 1319], level: [523, 659, 784, 1047], tap: [440] }[kind] || [440];
        notes.forEach((f, i) => {
          const o = actx.createOscillator(), g = actx.createGain();
          o.type = kind === 'bad' ? 'triangle' : 'sine';
          o.frequency.value = f;
          const t = actx.currentTime + i * 0.09;
          g.gain.setValueAtTime(0.0001, t);
          g.gain.exponentialRampToValueAtTime(0.12, t + 0.02);
          g.gain.exponentialRampToValueAtTime(0.0001, t + 0.18);
          o.connect(g).connect(actx.destination);
          o.start(t); o.stop(t + 0.2);
        });
      } catch (e) { /* audio not allowed — silently skip */ }
    }
  };

  PQ.Audio = A;
})();
