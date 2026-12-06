/* Polish Quest — achievements, daily challenges, weekly objectives, shop. */
(function () {
  'use strict';
  const PQ = window.PQ, U = PQ.U;
  const G = () => PQ.G;

  const BADGES = [
    { id: 'first_steps', name: 'Pierwsze kroki', en: 'Finish your first conversation', icon: 'chat', test: (s) => s.stats.scenes >= 1 },
    { id: 'first_mission', name: 'Witaj w Polsce', en: 'Complete your first mission', icon: 'flag', test: (s) => s.stats.missions >= 1 },
    { id: 'words_25', name: 'Słowniczek', en: 'Discover 25 words', icon: 'book', test: () => PQ.SRS.known().length >= 25 },
    { id: 'words_60', name: 'Kolekcjoner słów', en: 'Discover 60 words', icon: 'book', test: () => PQ.SRS.known().length >= 60 },
    { id: 'words_100', name: 'Sto słów', en: 'Discover 100 words', icon: 'book', test: () => PQ.SRS.known().length >= 100 },
    { id: 'learned_30', name: 'Pamięć słonia', en: 'Learn 30 words (box 2+)', icon: 'brain', test: () => PQ.SRS.learned().length >= 30 },
    { id: 'saver', name: 'Notatnik', en: 'Save 10 words to your notebook', icon: 'star', test: (s) => Object.values(s.words).filter((w) => w.saved).length >= 10 },
    { id: 'perfect', name: 'Bez błędu', en: 'Finish a conversation with no mistakes', icon: 'check', test: (s) => s.stats.perfect >= 1 },
    { id: 'perfect5', name: 'Perfekcjonista', en: '5 flawless conversations', icon: 'check', test: (s) => s.stats.perfect >= 5 },
    { id: 'regular', name: 'Stały klient', en: 'Become a regular at the café', icon: 'cup', test: (s) => (s.rep.bartek || 0) >= 4 },
    { id: 'friendly', name: 'Dobry sąsiad', en: 'Reach 5 reputation with anyone', icon: 'heart', test: (s) => Object.values(s.rep).some((v) => v >= 5) },
    { id: 'streak3', name: 'Trzy dni', en: '3-day streak', icon: 'fire', test: (s) => s.streak.count >= 3 },
    { id: 'streak7', name: 'Tydzień', en: '7-day streak', icon: 'fire', test: (s) => s.streak.count >= 7 },
    { id: 'speaker', name: 'Mówię po polsku', en: 'Complete 10 speaking exercises', icon: 'mic', test: (s) => s.skills.speaking.n >= 10 },
    { id: 'listener', name: 'Dobre ucho', en: 'Answer 30 listening questions', icon: 'ear', test: (s) => s.skills.listening.n >= 30 },
    { id: 'grammar5', name: 'Gramatyk', en: 'Complete 5 grammar lessons', icon: 'cap', test: (s) => Object.values(s.grammar).filter((g) => g.done).length >= 5 },
    { id: 'reviewer', name: 'Powtórka', en: 'Review 50 words', icon: 'repeat', test: (s) => s.stats.reviews >= 50 },
    { id: 'level5', name: 'Poziom 5', en: 'Reach level 5', icon: 'up', test: () => G().level() >= 5 },
    { id: 'chapter1', name: 'Rozdział 1', en: 'Complete Chapter 1', icon: 'trophy', test: () => G().chapterDone() }
  ];

  const DAILY = [
    { id: 'd_answers', text: 'Answer 25 questions', metric: 'correct', target: 25 },
    { id: 'd_scenes', text: 'Finish 2 conversations', metric: 'scenes', target: 2 },
    { id: 'd_reviews', text: 'Review 10 words', metric: 'reviews', target: 10 },
    { id: 'd_listen', text: 'Answer 6 listening questions', metric: 'listening', target: 6 },
    { id: 'd_speak', text: 'Do 3 speaking exercises', metric: 'speaking', target: 3 },
    { id: 'd_grammar', text: 'Solve 6 grammar exercises', metric: 'grammar', target: 6 },
    { id: 'd_perfect', text: 'Finish a conversation with no mistakes', metric: 'perfect', target: 1 },
    { id: 'd_words', text: 'Discover 5 new words', metric: 'words', target: 5 }
  ];
  const WEEKLY = [
    { id: 'w_missions', text: 'Complete 3 missions', metric: 'missions', target: 3 },
    { id: 'w_reviews', text: 'Review 60 words', metric: 'reviews', target: 60 },
    { id: 'w_correct', text: 'Give 150 correct answers', metric: 'correct', target: 150 },
    { id: 'w_listen', text: 'Answer 30 listening questions', metric: 'listening', target: 30 },
    { id: 'w_grammar', text: 'Solve 30 grammar exercises', metric: 'grammar', target: 30 }
  ];

  const SHOP = [
    { id: 'hint', name: 'Hint token', en: 'Reveal the answer in a writing task', price: 15, give: (s) => { s.hints++; } },
    { id: 'hint5', name: '5 hint tokens', en: 'Bundle — save 15 coins', price: 60, give: (s) => { s.hints += 5; } },
    { id: 'freeze', name: 'Streak freeze', en: 'Protects your streak for one missed day', price: 50, give: (s) => { s.freezes++; } }
  ];

  const R = {
    BADGES, SHOP,
    daily() {
      G().rollPeriods();
      const rnd = U.seeded(G().s.daily.key);
      return U.sample(DAILY, 3, rnd).map((c) => Object.assign({}, c, { have: G().s.daily.metrics[c.metric] || 0, claimed: !!G().s.daily.claimed[c.id], xp: 20, coins: 10 }));
    },
    weekly() {
      G().rollPeriods();
      const rnd = U.seeded(G().s.weekly.key);
      return U.sample(WEEKLY, 3, rnd).map((c) => Object.assign({}, c, { have: G().s.weekly.metrics[c.metric] || 0, claimed: !!G().s.weekly.claimed[c.id], xp: 80, coins: 40 }));
    },
    claim(kind, id) {
      const list = kind === 'daily' ? R.daily() : R.weekly();
      const c = list.find((x) => x.id === id);
      if (!c || c.claimed || c.have < c.target) return false;
      G().s[kind].claimed[id] = true;
      G().award(c.xp, c.coins, c.text);
      PQ.Audio.sfx('coin');
      G().save();
      return true;
    },
    claimable() { return R.daily().concat(R.weekly()).filter((c) => !c.claimed && c.have >= c.target).length; },

    /** Check all badges; returns newly unlocked ones. */
    check() {
      const s = G().s, fresh = [];
      BADGES.forEach((b) => {
        if (!s.badges[b.id]) {
          let ok = false; try { ok = b.test(s); } catch (e) { ok = false; }
          if (ok) { s.badges[b.id] = Date.now(); fresh.push(b); }
        }
      });
      fresh.forEach((b) => { s.coins += 15; G().Bus.emit('badge', b); });
      return fresh;
    },

    buy(id) {
      const item = SHOP.find((x) => x.id === id), s = G().s;
      if (!item || s.coins < item.price) return false;
      s.coins -= item.price; item.give(s); G().save();
      PQ.Audio.sfx('coin');
      return true;
    }
  };

  PQ.Rewards = R;
})();
