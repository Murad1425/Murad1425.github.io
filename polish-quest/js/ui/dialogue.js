/* Polish Quest — dialogue / mission runner. Plays scenes step by step, records results, hands out rewards. */
(function () {
  'use strict';
  const PQ = window.PQ, U = PQ.U;
  const G = () => PQ.G, A = () => PQ.Art, UI = () => PQ.UI;

  let run = null;

  function start(missionId, sceneIdx) {
    const m = PQ.Missions.byId[missionId];
    if (!m) return;
    const ms = G().mission(m.id);
    if (sceneIdx == null) {
      sceneIdx = ms.done ? 0 : m.scenes.findIndex((s) => !ms.scenes[s.id]);
      if (sceneIdx < 0) sceneIdx = 0;
    }
    run = { m, sceneIdx, step: 0, total: { n: 0, ok: 0 }, scene: { n: 0, ok: 0 }, rep: {}, startedFresh: sceneIdx === 0 };
    PQ.SRS.introduce(m.words.slice(0, 4));
    renderScene();
  }

  function scene() { return run.m.scenes[run.sceneIdx]; }

  function renderScene() {
    const m = run.m, sc = scene(), npc = PQ.World.npc(sc.npc), loc = PQ.World.loc(m.loc);
    run.step = 0; run.scene = { n: 0, ok: 0 };
    UI().setScreen('dialogue');
    const main = UI().main();
    main.innerHTML = '<section class="dlg">' +
      '<div class="dlg-scene">' + A().scene(loc.scene) +
      '<div class="dlg-top"><button class="icon-btn" data-act="leave" aria-label="Leave mission">' + A().icon('back') + '</button>' +
      '<div class="dlg-titles"><span class="eyebrow">Mission ' + m.id.slice(1) + ' · ' + U.esc(loc.name) + '</span><h2>' + U.esc(sc.title) + ' <small>' + U.esc(sc.en) + '</small></h2></div>' +
      '<div class="dlg-steps">' + m.scenes.map((s, i) => '<i class="' + (i < run.sceneIdx ? 'done' : i === run.sceneIdx ? 'now' : '') + '"></i>').join('') + '</div></div>' +
      '<div class="npc-card">' + A().avatar(sc.npc, 72) + '<div><b>' + U.esc(npc.name) + '</b><span>' + U.esc(npc.role) + (npc.formal ? ' · formal' : ' · informal') + '</span></div></div>' +
      '</div><div class="dlg-progress"><i style="width:0%"></i></div>' +
      '<div class="dlg-log" aria-live="polite"></div><div class="dlg-act"></div></section>';
    main.querySelector('[data-act="leave"]').onclick = () => UI().confirm('Leave this conversation? Progress in this scene will be lost.', 'Leave', () => { PQ.Audio.stop(); UI().go('map'); });
    next();
  }

  function log() { return UI().main().querySelector('.dlg-log'); }
  function act() { return UI().main().querySelector('.dlg-act'); }
  function scrollDown() { const l = UI().main().querySelector('.dlg-act'); if (l) l.scrollIntoView({ block: 'end', behavior: 'smooth' }); }

  function npcBubble(pl, en, who) {
    const id = who || scene().npc, n = PQ.World.npc(id);
    const div = document.createElement('div');
    div.className = 'bubble npc';
    div.innerHTML = A().avatar(id, 40) + '<div class="b-body"><span class="b-name">' + U.esc(n.name) + '</span>' +
      '<p class="pl">' + UI().polish(G().tpl(pl)) + ' <button class="say" data-say="' + U.esc(G().tpl(pl)) + '" aria-label="Play">' + A().icon('sound') + '</button></p>' +
      UI().trSpan(G().tpl(en), run.m.hard) + '</div>';
    log().appendChild(div);
    if (G().s.settings.autoplay) PQ.Audio.say(pl);
  }
  function meBubble(text) {
    const div = document.createElement('div');
    div.className = 'bubble me';
    div.innerHTML = '<div class="b-body"><p class="pl">' + UI().polish(G().tpl(text)) + '</p></div>' + A().avatar('you', 40);
    log().appendChild(div);
  }

  function continueOrNext() {
    const nextStep = scene().steps[run.step];
    if (nextStep && nextStep.k === 'ex') return next();
    act().innerHTML = '<div class="ex-actions"><button class="btn primary" data-primary data-go>' + (nextStep ? 'Continue' : 'Finish scene') + ' ' + A().icon('arrow') + '</button></div>';
    const b = act().querySelector('[data-go]');
    b.onclick = () => next();
    b.focus({ preventScroll: true });
    const exRoot = act();
    // allow Enter to continue
    PQ.UI.primaryKey(exRoot);
    scrollDown();
  }

  function updateProgress() {
    const bar = UI().main().querySelector('.dlg-progress i');
    if (bar) bar.style.width = Math.round((run.step / scene().steps.length) * 100) + '%';
  }

  function next() {
    const sc = scene();
    updateProgress();
    if (run.step >= sc.steps.length) return endScene();
    const step = sc.steps[run.step++];
    if (step.k === 'npc') { npcBubble(step.pl, step.en, step.who); continueOrNext(); }
    else if (step.k === 'narr') {
      const d = document.createElement('div'); d.className = 'narr'; d.innerHTML = U.esc(G().tpl(step.text)); log().appendChild(d); continueOrNext();
    } else if (step.k === 'learn') {
      PQ.SRS.introduce(step.ids);
      const d = document.createElement('div'); d.className = 'learn-card';
      d.innerHTML = '<span class="eyebrow">' + A().icon('book') + ' New words</span><div class="chips">' + step.ids.map((id) => UI().wordChip(id)).join('') + '</div>';
      log().appendChild(d); continueOrNext();
    } else if (step.k === 'ex') {
      const ex = step.ex;
      act().innerHTML = '<div class="ex-host"></div>';
      scrollDown();
      PQ.Ex.mount(act().querySelector('.ex-host'), ex, {
        context: 'dialogue', hard: run.m.hard,
        onDone(res) {
          run.scene.n++; run.total.n++;
          if (res.ok) { run.scene.ok++; run.total.ok++; }
          const ch = res.chosen;
          if (ex.kind === 'choice' && ch && ch.pl) {
            if (!ch.t) meBubble(ch.pl);
            if (ch.set) Object.assign(G().s.memory, ch.set);
            if (ch.rep) { G().addRep(scene().npc, ch.rep); run.rep[scene().npc] = (run.rep[scene().npc] || 0) + ch.rep; }
            if (ch.reply) npcBubble(ch.reply.pl, ch.reply.en);
          } else if ((ex.kind === 'type' || ex.kind === 'build') && typeof ch === 'string') meBubble(ch);
          if (ex.set && res.ok) Object.assign(G().s.memory, ex.set);
          act().innerHTML = '';
          G().save();
          next();
        }
      });
    } else next();
  }

  function endScene() {
    const m = run.m, sc = scene(), ms = G().mission(m.id);
    const perfect = run.scene.n > 0 && run.scene.ok === run.scene.n;
    const firstTime = !ms.scenes[sc.id];
    ms.scenes[sc.id] = true;
    G().s.stats.scenes++; G().metric('scenes');
    if (perfect) { G().s.stats.perfect++; G().metric('perfect'); }
    G().addRep(sc.npc, 1); run.rep[sc.npc] = (run.rep[sc.npc] || 0) + 1;
    const xp = G().award((firstTime ? 15 : 5) + run.scene.ok * 3 + (perfect ? 10 : 0), firstTime ? 5 : 0, 'Scene');
    PQ.Rewards.check();
    G().save();
    const last = run.sceneIdx >= m.scenes.length - 1;
    act().innerHTML = '<div class="scene-end">' +
      '<div class="se-score"><b>' + run.scene.ok + '/' + run.scene.n + '</b><span>first-try answers</span></div>' +
      '<div class="se-score"><b>+' + xp + '</b><span>XP</span></div>' +
      (perfect ? '<div class="se-perfect">' + A().icon('star') + ' Flawless!</div>' : '') +
      '<div class="ex-actions"><button class="btn primary" data-primary data-nx>' + (last ? 'Complete mission' : 'Next scene') + ' ' + A().icon('arrow') + '</button></div></div>';
    const b = act().querySelector('[data-nx]');
    b.onclick = () => { if (last) endMission(); else { run.sceneIdx++; renderScene(); } };
    b.focus({ preventScroll: true });
    PQ.UI.primaryKey(act());
    updateProgress();
    UI().refreshHud();
    scrollDown();
  }

  function endMission() {
    const m = run.m, ms = G().mission(m.id);
    const acc = run.total.n ? run.total.ok / run.total.n : 1;
    const stars = acc >= 0.9 ? 3 : acc >= 0.7 ? 2 : 1;
    const first = !ms.done;
    ms.done = true; ms.stars = Math.max(ms.stars, stars); ms.best = Math.max(ms.best, Math.round(acc * 100));
    const fresh = PQ.SRS.introduce(m.words);
    let xp, coins;
    if (first) { xp = G().award(m.reward.xp + stars * 10, m.reward.coins, 'Mission'); coins = m.reward.coins; G().s.stats.missions++; G().metric('missions'); }
    else { xp = G().award(Math.round(m.reward.xp * 0.3), 5, 'Replay'); coins = 5; }
    const badges = PQ.Rewards.check();
    G().save();
    PQ.Audio.sfx('level');
    const idx = PQ.Missions.list.indexOf(m), nextM = PQ.Missions.list[idx + 1];
    const lesson = PQ.Grammar.byId[m.grammar];
    UI().setScreen('dialogue');
    UI().main().innerHTML = '<section class="result band">' +
      '<div class="result-head"><span class="eyebrow">' + (m.final ? 'Chapter 1 complete' : 'Mission complete') + '</span><h1>' + U.esc(m.title) + '</h1><p class="lead">' + U.esc(m.en) + '</p>' +
      '<div class="stars" aria-label="' + stars + ' of 3 stars">' + [1, 2, 3].map((i) => '<span class="' + (i <= stars ? 'on' : '') + '">' + A().icon('star') + '</span>').join('') + '</div></div>' +
      '<div class="result-grid">' +
      '<div class="stat"><b>' + Math.round(acc * 100) + '%</b><span>accuracy</span></div>' +
      '<div class="stat"><b>+' + xp + '</b><span>XP</span></div>' +
      '<div class="stat"><b>+' + coins + '</b><span>coins</span></div>' +
      '<div class="stat"><b>' + m.words.length + '</b><span>words in notebook' + (fresh ? ' (' + fresh + ' new)' : '') + '</span></div></div>' +
      '<h3>Words from this mission</h3><div class="chips">' + m.words.map((id) => UI().wordChip(id)).join('') + '</div>' +
      (Object.keys(run.rep).length ? '<h3>Relationships</h3><div class="rep-row">' + Object.keys(run.rep).map((id) => '<div class="rep">' + A().avatar(id, 40) + '<span>' + U.esc(PQ.World.npc(id).name) + ' <b>+' + run.rep[id] + '</b></span></div>').join('') + '</div>' : '') +
      (badges.length ? '<h3>New badges</h3><div class="chips">' + badges.map((b) => '<span class="chip badge-chip">' + A().icon(b.icon) + U.esc(b.name) + '</span>').join('') + '</div>' : '') +
      (m.final ? '<div class="callout"><b>Gratulacje!</b> You can greet, introduce yourself, order, ask questions, handle numbers and spell in Polish. Chapter 2 — <i>Pierwsze dni we Wrocławiu</i> — is on the roadmap.</div>' : '') +
      '<div class="ex-actions wrap">' +
      (lesson ? '<button class="btn" data-lesson="' + lesson.id + '">' + A().icon('cap') + ' Grammar: ' + U.esc(lesson.en) + '</button>' : '') +
      (nextM && first ? '<button class="btn primary" data-primary data-next="' + nextM.id + '">Next: ' + U.esc(nextM.title) + ' ' + A().icon('arrow') + '</button>' : '') +
      '<button class="btn ' + (nextM && first ? 'ghost' : 'primary') + '" ' + (nextM && first ? '' : 'data-primary') + ' data-map>' + A().icon('map') + ' Back to the map</button></div></section>';
    const main = UI().main();
    main.querySelectorAll('[data-lesson]').forEach((b) => { b.onclick = () => UI().go('grammar', { id: b.dataset.lesson }); });
    const nb = main.querySelector('[data-next]'); if (nb) nb.onclick = () => UI().go('mission', { id: nb.dataset.next });
    main.querySelector('[data-map]').onclick = () => UI().go('map');
    PQ.UI.primaryKey(main);
    UI().refreshHud();
    run = null;
  }

  PQ.Dialogue = { start, get running() { return !!run; } };
})();
