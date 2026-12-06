/* Polish Quest — game state, events, templates, progression maths. */
(function () {
  'use strict';
  const PQ = window.PQ, U = PQ.U;

  const SKILLS = ['listening', 'reading', 'writing', 'speaking', 'grammar'];

  function fresh() {
    return {
      profile: null,
      settings: { trMode: 'auto', rate: 0.85, autoplay: true, sfx: true, voice: '' },
      xp: 0, coins: 30, hints: 2, freezes: 0,
      missions: {}, words: {}, grammar: {},
      skills: SKILLS.reduce((o, k) => (o[k] = { ok: 0, n: 0, xp: 0 }, o), {}),
      mistakes: {}, recent: [], memory: {}, rep: {}, badges: {},
      daily: { key: '', metrics: {}, claimed: {} },
      weekly: { key: '', metrics: {}, claimed: {} },
      activity: {}, streak: { count: 0, last: '' },
      stats: { answers: 0, correct: 0, scenes: 0, perfect: 0, reviews: 0, missions: 0 }
    };
  }

  /* ---------- tiny event bus ---------- */
  const listeners = {};
  const Bus = {
    on(ev, fn) { (listeners[ev] = listeners[ev] || []).push(fn); },
    emit(ev, data) { (listeners[ev] || []).forEach((fn) => { try { fn(data); } catch (e) { console.error(e); } }); }
  };

  const G = {
    SKILLS, Bus,
    s: fresh(),
    hasSave: false,

    init() {
      const saved = PQ.Storage.load();
      if (saved && saved.profile) {
        // merge onto fresh() so new fields added in later versions exist
        const base = fresh();
        G.s = Object.assign(base, saved);
        G.s.settings = Object.assign(fresh().settings, saved.settings || {});
        G.s.skills = Object.assign(fresh().skills, saved.skills || {});
        G.s.stats = Object.assign(fresh().stats, saved.stats || {});
        G.hasSave = true;
      }
      G.rollPeriods();
    },
    save() { PQ.Storage.save(G.s); },
    reset() { PQ.Storage.clear(); G.s = fresh(); G.hasSave = false; },
    newGame(profile) {
      G.s = fresh();
      G.s.profile = Object.assign({ created: Date.now() }, profile);
      G.hasSave = true;
      G.rollPeriods();
      G.touchStreak();
      G.save();
    },

    /* ---------- profile helpers ---------- */
    get p() { return G.s.profile || { name: 'Gość', gender: 'm', origin: 'az', age: 25, lang: 'en' }; },
    origin() { return PQ.World.countries.find((c) => c.id === G.p.origin) || PQ.World.countries[0]; },

    /** Fill {tokens} and {masc|fem} choices in Polish/English strings. */
    tpl(str) {
      if (str == null) return '';
      const p = G.p, o = G.origin(), f = p.gender === 'f', m = G.s.memory;
      const map = {
        name: p.name, age: String(p.age), ageWord: U.ageWord(p.age), ageWords: U.numPl(p.age),
        origin: o.z, originEn: o.en, country: o.pl,
        Pan: f ? 'Pani' : 'Pan', pan: f ? 'pani' : 'pan', Pana: f ? 'Panią' : 'Pana', PanaG: f ? 'Pani' : 'Pana',
        coffee: m.coffee || 'kawę', coffeeEn: m.coffeeEn || 'a coffee',
        phone: m.phone || '501234567', room: String(m.room || 12)
      };
      return String(str)
        .replace(/\{([^{}|]*)\|([^{}|]*)\}/g, (_, a, b) => (f ? b : a))
        .replace(/\{(\w+)\}/g, (all, k) => (k in map ? map[k] : all));
    },

    /* ---------- progression ---------- */
    level(xp) { xp = xp == null ? G.s.xp : xp; return Math.floor(Math.sqrt(xp / 60)) + 1; },
    levelFloor(l) { return 60 * (l - 1) * (l - 1); },
    levelProgress() {
      const l = G.level(), a = G.levelFloor(l), b = G.levelFloor(l + 1);
      return { level: l, into: G.s.xp - a, need: b - a, pct: Math.round(((G.s.xp - a) / (b - a)) * 100) };
    },

    /** Rolling accuracy of the last 30 answers drives difficulty. */
    accuracy() { const r = G.s.recent; return r.length ? r.reduce((a, b) => a + b, 0) / r.length : 0.7; },
    difficulty() {
      if (G.s.recent.length < 8) return 'normal';
      const a = G.accuracy();
      return a < 0.6 ? 'easy' : a > 0.86 ? 'hard' : 'normal';
    },
    xpMult() { return { easy: 1, normal: 1, hard: 1.25 }[G.difficulty()]; },

    /** Translation visibility: 'show' | 'tap' | 'hide'. 'auto' adapts to performance. */
    trVisibility() {
      const m = G.s.settings.trMode;
      if (m !== 'auto') return m;
      return G.difficulty() === 'hard' ? 'tap' : 'show';
    },

    award(xp, coins, why) {
      const before = G.level();
      xp = Math.round((xp || 0) * G.xpMult());
      G.s.xp += xp; G.s.coins += coins || 0;
      const after = G.level();
      Bus.emit('reward', { xp, coins: coins || 0, why });
      if (after > before) { G.s.coins += 25; Bus.emit('levelup', after); }
      return xp;
    },

    /** Record one answer for adaptive learning + stats. */
    answer(skill, ok, tags, wordIds) {
      const s = G.s;
      s.stats.answers++; if (ok) s.stats.correct++;
      s.recent.push(ok ? 1 : 0); if (s.recent.length > 30) s.recent.shift();
      if (s.skills[skill]) { s.skills[skill].n++; if (ok) { s.skills[skill].ok++; s.skills[skill].xp += 2; } }
      // dialogue answers that test a grammar point also feed the grammar skill
      if (skill !== 'grammar' && tags && tags.length) { s.skills.grammar.n++; if (ok) { s.skills.grammar.ok++; s.skills.grammar.xp += 1; } }
      if (!ok && tags) tags.forEach((t) => { s.mistakes[t] = (s.mistakes[t] || 0) + 1; });
      if (ok && tags) tags.forEach((t) => { if (s.mistakes[t]) s.mistakes[t] = Math.max(0, s.mistakes[t] - 0.25); });
      (wordIds || []).forEach((id) => PQ.SRS.grade(id, ok));
      const dk = U.dayKey();
      s.activity[dk] = (s.activity[dk] || 0) + 1;
      G.metric('answers'); if (ok) G.metric('correct');
      if (skill === 'listening') G.metric('listening');
      if (skill === 'speaking') G.metric('speaking');
      if (skill === 'grammar') G.metric('grammar');
      G.touchStreak();
      Bus.emit('answer', { skill, ok });
    },

    metric(name, n) {
      n = n || 1;
      G.rollPeriods();
      G.s.daily.metrics[name] = (G.s.daily.metrics[name] || 0) + n;
      G.s.weekly.metrics[name] = (G.s.weekly.metrics[name] || 0) + n;
    },

    rollPeriods() {
      const dk = U.dayKey(), wk = U.weekKey();
      if (G.s.daily.key !== dk) G.s.daily = { key: dk, metrics: {}, claimed: {} };
      if (G.s.weekly.key !== wk) G.s.weekly = { key: wk, metrics: {}, claimed: {} };
    },

    touchStreak() {
      const dk = U.dayKey(), st = G.s.streak;
      if (st.last === dk) return;
      if (!st.last) st.count = 1;
      else {
        const gap = U.daysBetween(st.last, dk);
        if (gap === 1) st.count++;
        else if (gap === 2 && G.s.freezes > 0) { G.s.freezes--; st.count++; U.toast('Streak freeze used — streak saved!', 'good'); }
        else st.count = 1;
      }
      st.last = dk;
    },

    addRep(npc, n) { if (!npc || !n) return; G.s.rep[npc] = U.clamp((G.s.rep[npc] || 0) + n, -5, 10); },

    /* ---------- missions ---------- */
    mission(id) { return G.s.missions[id] || (G.s.missions[id] = { done: false, stars: 0, best: 0, scenes: {} }); },
    missionUnlocked(m) {
      const list = PQ.Missions.list;
      const i = list.indexOf(m);
      if (i <= 0) return true;
      return !!(G.s.missions[list[i - 1].id] && G.s.missions[list[i - 1].id].done);
    },
    locationUnlocked(locId) {
      const loc = PQ.World.loc(locId);
      if (!loc || loc.chapter > 1) return false;
      return PQ.Missions.list.some((m) => m.loc === locId && G.missionUnlocked(m));
    },
    chapterDone() { return PQ.Missions.list.every((m) => G.s.missions[m.id] && G.s.missions[m.id].done); },
    grammarUnlocked(g) { return !g.after || !!(G.s.missions[g.after] && (G.s.missions[g.after].done || Object.keys(G.s.missions[g.after].scenes).length)); }
  };

  PQ.G = G;
})();
