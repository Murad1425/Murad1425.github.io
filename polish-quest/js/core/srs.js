/* Polish Quest — spaced repetition (Leitner boxes) + review/exercise generation. */
(function () {
  'use strict';
  const PQ = window.PQ, U = PQ.U;
  const MIN = 60000, DAY = 86400000;
  const INTERVALS = [0, 10 * MIN, DAY, 3 * DAY, 7 * DAY, 16 * DAY, 35 * DAY];

  const S = {
    MAX_BOX: 6,
    st(id) { return PQ.G.s.words[id]; },

    introduce(ids) {
      const now = Date.now(); let fresh = 0;
      (ids || []).forEach((id) => {
        if (!PQ.Vocab.byId[id]) return;
        if (!PQ.G.s.words[id]) {
          PQ.G.s.words[id] = { seen: now, saved: false, box: 1, due: now + INTERVALS[1], ok: 0, bad: 0 };
          fresh++;
        }
      });
      if (fresh) PQ.G.metric('words', fresh);
      return fresh;
    },

    grade(id, ok) {
      const w = PQ.G.s.words[id];
      if (!w) { S.introduce([id]); return S.grade(id, ok); }
      const now = Date.now();
      if (ok) { w.ok++; if (w.box === 1 || w.due <= now + MIN) w.box = Math.min(S.MAX_BOX, w.box + 1); } // box 1 is a learning step; later boxes only move when due
      else { w.bad++; w.box = Math.max(1, w.box - 2); }
      w.due = now + INTERVALS[w.box];
      w.last = now;
    },

    toggleSave(id) {
      S.introduce([id]);
      const w = PQ.G.s.words[id]; w.saved = !w.saved; return w.saved;
    },

    known() { return Object.keys(PQ.G.s.words); },
    learned() { return S.known().filter((id) => PQ.G.s.words[id].box >= 2); },
    mastered() { return S.known().filter((id) => PQ.G.s.words[id].box >= 5); },
    due() { const now = Date.now(); return S.known().filter((id) => PQ.G.s.words[id].due <= now).sort((a, b) => PQ.G.s.words[a].due - PQ.G.s.words[b].due); },
    struggling() { return S.known().filter((id) => { const w = PQ.G.s.words[id]; return w.bad >= 2 && w.bad >= w.ok; }); },

    /** Choose up to n words, most urgent first: due → struggling → lowest box. */
    pickForReview(n) {
      const set = new Set(S.due());
      S.struggling().forEach((id) => set.add(id));
      S.known().sort((a, b) => PQ.G.s.words[a].box - PQ.G.s.words[b].box).forEach((id) => set.add(id));
      return Array.from(set).slice(0, n);
    },

    /** Build exercise items for a list of word ids. Mix depends on adaptive difficulty. */
    buildItems(ids) {
      const diff = PQ.G.difficulty();
      const pool = PQ.Vocab.list;
      return ids.map((id, i) => {
        const w = PQ.Vocab.byId[id];
        const st = PQ.G.s.words[id] || { box: 1 };
        const distract = U.sample(pool.filter((x) => x.id !== id && x.cat === w.cat), 3);
        while (distract.length < 3) { const r = U.pick(pool); if (r.id !== id && !distract.includes(r)) distract.push(r); }
        const meaningOpts = U.shuffle([w].concat(distract)).map((x) => ({ t: PQ.Vocab.tr(x), ok: x.id === id }));
        const roll = (i + st.box) % 3;
        if ((diff !== 'easy' && st.box >= 3 && roll === 0) || (diff === 'hard' && roll !== 2)) {
          return { kind: 'type', prompt: 'Write in Polish: “' + PQ.Vocab.tr(w) + '”', answers: [w.pl].concat(w.alt || []), hint: w.pl.slice(0, 2) + '…', skill: 'writing', words: [id], tags: [] };
        }
        if (roll === 1 && PQ.Audio.canSpeak) {
          return { kind: 'listen', audio: w.pl, prompt: 'Listen. What does it mean?', options: meaningOpts, skill: 'listening', words: [id], reveal: w.pl };
        }
        return { kind: 'choice', prompt: w.pl, promptAudio: w.pl, sub: 'What does it mean?', options: meaningOpts, skill: 'reading', words: [id] };
      });
    }
  };

  PQ.SRS = S;
})();
