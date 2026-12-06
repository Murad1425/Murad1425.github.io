/* Polish Quest — UI shell: layout, navigation, shared components, modals. Screens live in screens.js. */
(function () {
  'use strict';
  const PQ = window.PQ, U = PQ.U;
  const G = () => PQ.G, A = () => PQ.Art;

  const NAV = [
    { id: 'map', label: 'Map', pl: 'Mapa', icon: 'map' },
    { id: 'missions', label: 'Missions', pl: 'Misje', icon: 'flag' },
    { id: 'notebook', label: 'Notebook', pl: 'Słowa', icon: 'book' },
    { id: 'grammar', label: 'Grammar', pl: 'Gramatyka', icon: 'cap' },
    { id: 'practice', label: 'Listen & speak', pl: 'Ćwiczenia', icon: 'ear' },
    { id: 'progress', label: 'Progress', pl: 'Postępy', icon: 'chart' },
    { id: 'rewards', label: 'Rewards', pl: 'Nagrody', icon: 'trophy' },
    { id: 'profile', label: 'Profile', pl: 'Profil', icon: 'user' }
  ];

  let current = { screen: null, params: {} };

  const UI = {
    NAV,
    main() { return document.getElementById('main'); },
    setScreen(name) { document.body.dataset.screen = name; },

    /* ---------- routing ---------- */
    go(screen, params) {
      params = params || {};
      PQ.Audio.stop();
      if (!G().s.profile && screen !== 'menu' && screen !== 'setup') screen = 'menu';
      current = { screen, params };
      const S = PQ.Screens[screen];
      if (!S) return UI.go('map');
      const shell = screen === 'menu' || screen === 'setup' ? 'bare' : 'app';
      document.body.dataset.shell = shell;
      UI.setScreen(screen);
      UI.renderNav();
      UI.refreshHud();
      try { S(UI.main(), params); } catch (e) {
        console.error(e);
        UI.main().innerHTML = '<section class="band"><h2>Something went wrong</h2><p>Your progress is saved. <button class="btn" data-nav="map">Back to the map</button></p></section>';
      }
      const navId = { mission: 'missions', lesson: 'grammar' }[screen] || screen;
      if (NAV.some((n) => n.id === navId) && location.hash !== '#' + navId) { try { history.replaceState(null, '', '#' + navId); } catch (e) { /* sandboxed */ } }
      UI.main().scrollTop = 0; window.scrollTo(0, 0);
      UI.primaryKey(UI.main());
    },
    refresh() { UI.go(current.screen, current.params); },

    renderNav() {
      const nav = document.getElementById('nav');
      if (!nav) return;
      const active = { mission: 'missions' }[current.screen] || current.screen;
      const claim = G().s.profile ? PQ.Rewards.claimable() : 0;
      const due = G().s.profile ? PQ.SRS.due().length : 0;
      nav.innerHTML = NAV.map((n) => '<button class="nav-btn' + (n.id === active ? ' on' : '') + '" data-nav="' + n.id + '"' + (n.id === active ? ' aria-current="page"' : '') + '>' + A().icon(n.icon) +
        '<span>' + n.label + '</span>' + (n.id === 'rewards' && claim ? '<em>' + claim + '</em>' : '') + (n.id === 'practice' && due ? '<em>' + due + '</em>' : '') + '</button>').join('');
    },

    refreshHud() {
      const hud = document.getElementById('hud');
      if (!hud || !G().s.profile) return;
      const lp = G().levelProgress(), s = G().s;
      hud.innerHTML = '<button class="hud-me" data-nav="profile" aria-label="Profile">' + A().avatar('you', 38) + '<span class="hud-name">' + U.esc(s.profile.name) + '</span></button>' +
        '<div class="hud-level" title="' + lp.into + ' / ' + lp.need + ' XP to next level"><b>Lv ' + lp.level + '</b><span class="bar"><i style="width:' + lp.pct + '%"></i></span><small>' + s.xp + ' XP</small></div>' +
        '<div class="hud-pill" title="Coins">' + A().icon('coin') + '<b>' + s.coins + '</b></div>' +
        '<div class="hud-pill" title="Day streak">' + A().icon('fire') + '<b>' + s.streak.count + '</b></div>' +
        '<div class="hud-pill hide-sm" title="Hint tokens">' + A().icon('bulb') + '<b>' + s.hints + '</b></div>';
    },

    /* Enter clicks the primary button of the current view when no exercise has handled it. */
    primaryKey(root) { UI._primaryRoot = root; },

    /* ---------- shared components ---------- */
    /** Polish text with tappable known words. */
    polish(text) {
      return String(text).split(/([\p{L}]+)/u).map((part, i) => {
        if (i % 2 === 0) return U.esc(part);
        const w = PQ.Vocab.lookup(part);
        return w ? '<button class="w" data-word="' + w.id + '">' + U.esc(part) + '</button>' : U.esc(part);
      }).join('');
    },
    trSpan(en, forceHide) {
      if (!en) return '';
      const vis = forceHide ? 'tap' : G().trVisibility();
      if (vis === 'show') return '<p class="tr">' + U.esc(en) + '</p>';
      if (vis === 'tap') return '<button class="tr tap" data-reveal-tr="' + U.esc(en) + '">' + A().icon('eye') + ' Show translation</button>';
      return '';
    },
    wordChip(id) {
      const w = PQ.Vocab.byId[id]; if (!w) return '';
      const st = G().s.words[id];
      return '<button class="chip word" data-word="' + id + '">' + (st && st.saved ? A().icon('star', 'saved') : '') + '<b>' + U.esc(w.pl) + '</b><span>' + U.esc(PQ.Vocab.tr(w)) + '</span></button>';
    },
    meter(pct, label) {
      return '<div class="meter" role="meter" aria-valuenow="' + pct + '" aria-valuemin="0" aria-valuemax="100" aria-label="' + U.esc(label || '') + '"><i style="width:' + U.clamp(pct, 0, 100) + '%"></i></div>';
    },
    boxDots(box) { return '<span class="dots" title="Memory strength ' + box + '/6">' + [1, 2, 3, 4, 5, 6].map((i) => '<i class="' + (i <= box ? 'on' : '') + '"></i>').join('') + '</span>'; },

    /* ---------- modals ---------- */
    modal(html, opts) {
      opts = opts || {};
      UI.closeModal();
      const wrap = document.createElement('div');
      wrap.className = 'modal-wrap';
      wrap.innerHTML = '<div class="modal ' + (opts.cls || '') + '" role="dialog" aria-modal="true"><button class="icon-btn modal-x" data-close aria-label="Close">' + A().icon('x') + '</button>' + html + '</div>';
      wrap.addEventListener('click', (e) => { if (e.target === wrap || e.target.closest('[data-close]')) UI.closeModal(); });
      document.body.appendChild(wrap);
      UI._modalClose = opts.onClose;
      const f = wrap.querySelector('[data-primary], button:not(.modal-x), input'); if (f) f.focus({ preventScroll: true });
      return wrap.querySelector('.modal');
    },
    closeModal() {
      const m = document.querySelector('.modal-wrap');
      if (m) { m.remove(); const cb = UI._modalClose; UI._modalClose = null; cb && cb(); }
    },
    confirm(msg, okLabel, fn) {
      const box = UI.modal('<h3>Are you sure?</h3><p>' + U.esc(msg) + '</p><div class="ex-actions"><button class="btn ghost" data-close>Cancel</button><button class="btn primary danger" data-ok>' + U.esc(okLabel || 'OK') + '</button></div>');
      box.querySelector('[data-ok]').onclick = () => { UI.closeModal(); fn(); };
    },

    wordCard(id) {
      const w = PQ.Vocab.byId[id]; if (!w) return;
      PQ.SRS.introduce([id]);
      const st = G().s.words[id];
      const lang = G().p.lang;
      const box = UI.modal(
        '<div class="wc"><span class="eyebrow">' + U.esc(PQ.Vocab.TYPES[w.type] || '') + ' · ' + U.esc(PQ.Vocab.CATS[w.cat]) + '</span>' +
        '<div class="wc-head"><h2 lang="pl">' + U.esc(w.pl) + '</h2><button class="say big" data-say="' + U.esc(w.pl) + '">' + A().icon('sound') + '<span>Play</span></button></div>' +
        '<p class="pron">' + U.esc(w.pron) + '</p>' +
        '<p class="wc-tr">' + U.esc(PQ.Vocab.tr(w)) + (lang !== 'en' ? '<small>' + U.esc(w.en) + '</small>' : '') + '</p>' +
        (['m', 'f', 'n'].includes(w.type) ? '<p><span class="gender g-' + w.type + '">' + { m: 'masculine · ten', f: 'feminine · ta', n: 'neuter · to' }[w.type] + '</span></p>' : '') +
        (w.gram ? '<p class="wc-gram">' + A().icon('cap') + ' ' + U.esc(w.gram) + '</p>' : '') +
        '<div class="wc-ex"><p lang="pl">' + UI.polish(w.ex) + ' <button class="say" data-say="' + U.esc(w.ex) + '">' + A().icon('sound') + '</button></p><p class="tr">' + U.esc(w.exEn) + '</p></div>' +
        '<div class="wc-foot">' + UI.boxDots(st.box) + '<span class="muted small">' + st.ok + ' right · ' + st.bad + ' wrong</span>' +
        '<button class="btn ' + (st.saved ? 'primary' : '') + '" data-save>' + A().icon('star') + (st.saved ? ' Saved' : ' Save word') + '</button></div></div>', { cls: 'word-modal' });
      box.querySelector('[data-save]').onclick = (e) => {
        const on = PQ.SRS.toggleSave(id); G().save(); PQ.Rewards.check();
        e.currentTarget.className = 'btn ' + (on ? 'primary' : ''); e.currentTarget.innerHTML = A().icon('star') + (on ? ' Saved' : ' Save word');
      };
      if (G().s.settings.autoplay) PQ.Audio.say(w.pl);
    },

    /* ---------- generic exercise session (reviews, drills, grammar practice) ---------- */
    session(root, cfg) {
      const items = cfg.items;
      let i = 0, ok = 0;
      root.innerHTML = '<section class="session band"><div class="session-top"><button class="icon-btn" data-quit aria-label="Quit">' + A().icon('back') + '</button><div><span class="eyebrow">' + U.esc(cfg.eyebrow || 'Practice') + '</span><h2>' + U.esc(cfg.title) + '</h2></div><span class="count"></span></div>' +
        '<div class="dlg-progress"><i></i></div><div class="session-body"></div></section>';
      root.querySelector('[data-quit]').onclick = () => { PQ.Audio.stop(); cfg.onQuit ? cfg.onQuit() : UI.go(cfg.back || 'practice'); };
      const body = root.querySelector('.session-body');
      function step() {
        root.querySelector('.count').textContent = Math.min(i + 1, items.length) + ' / ' + items.length;
        root.querySelector('.dlg-progress i').style.width = Math.round((i / items.length) * 100) + '%';
        if (i >= items.length) return end();
        body.innerHTML = '<div class="ex-host card"></div>';
        PQ.Ex.mount(body.querySelector('.ex-host'), items[i], {
          context: 'drill',
          onDone(r) { if (r.ok) ok++; if (cfg.onItem) cfg.onItem(items[i], r); i++; UI.refreshHud(); step(); }
        });
      }
      function end() {
        const pct = items.length ? Math.round((ok / items.length) * 100) : 0;
        const xp = G().award(5 + ok * 2, Math.floor(ok / 3), cfg.title);
        const badges = PQ.Rewards.check();
        if (cfg.onEnd) cfg.onEnd(ok, items.length);
        G().save(); PQ.Audio.sfx(pct >= 80 ? 'level' : 'good');
        body.innerHTML = '<div class="card session-end"><h3>' + (pct >= 90 ? 'Świetnie!' : pct >= 60 ? 'Dobrze!' : 'Keep going — mistakes are how you learn.') + '</h3>' +
          '<div class="result-grid"><div class="stat"><b>' + ok + '/' + items.length + '</b><span>first try</span></div><div class="stat"><b>' + pct + '%</b><span>accuracy</span></div><div class="stat"><b>+' + xp + '</b><span>XP</span></div></div>' +
          (badges.length ? '<p>New badge: <b>' + badges.map((b) => U.esc(b.name)).join(', ') + '</b></p>' : '') +
          '<div class="ex-actions wrap"><button class="btn" data-again>' + A().icon('repeat') + ' Again</button><button class="btn primary" data-primary data-done>Done</button></div></div>';
        body.querySelector('[data-again]').onclick = () => cfg.again ? cfg.again() : UI.refresh();
        body.querySelector('[data-done]').onclick = () => UI.go(cfg.back || 'practice');
        UI.primaryKey(body);
        UI.refreshHud(); UI.renderNav();
      }
      step();
    }
  };

  /* ---------- global delegation ---------- */
  document.addEventListener('click', (e) => {
    const t = e.target.closest('[data-say],[data-word],[data-nav],[data-reveal-tr],[data-act="loc"]');
    if (!t) return;
    if (t.dataset.say != null) { e.preventDefault(); PQ.Audio.say(t.dataset.say); if (!PQ.Audio.canSpeak) U.toast('Audio isn\'t supported in this browser — use the pronunciation guide.'); else if (!PQ.Audio.hasPolishVoice()) UI.voiceNotice(); }
    else if (t.dataset.word) { e.preventDefault(); UI.wordCard(t.dataset.word); }
    else if (t.dataset.nav) { e.preventDefault(); UI.closeModal(); UI.go(t.dataset.nav); }
    else if (t.dataset.revealTr != null) { const p = document.createElement('p'); p.className = 'tr'; p.textContent = t.dataset.revealTr; t.replaceWith(p); }
    else if (t.dataset.act === 'loc') { PQ.Screens.locationPanel(t.dataset.id); }
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { UI.closeModal(); return; }
    if ((e.key === 'Enter' || e.key === ' ') && e.target.closest && e.target.closest('[data-act="loc"]')) { e.preventDefault(); PQ.Screens.locationPanel(e.target.closest('[data-act="loc"]').dataset.id); return; }
    if (e.key === 'Enter' && !e.defaultPrevented) {
      const tag = e.target && e.target.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || tag === 'BUTTON') return;
      const scope = document.querySelector('.modal-wrap') || UI._primaryRoot;
      const btn = scope && scope.querySelector('[data-primary]:not([disabled])');
      if (btn) { e.preventDefault(); btn.click(); }
    }
  });

  let voiceNoticeShown = false;
  UI.voiceNotice = function () {
    if (voiceNoticeShown) return; voiceNoticeShown = true;
    U.toast('No Polish voice installed — your browser uses a default voice. Install a Polish voice in your system settings for better audio.');
  };

  /* ---------- feedback toasts from game events ---------- */
  function wireEvents() {
    G().Bus.on('levelup', (l) => { PQ.Audio.sfx('level'); U.toast('Poziom ' + l + '! Level up — +25 coins', 'good'); });
    G().Bus.on('badge', (b) => { U.toast('Badge unlocked: ' + b.name + ' — ' + b.en, 'good'); });
  }

  /* ---------- boot ---------- */
  function boot() {
    G().init();
    wireEvents();
    registerSW();
    document.getElementById('app').innerHTML =
      '<header class="top"><button class="brand" data-nav="map" aria-label="Polish Quest home"><span class="logo">PQ</span><span><b>Polish Quest</b><small>Twoje życie w Polsce</small></span></button><div id="hud" class="hud"></div></header>' +
      '<nav id="nav" class="nav" aria-label="Main"></nav><main id="main" tabindex="-1"></main>';
    const start = (location.hash || '').slice(1);
    if (!G().s.profile) UI.go('menu');
    else UI.go(NAV.some((n) => n.id === start) ? start : 'menu');
    window.addEventListener('hashchange', () => {
      const h = location.hash.slice(1);
      if (G().s.profile && NAV.some((n) => n.id === h) && h !== current.screen && !PQ.Dialogue.running) UI.go(h);
    });
    if (!PQ.Storage.available) setTimeout(() => U.toast('Browser storage is unavailable — progress lasts until you close this tab. Use Profile → Export to keep it.', 'bad'), 800);
  }

  /* ---------- installable app (PWA) ---------- */
  const Install = {
    deferred: null,
    get standalone() { return window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true; },
    get ios() { return /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1); },
    get available() { return !Install.standalone && (!!Install.deferred || Install.ios || Install.hosted); },
    hosted: false,
    button(cls) { return Install.available ? '<button class="btn ' + (cls || '') + '" data-install>' + A().icon('up') + ' Install app</button>' : ''; },
    async prompt() {
      if (Install.deferred) {
        Install.deferred.prompt();
        const r = await Install.deferred.userChoice.catch(() => null);
        Install.deferred = null;
        if (r && r.outcome === 'accepted') U.toast('Installing Polish Quest…', 'good');
        UI.refresh();
        return;
      }
      UI.modal('<span class="eyebrow">Install</span><h2>Put Polish Quest on your home screen</h2>' +
        (Install.ios ? '<ol class="tips"><li>Open this page in <b>Safari</b>.</li><li>Tap the <b>Share</b> button (square with an arrow).</li><li>Choose <b>Add to Home Screen</b>, then <b>Add</b>.</li></ol>'
          : '<ol class="tips"><li>Open this page in <b>Chrome</b> or <b>Edge</b>.</li><li>Tap the <b>⋮ menu</b> (or the install icon in the address bar).</li><li>Choose <b>Install app</b> or <b>Add to Home screen</b>.</li></ol>') +
        '<p class="muted small">The app works offline after the first launch. Progress stays on this device — use Profile → Export to move it.</p><div class="ex-actions"><button class="btn primary" data-primary data-close>OK</button></div>');
    }
  };
  window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); Install.deferred = e; if (current.screen === 'menu' || current.screen === 'profile') UI.refresh(); });
  window.addEventListener('appinstalled', () => { Install.deferred = null; U.toast('Polish Quest installed — find it on your home screen.', 'good'); });
  document.addEventListener('click', (e) => { if (e.target.closest('[data-install]')) { e.preventDefault(); Install.prompt(); } });
  function registerSW() {
    try {
      const okOrigin = location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1';
      if (!okOrigin || !('serviceWorker' in navigator) || window.top !== window.self) return;
      Install.hosted = true;
      navigator.serviceWorker.register('sw.js').catch((err) => console.warn('[PolishQuest] offline mode unavailable', err));
    } catch (e) { /* sandboxed frame — run without offline mode */ }
  }
  PQ.Install = Install;

  PQ.UI = UI;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
