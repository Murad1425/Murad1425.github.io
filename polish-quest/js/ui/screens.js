/* Polish Quest — screens: menu, setup, map, missions, briefing, notebook, grammar, practice, progress, rewards, profile. */
(function () {
  'use strict';
  const PQ = window.PQ, U = PQ.U;
  const G = () => PQ.G, A = () => PQ.Art, UI = () => PQ.UI;
  const S = {};

  /* =============================== MENU =============================== */
  S.menu = function (root) {
    const has = !!G().s.profile;
    root.innerHTML = '<section class="title-screen">' + A().skyline() +
      '<div class="title-copy"><span class="eyebrow light">Wrocław · A1 → B2</span><h1>Polish Quest</h1><p class="lead">Twoje życie w Polsce. Land in Wrocław, meet people, order coffee, find your way — and learn Polish by living it.</p>' +
      '<div class="ex-actions wrap">' + (has ? '<button class="btn primary big" data-primary data-cont>' + A().icon('play') + ' Continue as ' + U.esc(G().s.profile.name) + '</button>' : '') +
      '<button class="btn ' + (has ? 'ghost light' : 'primary big') + '" ' + (has ? '' : 'data-primary') + ' data-new>' + (has ? 'New game' : A().icon('play') + ' Start your new life') + '</button>' + PQ.Install.button('ghost light') + '</div>' +
      '<p class="small light-muted">' + PQ.Missions.count.missions + ' missions · ' + PQ.Missions.count.scenes + ' conversations · ' + PQ.Vocab.list.length + ' words · ' + PQ.Grammar.lessons.length + ' grammar lessons in Chapter 1</p></div></section>';
    const c = root.querySelector('[data-cont]'); if (c) c.onclick = () => UI().go('map');
    root.querySelector('[data-new]').onclick = () => has ? UI().confirm('Start a new game? Your current progress will be replaced.', 'Start over', () => { G().reset(); UI().go('setup'); }) : UI().go('setup');
  };

  /* =============================== SETUP =============================== */
  S.setup = function (root) {
    let look = 0;
    root.innerHTML = '<section class="setup band"><div class="setup-card card"><span class="eyebrow">Nowy początek · A new start</span><h1>Who is arriving in Wrocław?</h1>' +
      '<p class="muted">Polish grammar changes with gender and NPCs will use your details in conversation, so the game asks a few things up front.</p>' +
      '<form class="form" autocomplete="off">' +
      '<label>Your first name<input class="inp" name="name" maxlength="20" required placeholder="e.g. Murad"></label>' +
      '<fieldset><legend>Grammatical gender for your sentences</legend><div class="seg"><label><input type="radio" name="gender" value="m" checked><span>Masculine — <i>Jestem studentem</i></span></label><label><input type="radio" name="gender" value="f"><span>Feminine — <i>Jestem studentką</i></span></label></div></fieldset>' +
      '<div class="two"><label>Age<input class="inp" name="age" type="number" min="16" max="99" value="25" required></label>' +
      '<label>Where are you from?<select class="inp" name="origin">' + PQ.World.countries.map((c) => '<option value="' + c.id + '">' + U.esc(c.en) + ' — ' + U.esc(c.pl) + '</option>').join('') + '</select></label></div>' +
      '<fieldset><legend>Translation language</legend><div class="seg"><label><input type="radio" name="lang" value="en" checked><span>English</span></label><label><input type="radio" name="lang" value="az"><span>Azərbaycanca</span></label><label><input type="radio" name="lang" value="tr"><span>Türkçe</span></label></div><small class="muted">Explanations stay in English; word translations use this language. Change it any time.</small></fieldset>' +
      '<fieldset><legend>Your look</legend><div class="looks">' + A().youLooks.map((_, i) => '<button type="button" class="look' + (i === 0 ? ' on' : '') + '" data-look="' + i + '" aria-label="Look ' + (i + 1) + '"></button>').join('') + '</div></fieldset>' +
      '<div class="ex-actions"><button type="button" class="btn ghost" data-back>Back</button><button class="btn primary" type="submit" data-primary>Land in Wrocław ' + A().icon('arrow') + '</button></div></form></div></section>';
    const drawLooks = () => root.querySelectorAll('.look').forEach((b) => {
      const i = +b.dataset.look; const saved = G().s.profile; G().s.profile = { avatar: i };
      b.innerHTML = A().avatar('you', 56); G().s.profile = saved; b.classList.toggle('on', i === look);
    });
    drawLooks();
    root.querySelectorAll('.look').forEach((b) => { b.onclick = () => { look = +b.dataset.look; drawLooks(); }; });
    root.querySelector('[data-back]').onclick = () => UI().go('menu');
    root.querySelector('form').onsubmit = (e) => {
      e.preventDefault();
      const f = new FormData(e.target);
      const name = String(f.get('name') || '').trim().replace(/[<>]/g, '').slice(0, 20);
      if (!name) { root.querySelector('[name=name]').focus(); return; }
      G().newGame({ name, gender: f.get('gender'), age: U.clamp(parseInt(f.get('age'), 10) || 25, 16, 99), origin: f.get('origin'), lang: f.get('lang'), avatar: look });
      UI().go('map');
      UI().modal('<span class="eyebrow">Rozdział 1 · Chapter 1</span><h2>Witaj w Polsce!</h2><p>The plane touches down at Wrocław Airport. You have a hostel booked near the Old Town, a Polish course to sign up for — and almost no Polish.</p>' +
        '<ul class="tips"><li><b>Tap any underlined Polish word</b> to see its meaning, gender and pronunciation, and to save it.</li><li>' + A().icon('sound') + ' plays audio. Keys <kbd>1</kbd>–<kbd>4</kbd> pick answers, <kbd>Enter</kbd> continues.</li><li>Mistakes are fine — every one comes with an explanation, and the game adapts to you.</li></ul>' +
        '<div class="ex-actions"><button class="btn primary" data-primary data-close>Start mission 1 ' + A().icon('arrow') + '</button></div>', { onClose: () => UI().go('mission', { id: 'm1' }) });
    };
  };

  /* =============================== MAP =============================== */
  S.map = function (root) {
    const nextM = PQ.Missions.list.find((m) => G().missionUnlocked(m) && !G().mission(m.id).done);
    const due = PQ.SRS.due().length;
    const daily = PQ.Rewards.daily();
    const doneCount = PQ.Missions.list.filter((m) => G().mission(m.id).done).length;
    root.innerHTML = '<section class="map-screen">' +
      '<div class="map-wrap card"><div class="map-head"><div><span class="eyebrow">Wrocław · Rozdział 1</span><h1>Twoje miasto</h1></div><span class="muted small">' + doneCount + ' / ' + PQ.Missions.list.length + ' missions</span></div>' + A().map() +
      '<p class="muted small map-legend"><span class="lg open"></span> open <span class="lg active"></span> new mission <span class="lg locked"></span> later chapter</p></div>' +
      '<aside class="side">' +
      (nextM ? '<div class="card next-card"><span class="eyebrow">' + (G().mission(nextM.id).scenes && Object.keys(G().mission(nextM.id).scenes).length ? 'Continue' : 'Next mission') + '</span><h3>' + U.esc(nextM.title) + ' <small>' + U.esc(nextM.en) + '</small></h3><p class="muted">' + U.esc(PQ.World.loc(nextM.loc).name) + '</p><button class="btn primary" data-primary data-m="' + nextM.id + '">' + A().icon('play') + ' Play</button></div>'
        : '<div class="card next-card"><span class="eyebrow">Chapter 1 complete</span><h3>Gratulacje!</h3><p class="muted">Replay missions for 3 stars, keep reviewing, and check the roadmap for Chapter 2.</p></div>') +
      '<div class="card"><span class="eyebrow">' + A().icon('repeat') + ' Review</span><h3>' + due + ' word' + (due === 1 ? '' : 's') + ' due</h3><p class="muted small">Spaced repetition brings words back right before you forget them.</p><button class="btn" data-go="review"' + (PQ.SRS.known().length ? '' : ' disabled') + '>Start review</button></div>' +
      '<div class="card"><span class="eyebrow">' + A().icon('target') + ' Today</span>' + daily.map((c) => '<div class="ch-row"><span>' + U.esc(c.text) + '</span>' + UI().meter(Math.round((Math.min(c.have, c.target) / c.target) * 100), c.text) + '<small>' + Math.min(c.have, c.target) + '/' + c.target + (c.claimed ? ' ✓' : '') + '</small></div>').join('') + '<button class="link" data-nav="rewards">All challenges ' + A().icon('arrow') + '</button></div>' +
      '</aside></section>';
    root.querySelectorAll('[data-m]').forEach((b) => { b.onclick = () => UI().go('mission', { id: b.dataset.m }); });
    root.querySelector('[data-go="review"]').onclick = () => S.startReview();
  };

  S.locationPanel = function (id) {
    const l = PQ.World.loc(id);
    if (!l) return;
    if (l.chapter > 1) {
      UI().modal('<span class="eyebrow">Rozdział ' + l.chapter + ' · ' + U.esc(PQ.World.chapterNames[l.chapter]) + '</span><h2>' + U.esc(l.name) + '</h2><p class="muted">' + U.esc(l.en) + '</p><p>This place opens in Chapter ' + l.chapter + '. See the roadmap in the docs for what\'s planned here.</p>');
      return;
    }
    const ms = PQ.Missions.list.filter((m) => m.loc === id);
    const box = UI().modal('<div class="loc-art">' + A().scene(l.scene) + '</div><span class="eyebrow">' + U.esc(l.en) + '</span><h2>' + U.esc(l.name) + '</h2>' +
      '<div class="mlist">' + ms.map((m) => {
        const st = G().mission(m.id), open = G().missionUnlocked(m);
        return '<div class="mrow' + (open ? '' : ' locked') + '"><div><b>' + U.esc(m.title) + '</b> <span class="muted">' + U.esc(m.en) + '</span><div class="stars sm">' + [1, 2, 3].map((i) => '<span class="' + (i <= st.stars ? 'on' : '') + '">' + A().icon('star') + '</span>').join('') + '</div></div>' +
          (open ? '<button class="btn ' + (st.done ? '' : 'primary') + '" data-m="' + m.id + '">' + (st.done ? 'Replay' : 'Play') + '</button>' : '<span class="muted small">' + A().icon('lock') + ' Finish the previous mission</span>') + '</div>';
      }).join('') + '</div>');
    box.querySelectorAll('[data-m]').forEach((b) => { b.onclick = () => { UI().closeModal(); UI().go('mission', { id: b.dataset.m }); }; });
  };

  /* =============================== MISSIONS =============================== */
  S.missions = function (root) {
    const list = PQ.Missions.list;
    const done = list.filter((m) => G().mission(m.id).done).length;
    root.innerHTML = '<section class="band"><div class="page-head"><div><span class="eyebrow">Rozdział 1 · Chapter 1</span><h1>Witaj w Polsce</h1><p class="lead">Greetings, introductions, basic questions, numbers and the alphabet.</p></div>' +
      '<div class="ring" style="--p:' + Math.round((done / list.length) * 100) + '"><b>' + done + '/' + list.length + '</b><span>missions</span></div></div>' +
      '<div class="mgrid">' + list.map((m, i) => {
        const st = G().mission(m.id), open = G().missionUnlocked(m);
        return '<article class="mcard' + (open ? '' : ' locked') + (st.done ? ' done' : '') + (m.final ? ' final' : '') + '">' +
          '<div class="mcard-art">' + A().scene(PQ.World.loc(m.loc).scene) + '<span class="mnum">' + (m.final ? 'FINAL' : String(i + 1).padStart(2, '0')) + '</span></div>' +
          '<div class="mcard-body"><h3>' + U.esc(m.title) + '</h3><p class="muted">' + U.esc(m.en) + ' · ' + U.esc(PQ.World.loc(m.loc).name) + '</p>' +
          '<ul class="goals">' + m.goals.map((g) => '<li>' + U.esc(g) + '</li>').join('') + '</ul>' +
          '<div class="mcard-foot"><div class="stars sm">' + [1, 2, 3].map((k) => '<span class="' + (k <= st.stars ? 'on' : '') + '">' + A().icon('star') + '</span>').join('') + '</div>' +
          (open ? '<button class="btn ' + (st.done ? '' : 'primary') + '" data-m="' + m.id + '">' + (st.done ? 'Replay' : Object.keys(st.scenes).length ? 'Continue' : 'Start') + '</button>' : '<span class="muted small">' + A().icon('lock') + ' Locked</span>') + '</div></div></article>';
      }).join('') + '</div>' +
      '<h2 class="sec">Coming chapters</h2><div class="chgrid">' + [2, 3, 4, 5, 6, 7].map((c) => '<div class="chcard"><span class="eyebrow">' + A().icon('lock') + ' Rozdział ' + c + ' · ' + ['', '', 'A1+', 'A2', 'A2', 'A2+/B1', 'B1', 'B2'][c] + '</span><b>' + U.esc(PQ.World.chapterNames[c]) + '</b></div>').join('') + '</div></section>';
    root.querySelectorAll('[data-m]').forEach((b) => { b.onclick = () => UI().go('mission', { id: b.dataset.m }); });
  };

  /* =============================== BRIEFING =============================== */
  S.mission = function (root, p) {
    const m = PQ.Missions.byId[p.id];
    if (!m || !G().missionUnlocked(m)) return UI().go('missions');
    const st = G().mission(m.id), l = PQ.World.loc(m.loc), lesson = PQ.Grammar.byId[m.grammar];
    root.innerHTML = '<section class="brief">' +
      '<div class="brief-art">' + A().scene(l.scene) + '<div class="brief-title"><span class="eyebrow light">' + (m.final ? 'Final challenge' : 'Mission ' + m.id.slice(1)) + ' · ' + U.esc(l.name) + '</span><h1>' + U.esc(m.title) + '</h1><p>' + U.esc(m.en) + '</p></div></div>' +
      '<div class="band brief-body"><div class="brief-main"><p class="lead">' + U.esc(m.brief) + '</p>' +
      (m.hard ? '<div class="callout">' + A().icon('target') + ' Final challenge: translations are hidden (tap to reveal) and most answers are typed.</div>' : '') +
      '<h3>You will learn to</h3><ul class="goals big">' + m.goals.map((g) => '<li>' + A().icon('check') + U.esc(g) + '</li>').join('') + '</ul>' +
      '<h3>Conversations</h3><ol class="scenes">' + m.scenes.map((s) => '<li class="' + (st.scenes[s.id] ? 'done' : '') + '">' + A().avatar(s.npc, 40) + '<div><b>' + U.esc(s.title) + '</b><span class="muted">' + U.esc(s.en) + ' · ' + U.esc(PQ.World.npc(s.npc).name) + '</span></div>' + (st.scenes[s.id] ? A().icon('check', 'ok') : '') + '</li>').join('') + '</ol></div>' +
      '<aside class="brief-side card"><div class="stars">' + [1, 2, 3].map((k) => '<span class="' + (k <= st.stars ? 'on' : '') + '">' + A().icon('star') + '</span>').join('') + '</div>' +
      (st.best ? '<p class="muted small">Best accuracy: ' + st.best + '%</p>' : '') +
      '<p><b>Rewards</b><br>' + A().icon('up') + ' ' + m.reward.xp + '+ XP · ' + A().icon('coin') + ' ' + m.reward.coins + ' coins · ' + m.words.length + ' words</p>' +
      '<button class="btn primary big" data-primary data-start>' + A().icon('play') + ' ' + (st.done ? 'Replay mission' : Object.keys(st.scenes).length ? 'Continue' : 'Start mission') + '</button>' +
      (lesson ? '<button class="btn" data-lesson>' + A().icon('cap') + ' ' + U.esc(lesson.en) + '</button>' : '') +
      '<button class="btn ghost" data-nav="missions">' + A().icon('back') + ' All missions</button></aside></div></section>';
    root.querySelector('[data-start]').onclick = () => PQ.Dialogue.start(m.id, st.done ? 0 : undefined);
    const lb = root.querySelector('[data-lesson]'); if (lb) lb.onclick = () => UI().go('grammar', { id: lesson.id });
  };

  /* =============================== NOTEBOOK =============================== */
  S.notebook = function (root, p) {
    const known = PQ.SRS.known();
    let filter = p.filter || 'all', cat = p.cat || '', q = '';
    root.innerHTML = '<section class="band"><div class="page-head"><div><span class="eyebrow">Słowniczek · Vocabulary notebook</span><h1>Your words</h1><p class="lead">' + known.length + ' of ' + PQ.Vocab.list.length + ' Chapter 1 words discovered · ' + PQ.SRS.learned().length + ' learned · ' + PQ.SRS.mastered().length + ' mastered</p></div>' +
      '<button class="btn primary" data-review' + (known.length ? '' : ' disabled') + '>' + A().icon('repeat') + ' Review (' + PQ.SRS.due().length + ' due)</button></div>' +
      '<div class="toolbar"><input class="inp search" type="search" placeholder="Search Polish or translation…" aria-label="Search words">' +
      '<div class="seg small">' + [['all', 'All'], ['saved', 'Saved'], ['due', 'Due'], ['hard', 'Struggling']].map(([k, l]) => '<button class="segb' + (k === filter ? ' on' : '') + '" data-f="' + k + '">' + l + '</button>').join('') + '</div></div>' +
      '<div class="chips cats"><button class="chip' + (!cat ? ' on' : '') + '" data-c="">All topics</button>' + Object.keys(PQ.Vocab.CATS).map((c) => '<button class="chip' + (c === cat ? ' on' : '') + '" data-c="' + c + '">' + PQ.Vocab.CATS[c] + '</button>').join('') + '</div>' +
      '<div class="wlist"></div></section>';
    const draw = () => {
      const due = new Set(PQ.SRS.due()), hard = new Set(PQ.SRS.struggling());
      const rows = known.map((id) => PQ.Vocab.byId[id]).filter(Boolean).filter((w) => {
        const st = G().s.words[w.id];
        if (filter === 'saved' && !st.saved) return false;
        if (filter === 'due' && !due.has(w.id)) return false;
        if (filter === 'hard' && !hard.has(w.id)) return false;
        if (cat && w.cat !== cat) return false;
        if (q && !(U.stripDia(w.pl.toLowerCase()).includes(U.stripDia(q)) || PQ.Vocab.tr(w).toLowerCase().includes(q) || w.en.toLowerCase().includes(q))) return false;
        return true;
      });
      root.querySelector('.wlist').innerHTML = rows.length ? rows.map((w) => {
        const st = G().s.words[w.id];
        return '<div class="wrow"><button class="wrow-main" data-word="' + w.id + '"><b lang="pl">' + U.esc(w.pl) + '</b><span>' + U.esc(PQ.Vocab.tr(w)) + '</span></button>' +
          (['m', 'f', 'n'].includes(w.type) ? '<span class="gender g-' + w.type + '">' + w.type + '</span>' : '<span class="gender">' + U.esc((PQ.Vocab.TYPES[w.type] || '').split(' ')[0]) + '</span>') +
          UI().boxDots(st.box) + '<button class="say" data-say="' + U.esc(w.pl) + '" aria-label="Play">' + A().icon('sound') + '</button>' +
          '<button class="icon-btn star' + (st.saved ? ' on' : '') + '" data-star="' + w.id + '" aria-label="Save">' + A().icon('star') + '</button></div>';
      }).join('') : '<div class="empty card">' + A().icon('book') + '<p>' + (known.length ? 'No words match.' : 'Your notebook fills up as you play missions. Start Mission 1 at the airport!') + '</p></div>';
      root.querySelectorAll('[data-star]').forEach((b) => { b.onclick = () => { const on = PQ.SRS.toggleSave(b.dataset.star); b.classList.toggle('on', on); G().save(); PQ.Rewards.check(); }; });
    };
    draw();
    root.querySelector('.search').oninput = (e) => { q = e.target.value.trim().toLowerCase(); draw(); };
    root.querySelectorAll('[data-f]').forEach((b) => { b.onclick = () => { filter = b.dataset.f; root.querySelectorAll('[data-f]').forEach((x) => x.classList.toggle('on', x === b)); draw(); }; });
    root.querySelectorAll('[data-c]').forEach((b) => { b.onclick = () => { cat = b.dataset.c; root.querySelectorAll('[data-c]').forEach((x) => x.classList.toggle('on', x === b)); draw(); }; });
    root.querySelector('[data-review]').onclick = () => S.startReview();
  };

  S.startReview = function (ids, title) {
    ids = ids || PQ.SRS.pickForReview(10);
    if (!ids.length) { U.toast('No words yet — play a mission first.'); return; }
    UI().setScreen('session');
    UI().session(UI().main(), {
      title: title || 'Word review', eyebrow: 'Spaced repetition', items: PQ.SRS.buildItems(ids), back: 'notebook',
      onItem() { G().s.stats.reviews++; G().metric('reviews'); },
      again: () => S.startReview(null, title)
    });
  };

  /* =============================== GRAMMAR =============================== */
  S.grammar = function (root, p) {
    if (p.id) return S.lesson(root, p.id);
    root.innerHTML = '<section class="band"><div class="page-head"><div><span class="eyebrow">Gramatyka · A1</span><h1>Grammar, in context</h1><p class="lead">Short lessons unlocked by your missions. Each has a cheat-sheet table and practice with explanations.</p></div></div>' +
      '<div class="glist">' + PQ.Grammar.lessons.map((g) => {
        const open = G().grammarUnlocked(g), st = G().s.grammar[g.id] || {}, mist = Math.round(G().s.mistakes[g.tag] || 0);
        return '<button class="gcard card' + (open ? '' : ' locked') + '" ' + (open ? 'data-g="' + g.id + '"' : 'disabled') + '>' +
          '<span class="eyebrow">' + (open ? (st.done ? A().icon('check', 'ok') + ' Done · best ' + st.best + '%' : 'New') : A().icon('lock') + ' After mission ' + g.after.slice(1)) + '</span>' +
          '<b>' + U.esc(g.title) + '</b><span class="muted">' + U.esc(g.en) + '</span>' + (mist >= 2 ? '<span class="warn">' + mist + ' recent mistakes — worth a review</span>' : '') + '</button>';
      }).join('') + '</div></section>';
    root.querySelectorAll('[data-g]').forEach((b) => { b.onclick = () => UI().go('grammar', { id: b.dataset.g }); });
  };

  S.lesson = function (root, id) {
    const g = PQ.Grammar.byId[id];
    if (!g || !G().grammarUnlocked(g)) { root.innerHTML = '<section class="band"><p>This lesson unlocks after its mission.</p><button class="btn" data-nav="grammar">Back</button></section>'; return; }
    const tb = g.table;
    root.innerHTML = '<section class="band lesson"><p><button class="btn ghost" data-nav="grammar">' + A().icon('back') + ' All lessons</button></p>' +
      '<span class="eyebrow">A1 · ' + U.esc(g.en) + '</span><h1>' + U.esc(g.title) + '</h1><p class="lead">' + g.intro + '</p>' +
      '<div class="lesson-grid"><ul class="points">' + g.points.map((x) => '<li>' + x + '</li>').join('') + '</ul>' +
      (tb ? '<div class="scroll"><table class="gtable stack"><thead><tr>' + tb.head.map((h) => '<th>' + U.esc(h) + '</th>').join('') + '</tr></thead><tbody>' +
        tb.rows.map((r) => '<tr>' + r.map((c, i) => '<td data-l="' + U.esc(tb.head[i]) + '">' + (i === tb.say ? '<span lang="pl">' + U.esc(c) + '</span> <button class="say" data-say="' + U.esc(c) + '" aria-label="Play">' + A().icon('sound') + '</button>' : U.esc(c)) + '</td>').join('') + '</tr>').join('') +
        '</tbody></table></div>' : '') + '</div>' +
      '<div class="ex-actions"><button class="btn primary big" data-primary data-practice>' + A().icon('play') + ' Practise (' + g.ex.length + ' exercises)</button></div></section>';
    root.querySelector('[data-practice]').onclick = () => {
      UI().setScreen('session');
      UI().session(UI().main(), {
        title: g.title, eyebrow: 'Grammar practice', items: U.shuffle(g.ex).map((x) => Object.assign({ tags: [g.tag] }, x)), back: 'grammar',
        onQuit: () => UI().go('grammar', { id: g.id }),
        onEnd(ok, n) {
          const st = G().s.grammar[g.id] || (G().s.grammar[g.id] = { done: false, best: 0 });
          const pct = Math.round((ok / n) * 100);
          if (!st.done) G().award(30, 10, 'Grammar lesson');
          st.done = true; st.best = Math.max(st.best, pct);
        },
        again: () => S.lesson(UI().main(), g.id)
      });
    };
  };

  /* =============================== PRACTICE (listening & speaking) =============================== */
  const PHRASES = ['Dzień dobry', 'Dziękuję bardzo', 'Przepraszam', 'Nie rozumiem', 'Proszę powtórzyć', 'Poproszę kawę', 'Nazywam się {name}', 'Jestem {origin}', 'Mieszkam we Wrocławiu', 'Do zobaczenia', 'Cześć, jak się masz?', 'Miło mi', 'Mówię trochę po polsku', 'Gdzie jest przystanek?', 'Smacznego'];
  const LETTERS = [['a', 'A'], ['be', 'B'], ['ce', 'C'], ['de', 'D'], ['ef', 'F'], ['gie', 'G'], ['ha', 'H'], ['jot', 'J'], ['ka', 'K'], ['el', 'L'], ['eł', 'Ł'], ['em', 'M'], ['en', 'N'], ['pe', 'P'], ['er', 'R'], ['es', 'S'], ['te', 'T'], ['wu', 'W'], ['igrek', 'Y'], ['zet', 'Z'], ['żet', 'Ż'], ['ziet', 'Ź']];

  function numberItems(n) {
    const diff = G().difficulty(), max = diff === 'easy' ? 20 : diff === 'hard' ? 999 : 100;
    return Array.from({ length: n }, () => {
      const x = Math.floor(Math.random() * (max + 1));
      return { kind: 'dictation', audio: U.numPl(x), prompt: 'Type the number you hear (digits).', answers: [String(x)], skill: 'listening', explain: x + ' = ' + U.numPl(x), tags: ['liczby'] };
    });
  }
  function listenItems(n) {
    const pool = PQ.SRS.known().length >= 6 ? PQ.SRS.known() : PQ.Vocab.list.filter((w) => w.cat === 'greet' || w.cat === 'polite').map((w) => w.id);
    return U.sample(pool, n).map((id) => {
      const w = PQ.Vocab.byId[id];
      const others = U.sample(PQ.Vocab.list.filter((x) => x.id !== id), 3);
      return { kind: 'listen', audio: w.pl, prompt: 'What does it mean?', options: U.shuffle([w].concat(others)).map((x) => ({ t: PQ.Vocab.tr(x), ok: x.id === id })), skill: 'listening', words: [id] };
    });
  }
  function letterItems(n) {
    return U.sample(LETTERS, n).map(([name, L]) => {
      const others = U.sample(LETTERS.filter((x) => x[1] !== L), 3).map((x) => x[1]);
      return { kind: 'listen', audio: name, prompt: 'Which letter is this?', options: U.shuffle([L].concat(others)).map((x) => ({ t: x, ok: x === L })), skill: 'listening', tags: ['alfabet'], explain: '„' + name + '” = ' + L };
    });
  }
  function speakItems(n) { return U.sample(PHRASES, n).map((t) => ({ kind: 'speak', target: t, skill: 'speaking' })); }
  function weakItems() {
    const words = PQ.SRS.struggling().concat(PQ.SRS.due()).slice(0, 6);
    const items = PQ.SRS.buildItems(Array.from(new Set(words)));
    const tags = Object.entries(G().s.mistakes).filter(([, v]) => v >= 1).sort((a, b) => b[1] - a[1]).map(([k]) => k);
    tags.slice(0, 2).forEach((t) => { const g = PQ.Grammar.byTag[t]; if (g && G().grammarUnlocked(g)) U.sample(g.ex, 3).forEach((x) => items.push(Object.assign({ tags: [g.tag] }, x))); });
    return U.shuffle(items).slice(0, 10);
  }

  S.practice = function (root) {
    const mic = PQ.Audio.canListen, tts = PQ.Audio.canSpeak, voice = PQ.Audio.hasPolishVoice();
    const cards = [
      { id: 'review', icon: 'repeat', t: 'Word review', d: PQ.SRS.due().length + ' due now · spaced repetition', ok: PQ.SRS.known().length > 0 },
      { id: 'weak', icon: 'target', t: 'Weak spots', d: 'Personalised: struggling words + your most frequent grammar mistakes', ok: PQ.SRS.known().length > 0 },
      { id: 'listen', icon: 'ear', t: 'Listening drill', d: 'Hear a word, pick its meaning', ok: true },
      { id: 'numbers', icon: 'coin', t: 'Number dictation', d: 'Prices, rooms, phone numbers — range adapts to your level', ok: true },
      { id: 'letters', icon: 'book', t: 'Letter names', d: 'Understand spelling: a, be, ce… eł, wu, żet', ok: true },
      { id: 'speak', icon: 'mic', t: 'Repeat after me', d: mic ? 'Speech recognition checks your pronunciation' : 'Listen, repeat aloud, self-check', ok: true }
    ];
    root.innerHTML = '<section class="band"><div class="page-head"><div><span class="eyebrow">Słuchanie i mówienie</span><h1>Listen & speak</h1><p class="lead">Short, focused drills. Each takes about two minutes.</p></div></div>' +
      '<div class="audio-status card">' + A().icon('sound') + '<div><b>Audio check</b><p class="muted small">' +
      (tts ? (voice ? 'Polish voice found: ' + U.esc(PQ.Audio.voice().name) + '.' : 'Text-to-speech works, but no Polish voice is installed — pronunciation may sound foreign. Add a Polish voice in your OS settings.') : 'Text-to-speech is not available — listening tasks will show text instead.') +
      ' ' + (mic ? 'Speech recognition available.' : 'Speech recognition not available here — speaking uses self-check.') + '</p></div><button class="btn" data-say="Dzień dobry! Witamy we Wrocławiu.">Test</button></div>' +
      '<div class="pgrid">' + cards.map((c) => '<button class="pcard card" data-p="' + c.id + '"' + (c.ok ? '' : ' disabled') + '>' + A().icon(c.icon) + '<b>' + c.t + '</b><span class="muted">' + c.d + '</span></button>').join('') + '</div></section>';
    root.querySelectorAll('[data-p]').forEach((b) => {
      b.onclick = () => {
        const id = b.dataset.p;
        if (id === 'review') return S.startReview();
        const make = { weak: weakItems, listen: () => listenItems(8), numbers: () => numberItems(8), letters: () => letterItems(8), speak: () => speakItems(5) }[id];
        const title = { weak: 'Weak spots', listen: 'Listening drill', numbers: 'Number dictation', letters: 'Letter names', speak: 'Repeat after me' }[id];
        const items = make();
        if (!items.length) { U.toast('Nothing to practise yet — play a mission first.'); return; }
        UI().setScreen('session');
        UI().session(UI().main(), { title, eyebrow: 'Listen & speak', items, back: 'practice', again: () => b.onclick() });
      };
    });
  };

  /* =============================== PROGRESS =============================== */
  S.progress = function (root) {
    const s = G().s, lp = G().levelProgress();
    const skills = G().SKILLS.map((k) => { const x = s.skills[k]; return { k, pct: x.n ? Math.round((x.ok / x.n) * 100) : 0, n: x.n, xp: x.xp }; });
    const missionsDone = PQ.Missions.list.filter((m) => G().mission(m.id).done).length;
    const grammarDone = Object.values(s.grammar).filter((g) => g.done).length;
    const a1 = Math.round(((missionsDone / PQ.Missions.list.length) * 0.5 + (Math.min(PQ.SRS.learned().length, 150) / 150) * 0.3 + (grammarDone / PQ.Grammar.lessons.length) * 0.2) * 100);
    const days = Array.from({ length: 14 }, (_, i) => { const d = new Date(); d.setDate(d.getDate() - (13 - i)); const k = U.dayKey(d); return { k, n: s.activity[k] || 0, label: ['nd', 'pn', 'wt', 'śr', 'cz', 'pt', 'sb'][d.getDay()] }; });
    const maxDay = Math.max(10, ...days.map((d) => d.n));
    const mistakes = Object.entries(s.mistakes).filter(([, v]) => v >= 1).sort((a, b) => b[1] - a[1]).slice(0, 6);
    const boxes = [1, 2, 3, 4, 5, 6].map((b) => PQ.SRS.known().filter((id) => s.words[id].box === b).length);
    const diff = G().difficulty();
    const names = { listening: 'Listening', reading: 'Reading', writing: 'Writing', speaking: 'Speaking', grammar: 'Grammar' };
    const tagName = (t) => (PQ.Grammar.byTag[t] ? PQ.Grammar.byTag[t].en : { register: 'Formal / informal choice', 'nazywać się': 'nazywać się', 'się': 'Reflexive „się”', 'wiek': 'Saying your age', 'dopełniacz': '„z” + genitive', 'narzędnik': 'Instrumental after „jestem”', 'we': '„w” → „we”', 'liczebnik': 'Numbers with nouns', 'negacja': 'Negation „nie ma”' }[t] || t);
    root.innerHTML = '<section class="band"><div class="page-head"><div><span class="eyebrow">Postępy · Progress</span><h1>Level ' + lp.level + ' · A1 ' + a1 + '%</h1><p class="lead">' + s.stats.correct + ' correct answers out of ' + s.stats.answers + ' · ' + s.streak.count + '-day streak · difficulty adapts: <b>' + diff + '</b></p></div>' +
      '<div class="ring" style="--p:' + a1 + '"><b>' + a1 + '%</b><span>of A1</span></div></div>' +
      '<div class="kpis">' +
      [['Words discovered', PQ.SRS.known().length], ['Learned', PQ.SRS.learned().length], ['Mastered', PQ.SRS.mastered().length], ['Missions', missionsDone + '/' + PQ.Missions.list.length], ['Grammar lessons', grammarDone + '/' + PQ.Grammar.lessons.length], ['Flawless scenes', s.stats.perfect]].map(([l, v]) => '<div class="stat"><b>' + v + '</b><span>' + l + '</span></div>').join('') + '</div>' +
      '<div class="pgrid2"><div class="card"><h3>Skills</h3><p class="muted small">Accuracy per skill — tracked separately so practice targets your weakest one.</p>' +
      skills.map((x) => '<div class="skill"><span>' + names[x.k] + '</span>' + UI().meter(x.pct, names[x.k]) + '<small>' + (x.n ? x.pct + '% · ' + x.n : '—') + '</small></div>').join('') + '</div>' +
      '<div class="card"><h3>Last 14 days</h3><div class="bars">' + days.map((d) => '<div class="bar-col" title="' + d.k + ': ' + d.n + ' answers"><i style="height:' + Math.round((d.n / maxDay) * 100) + '%"></i><small>' + d.label + '</small></div>').join('') + '</div></div>' +
      '<div class="card"><h3>Recurring mistakes</h3>' + (mistakes.length ? mistakes.map(([t, v]) => { const g = PQ.Grammar.byTag[t]; return '<div class="mist"><span>' + U.esc(tagName(t)) + '</span><b>' + Math.round(v) + '×</b>' + (g && G().grammarUnlocked(g) ? '<button class="link" data-g="' + g.id + '">Lesson ' + A().icon('arrow') + '</button>' : '') + '</div>'; }).join('') + '<button class="btn" data-weak>' + A().icon('target') + ' Practise weak spots</button>' : '<p class="muted">No recurring mistakes yet. They\'ll show up here with a link to the right lesson.</p>') + '</div>' +
      '<div class="card"><h3>Memory strength</h3><p class="muted small">Words by spaced-repetition box (1 = new, 6 = long-term).</p><div class="bars boxes">' + boxes.map((n, i) => '<div class="bar-col"><i style="height:' + Math.round((n / Math.max(1, ...boxes)) * 100) + '%"></i><small>' + (i + 1) + ' · ' + n + '</small></div>').join('') + '</div></div></div></section>';
    root.querySelectorAll('[data-g]').forEach((b) => { b.onclick = () => UI().go('grammar', { id: b.dataset.g }); });
    const wb = root.querySelector('[data-weak]'); if (wb) wb.onclick = () => { UI().go('practice'); UI().main().querySelector('[data-p="weak"]').click(); };
  };

  /* =============================== REWARDS =============================== */
  S.rewards = function (root) {
    const s = G().s;
    const chRow = (c, kind) => '<div class="chal' + (c.claimed ? ' claimed' : '') + '"><div><b>' + U.esc(c.text) + '</b>' + UI().meter(Math.round((Math.min(c.have, c.target) / c.target) * 100), c.text) + '<small>' + Math.min(c.have, c.target) + ' / ' + c.target + ' · +' + c.xp + ' XP · +' + c.coins + ' coins</small></div>' +
      (c.claimed ? '<span class="muted">' + A().icon('check') + ' Claimed</span>' : '<button class="btn ' + (c.have >= c.target ? 'primary' : '') + '" data-claim="' + kind + ':' + c.id + '"' + (c.have >= c.target ? '' : ' disabled') + '>Claim</button>') + '</div>';
    root.innerHTML = '<section class="band"><div class="page-head"><div><span class="eyebrow">Nagrody · Rewards</span><h1>Challenges & badges</h1><p class="lead">' + Object.keys(s.badges).length + ' of ' + PQ.Rewards.BADGES.length + ' badges · ' + s.coins + ' coins</p></div></div>' +
      '<div class="pgrid2"><div class="card"><h3>' + A().icon('target') + ' Daily challenges</h3><p class="muted small">New every day.</p>' + PQ.Rewards.daily().map((c) => chRow(c, 'daily')).join('') + '</div>' +
      '<div class="card"><h3>' + A().icon('flag') + ' Weekly objectives</h3><p class="muted small">Reset every Monday.</p>' + PQ.Rewards.weekly().map((c) => chRow(c, 'weekly')).join('') + '</div></div>' +
      '<h2 class="sec">Badges</h2><div class="bgrid">' + PQ.Rewards.BADGES.map((b) => '<div class="bcard' + (s.badges[b.id] ? ' on' : '') + '"><span class="medal">' + A().icon(b.icon) + '</span><b>' + U.esc(b.name) + '</b><small>' + U.esc(b.en) + '</small></div>').join('') + '</div>' +
      '<h2 class="sec">Sklepik · Shop</h2><div class="shop">' + PQ.Rewards.SHOP.map((it) => '<div class="card shop-item"><b>' + U.esc(it.name) + '</b><span class="muted small">' + U.esc(it.en) + '</span><button class="btn" data-buy="' + it.id + '"' + (s.coins >= it.price ? '' : ' disabled') + '>' + A().icon('coin') + ' ' + it.price + '</button></div>').join('') +
      '<p class="muted small">You own ' + s.hints + ' hint tokens and ' + s.freezes + ' streak freezes.</p></div></section>';
    root.querySelectorAll('[data-claim]').forEach((b) => { b.onclick = () => { const [k, id] = b.dataset.claim.split(':'); if (PQ.Rewards.claim(k, id)) { PQ.Rewards.check(); UI().refresh(); } }; });
    root.querySelectorAll('[data-buy]').forEach((b) => { b.onclick = () => { if (PQ.Rewards.buy(b.dataset.buy)) { U.toast('Bought!', 'good'); UI().refresh(); } }; });
  };

  /* =============================== PROFILE & SETTINGS =============================== */
  S.profile = function (root) {
    const s = G().s, p = s.profile, set = s.settings;
    const voices = PQ.Audio.polishVoices();
    const met = Object.keys(s.rep).filter((id) => PQ.World.npcs[id]);
    root.innerHTML = '<section class="band"><div class="page-head"><div class="me-head">' + A().avatar('you', 88) + '<div><span class="eyebrow">Profil</span><h1>' + U.esc(p.name) + '</h1><p class="lead">' + p.age + ' · ' + U.esc(G().origin().en) + ' · Level ' + G().level() + '</p></div></div></div>' +
      '<div class="pgrid2"><form class="card form" data-profile><h3>About you</h3>' +
      '<label>First name<input class="inp" name="name" maxlength="20" value="' + U.esc(p.name) + '"></label>' +
      '<div class="two"><label>Age<input class="inp" type="number" name="age" min="16" max="99" value="' + p.age + '"></label><label>Grammatical gender<select class="inp" name="gender"><option value="m"' + (p.gender === 'm' ? ' selected' : '') + '>Masculine</option><option value="f"' + (p.gender === 'f' ? ' selected' : '') + '>Feminine</option></select></label></div>' +
      '<label>From<select class="inp" name="origin">' + PQ.World.countries.map((c) => '<option value="' + c.id + '"' + (c.id === p.origin ? ' selected' : '') + '>' + U.esc(c.en) + '</option>').join('') + '</select></label>' +
      '<label>Translation language<select class="inp" name="lang"><option value="en"' + (p.lang === 'en' ? ' selected' : '') + '>English</option><option value="az"' + (p.lang === 'az' ? ' selected' : '') + '>Azərbaycanca</option><option value="tr"' + (p.lang === 'tr' ? ' selected' : '') + '>Türkçe</option></select></label>' +
      '<fieldset><legend>Look</legend><div class="looks">' + A().youLooks.map((_, i) => '<button type="button" class="look' + (i === (p.avatar || 0) ? ' on' : '') + '" data-look="' + i + '"></button>').join('') + '</div></fieldset>' +
      '<button class="btn primary" type="submit">Save profile</button></form>' +
      '<form class="card form" data-settings><h3>Settings</h3>' +
      '<label>Translations in conversations<select class="inp" name="trMode">' + [['auto', 'Adaptive — hide as you improve'], ['show', 'Always show'], ['tap', 'Tap to reveal'], ['hide', 'Hidden (immersion)']].map(([v, l]) => '<option value="' + v + '"' + (set.trMode === v ? ' selected' : '') + '>' + l + '</option>').join('') + '</select></label>' +
      '<label class="row"><input type="checkbox" name="autoplay"' + (set.autoplay ? ' checked' : '') + '> Play Polish audio automatically</label>' +
      '<label class="row"><input type="checkbox" name="sfx"' + (set.sfx ? ' checked' : '') + '> Sound effects</label>' +
      '<label>Speech speed <output>' + set.rate + '</output><input type="range" name="rate" min="0.5" max="1.2" step="0.05" value="' + set.rate + '"></label>' +
      '<label>Polish voice<select class="inp" name="voice"><option value="">Automatic</option>' + voices.map((v) => '<option' + (v.name === set.voice ? ' selected' : '') + '>' + U.esc(v.name) + '</option>').join('') + '</select>' + (voices.length ? '' : '<small class="muted">No Polish voices installed in this browser.</small>') + '</label>' +
      '<button class="btn" type="button" data-say="Dzień dobry, jak się masz?">' + A().icon('sound') + ' Test voice</button></form>' +
      '<div class="card"><h3>People you know</h3>' + (met.length ? met.map((id) => '<div class="rep">' + A().avatar(id, 40) + '<span><b>' + U.esc(PQ.World.npc(id).name) + '</b><small class="muted">' + U.esc(PQ.World.npc(id).role) + '</small></span><span class="hearts">' + [1, 2, 3, 4, 5].map((i) => '<i class="' + (i <= Math.ceil((s.rep[id] || 0) / 2) ? 'on' : '') + '">' + A().icon('heart') + '</i>').join('') + '</span></div>').join('') : '<p class="muted">You haven\'t met anyone yet.</p>') + '</div>' +
      '<div class="card"><h3>Your data</h3><p class="muted small">Progress is saved automatically in this browser' + (PQ.Storage.available ? '' : ' (storage blocked — this session only)') + '. Export a code to move it to another device.</p>' +
      '<div class="ex-actions wrap">' + PQ.Install.button('primary') + '<button class="btn" data-export>Export progress</button><button class="btn" data-import>Import progress</button><button class="btn danger" data-reset>Reset game</button></div><div class="io"></div></div></div></section>';
    let look = p.avatar || 0;
    const drawLooks = () => root.querySelectorAll('.look').forEach((b) => { const keep = p.avatar; p.avatar = +b.dataset.look; b.innerHTML = A().avatar('you', 48); p.avatar = keep; b.classList.toggle('on', +b.dataset.look === look); });
    drawLooks();
    root.querySelectorAll('.look').forEach((b) => { b.onclick = () => { look = +b.dataset.look; drawLooks(); }; });
    root.querySelector('[data-profile]').onsubmit = (e) => {
      e.preventDefault(); const f = new FormData(e.target);
      p.name = String(f.get('name') || p.name).trim().replace(/[<>]/g, '').slice(0, 20) || p.name;
      p.age = U.clamp(parseInt(f.get('age'), 10) || p.age, 16, 99); p.gender = f.get('gender'); p.origin = f.get('origin'); p.lang = f.get('lang'); p.avatar = look;
      G().save(); U.toast('Profile saved', 'good'); UI().refresh();
    };
    const sf = root.querySelector('[data-settings]');
    sf.oninput = sf.onchange = () => {
      const f = new FormData(sf);
      set.trMode = f.get('trMode'); set.autoplay = !!f.get('autoplay'); set.sfx = !!f.get('sfx'); set.rate = parseFloat(f.get('rate')); set.voice = f.get('voice') || '';
      sf.querySelector('output').textContent = set.rate; G().save();
    };
    const io = root.querySelector('.io');
    root.querySelector('[data-export]').onclick = () => {
      const code = PQ.Storage.exportString(G().s);
      io.innerHTML = '<textarea class="inp code" readonly rows="4">' + U.esc(code) + '</textarea><button class="btn" data-copy>Copy</button>';
      io.querySelector('[data-copy]').onclick = () => { try { navigator.clipboard.writeText(code).then(() => U.toast('Copied', 'good'), () => { io.querySelector('textarea').select(); U.toast('Select the text and copy it manually.'); }); } catch (e) { io.querySelector('textarea').select(); } };
    };
    root.querySelector('[data-import]').onclick = () => {
      io.innerHTML = '<textarea class="inp code" rows="4" placeholder="Paste your export code"></textarea><button class="btn primary" data-do>Import</button>';
      io.querySelector('[data-do]').onclick = () => {
        try { const data = PQ.Storage.importString(io.querySelector('textarea').value); PQ.Storage.save(data); G().init(); U.toast('Progress imported', 'good'); UI().go('map'); }
        catch (e) { U.toast('That code isn\'t a valid Polish Quest save.', 'bad'); }
      };
    };
    root.querySelector('[data-reset]').onclick = () => UI().confirm('This deletes all progress, words and badges in this browser.', 'Delete everything', () => { G().reset(); UI().go('menu'); });
  };

  PQ.Screens = S;
})();
