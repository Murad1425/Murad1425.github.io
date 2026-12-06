/* Polish Quest — one reusable exercise engine used by dialogues, grammar, reviews and drills.
   Kinds: choice · type · build · listen · dictation · speak */
(function () {
  'use strict';
  const PQ = window.PQ, U = PQ.U;
  const A = () => PQ.Art, G = () => PQ.G, UI = () => PQ.UI;
  const KEYS = ['ą', 'ć', 'ę', 'ł', 'ń', 'ó', 'ś', 'ź', 'ż'];
  let active = null; // currently mounted exercise (for keyboard shortcuts)

  document.addEventListener('keydown', (e) => {
    if (!active || !document.body.contains(active.root)) return;
    if (document.querySelector('.modal-wrap')) return;
    const inInput = e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA');
    if (e.key === 'Enter') {
      const btn = active.root.querySelector('[data-primary]:not([disabled])');
      if (btn) { e.preventDefault(); btn.click(); }
    } else if (!inInput && /^[1-6]$/.test(e.key)) {
      const opts = active.root.querySelectorAll('.opt:not([disabled])');
      const all = active.root.querySelectorAll('.opt');
      const target = all[+e.key - 1];
      if (target && Array.from(opts).includes(target)) target.click();
    }
  });

  function feedbackHTML(kind, title, lines) {
    return '<div class="fb fb-' + kind + '" role="status">' +
      '<div class="fb-title">' + A().icon(kind === 'good' ? 'check' : kind === 'meh' ? 'bulb' : 'x') + '<span>' + title + '</span></div>' +
      lines.filter(Boolean).map((l) => '<p>' + l + '</p>').join('') + '</div>';
  }

  function mount(root, item, opts) {
    opts = opts || {};
    const st = { attempts: 0, firstOk: null, recorded: false, done: false };
    const tags = item.tags || [];
    const words = item.words || [];
    const skill = item.skill || 'reading';
    active = { root, item };

    function record(ok, extraTag) {
      if (st.recorded) return;
      st.recorded = true; st.firstOk = ok;
      G().answer(skill, ok, extraTag ? tags.concat([extraTag]) : tags, words);
    }
    function finish(chosen) {
      if (st.done) return; st.done = true;
      if (active && active.root === root) active = null;
      G().save();
      opts.onDone && opts.onDone({ ok: !!st.firstOk, chosen, attempts: st.attempts });
    }
    function continueBtn(chosen, label) {
      const wrap = root.querySelector('.ex-actions');
      wrap.innerHTML = '<button class="btn primary" data-primary data-cont>' + (label || 'Continue') + ' ' + A().icon('arrow') + '</button>';
      wrap.querySelector('[data-cont]').onclick = () => finish(chosen);
      setTimeout(() => { const b = wrap.querySelector('[data-cont]'); b && b.focus({ preventScroll: true }); }, 30);
    }
    const sayBtn = (text, big) => '<button class="say' + (big ? ' big' : '') + '" data-say="' + U.esc(text) + '" aria-label="Play audio">' + A().icon('sound') + (big ? '<span>Play</span>' : '') + '</button>';
    const showTr = () => G().trVisibility() === 'show' && !opts.hard;

    /* ---------------- choice / listen ---------------- */
    function renderChoice() {
      const isListen = item.kind === 'listen';
      const canAudio = PQ.Audio.canSpeak;
      const prompt = item.prompt ? '<p class="ex-prompt">' + U.esc(G().tpl(item.prompt)) + '</p>' : '';
      let head = '';
      if (isListen) {
        head = '<div class="listen-box">' + sayBtn(item.audio, true) +
          (canAudio ? '<button class="link" data-reveal>Show text</button><p class="reveal" hidden>' + UI().polish(item.audio) + '</p>'
            : '<p class="reveal">' + UI().polish(item.audio) + '</p><p class="muted small">Audio isn\'t available in this browser — read it instead.</p>') + '</div>';
      } else if (item.promptAudio) {
        head = '<div class="big-word">' + UI().polish(item.prompt) + sayBtn(item.promptAudio) + '</div>' + (item.sub ? '<p class="ex-prompt">' + U.esc(item.sub) + '</p>' : '');
      }
      const options = U.shuffle(item.options.map((o, i) => Object.assign({ i }, o)));
      root.innerHTML = '<div class="ex ex-choice">' + (item.promptAudio ? '' : prompt) + head +
        '<div class="opts">' + options.map((o, n) => {
          const label = o.t != null ? U.esc(o.t) : U.esc(G().tpl(o.pl));
          const tr = !o.t && o.en && showTr() ? '<small>' + U.esc(G().tpl(o.en)) + '</small>' : '';
          return '<button class="opt" data-i="' + o.i + '"><kbd>' + (n + 1) + '</kbd><span class="opt-t">' + label + tr + '</span></button>';
        }).join('') + '</div><div class="ex-fb"></div><div class="ex-actions"></div></div>';
      const rev = root.querySelector('[data-reveal]');
      if (rev) rev.onclick = () => { root.querySelector('.reveal').hidden = false; rev.remove(); };
      if (isListen && canAudio && G().s.settings.autoplay) setTimeout(() => PQ.Audio.say(item.audio), 250);

      root.querySelectorAll('.opt').forEach((btn) => {
        btn.onclick = () => {
          if (st.done || btn.disabled) return;
          const o = item.options[+btn.dataset.i];
          st.attempts++;
          const fbBox = root.querySelector('.ex-fb');
          if (o.ok === true || o.ok === 'meh' || o.ok === 1) {
            record(st.attempts === 1, o.ok === 'meh' ? (o.tag || 'register') : null);
            btn.classList.add(o.ok === 'meh' ? 'meh' : 'good');
            root.querySelectorAll('.opt').forEach((b) => { b.disabled = true; });
            PQ.Audio.sfx(o.ok === 'meh' ? 'tap' : 'good');
            const lines = [];
            if (isListen) lines.push('<b>' + UI().polish(item.audio) + '</b>');
            if (o.fb) lines.push(U.esc(G().tpl(o.fb)));
            if (item.explain) lines.push(U.esc(item.explain));
            if (o.ok === 'meh') fbBox.innerHTML = feedbackHTML('meh', 'Understood — but there\'s a better choice', lines);
            else if (lines.length) fbBox.innerHTML = feedbackHTML('good', U.pick(['Dobrze!', 'Świetnie!', 'Brawo!', 'Super!']), lines);
            if (!lines.length && opts.context === 'dialogue') setTimeout(() => finish(o), 450);
            else continueBtn(o);
          } else {
            if (!st.recorded) { st.recorded = true; st.firstOk = false; G().answer(skill, false, o.tag ? tags.concat([o.tag]) : tags, words); }
            btn.classList.add('bad'); btn.disabled = true;
            PQ.Audio.sfx('bad');
            const correct = item.options.find((x) => x.ok === true || x.ok === 1);
            fbBox.innerHTML = feedbackHTML('bad', 'Not quite — try again', [
              o.fb ? U.esc(G().tpl(o.fb)) : (item.explain ? U.esc(item.explain) : ''),
              correct && isListen ? '' : ''
            ]);
          }
        };
      });
    }

    /* ---------------- typing (type / dictation) ---------------- */
    function renderType() {
      const dict = item.kind === 'dictation';
      const diff = G().difficulty();
      const hint = item.hint ? G().tpl(item.hint) : '';
      root.innerHTML = '<div class="ex ex-type">' +
        (dict ? '<div class="listen-box">' + sayBtn(item.audio, true) + (PQ.Audio.canSpeak ? '<button class="link" data-reveal>Show text</button><p class="reveal" hidden>' + U.esc(G().tpl(item.audio)) + '</p>' : '<p class="reveal">' + U.esc(G().tpl(item.audio)) + '</p>') + '</div>' : '') +
        '<p class="ex-prompt">' + U.esc(G().tpl(item.prompt)) + '</p>' +
        '<form class="type-row" autocomplete="off"><input class="inp" type="text" lang="pl" spellcheck="false" autocapitalize="off" aria-label="Your answer" placeholder="' + (dict ? 'Type what you hear…' : 'Type in Polish…') + '">' +
        '<button class="btn primary" data-primary type="submit">Check</button></form>' +
        '<div class="keys">' + KEYS.map((k) => '<button type="button" class="key" data-k="' + k + '">' + k + '</button>').join('') + '</div>' +
        '<div class="hint-row">' + (hint ? '<button class="link" data-hint>' + A().icon('bulb') + ' Hint</button><span class="hint" ' + (diff === 'easy' && !opts.hard ? '' : 'hidden') + '>' + U.esc(hint) + '</span>' : '') +
        '<button class="link" data-reveal-ans>' + A().icon('eye') + ' Show answer <small>(' + (G().s.hints > 0 ? '1 hint token' : '10 coins') + ')</small></button></div>' +
        '<div class="ex-fb"></div><div class="ex-actions"></div></div>';
      const inp = root.querySelector('.inp');
      setTimeout(() => inp.focus({ preventScroll: true }), 60);
      const rev = root.querySelector('[data-reveal]');
      if (rev) rev.onclick = () => { root.querySelector('.reveal').hidden = false; rev.remove(); };
      if (dict && PQ.Audio.canSpeak && G().s.settings.autoplay) setTimeout(() => PQ.Audio.say(item.audio, { rate: 0.75 }), 250);
      root.querySelectorAll('.key').forEach((k) => { k.onclick = () => { const p = inp.selectionStart || inp.value.length; inp.value = inp.value.slice(0, p) + k.dataset.k + inp.value.slice(inp.selectionEnd || p); inp.focus(); inp.setSelectionRange(p + 1, p + 1); }; });
      const hb = root.querySelector('[data-hint]'); if (hb) hb.onclick = () => { root.querySelector('.hint').hidden = false; };
      root.querySelector('[data-reveal-ans]').onclick = () => {
        const s = G().s;
        if (s.hints > 0) s.hints--; else if (s.coins >= 10) s.coins -= 10; else { U.toast('Not enough coins — earn more by completing missions.', 'bad'); return; }
        inp.value = G().tpl(item.answers[0]);
        record(false); UI().refreshHud();
        root.querySelector('.ex-fb').innerHTML = feedbackHTML('meh', 'Here is the answer', ['<b>' + U.esc(G().tpl(item.answers[0])) + '</b>', item.explain ? U.esc(item.explain) : '', 'Read it aloud once, then continue.']);
        continueBtn(G().tpl(item.answers[0]));
        root.querySelector('form [data-primary]').disabled = true;
      };
      root.querySelector('form').onsubmit = (e) => {
        e.preventDefault();
        if (st.done) return;
        let val = inp.value;
        let res;
        const digitsOnly = item.answers.every((a) => /^[\d\s]+(zł|złotych)?$/.test(G().tpl(a)));
        if (digitsOnly) {
          const a = val.replace(/\D/g, ''); const ok = item.answers.some((x) => G().tpl(x).replace(/\D/g, '') === a);
          res = { status: a ? (ok ? 'correct' : 'wrong') : 'empty', best: G().tpl(item.answers[0]) };
        } else res = PQ.Checker.check(val, item.answers);
        if (res.status === 'empty') { inp.focus(); return; }
        st.attempts++;
        const fbBox = root.querySelector('.ex-fb');
        if (PQ.Checker.ok(res)) {
          record(st.attempts === 1);
          PQ.Audio.sfx('good');
          inp.classList.add('good'); inp.readOnly = true;
          root.querySelector('form [data-primary]').disabled = true;
          const extra = res.status === 'correct' ? '' : '<b>' + U.esc(res.best) + '</b>';
          fbBox.innerHTML = feedbackHTML('good', res.status === 'correct' ? U.pick(['Dobrze!', 'Świetnie!', 'Brawo!']) : 'Correct!', [extra, res.note ? U.esc(res.note) : '']);
          continueBtn(res.best);
        } else {
          record(false, res.rule ? res.rule.tag : null);
          PQ.Audio.sfx('bad');
          inp.classList.add('bad'); setTimeout(() => inp.classList.remove('bad'), 600);
          const expl = res.rule ? '<b>' + U.esc(res.rule.title) + '.</b> ' + U.esc(res.rule.text) : (item.explain ? U.esc(item.explain) : '');
          fbBox.innerHTML = feedbackHTML('bad', res.rule ? 'Almost correct!' : 'Not quite', [
            'You wrote: <s>' + U.esc(val) + '</s>',
            'Correct: <b>' + U.esc(res.best) + '</b> ' + sayBtn(res.best),
            expl ? 'Explanation: ' + expl : ''
          ]);
          const wrap = root.querySelector('.ex-actions');
          wrap.innerHTML = '<button class="btn" data-retry>Try again</button><button class="btn ghost" data-skip>Continue</button>';
          wrap.querySelector('[data-retry]').onclick = () => { inp.value = ''; fbBox.innerHTML = ''; wrap.innerHTML = ''; inp.focus(); };
          wrap.querySelector('[data-skip]').onclick = () => finish(res.best);
        }
      };
    }

    /* ---------------- build sentence from tiles ---------------- */
    function renderBuild() {
      const answer = G().tpl(item.answer);
      const tiles = U.shuffle(answer.split(/\s+/).concat((item.extra || []).map((x) => G().tpl(x))).map((w, i) => ({ w, i })));
      const placed = [];
      root.innerHTML = '<div class="ex ex-build"><p class="ex-prompt">' + U.esc(G().tpl(item.prompt)) + '</p>' +
        '<div class="slot" aria-label="Your sentence"></div><div class="tiles"></div>' +
        '<div class="ex-fb"></div><div class="ex-actions"></div></div>';
      const slot = root.querySelector('.slot'), pool = root.querySelector('.tiles');
      const fbBox = root.querySelector('.ex-fb'), wrap = root.querySelector('.ex-actions');
      function draw() {
        slot.innerHTML = placed.length ? placed.map((t, k) => '<button class="tile in" data-k="' + k + '">' + U.esc(t.w) + '</button>').join('') : '<span class="muted">Tap the words in order…</span>';
        pool.innerHTML = tiles.filter((t) => !placed.includes(t)).map((t) => '<button class="tile" data-i="' + t.i + '">' + U.esc(t.w) + '</button>').join('');
        slot.querySelectorAll('.tile').forEach((b) => { b.onclick = () => { if (st.done || st.locked) return; placed.splice(+b.dataset.k, 1); draw(); }; });
        pool.querySelectorAll('.tile').forEach((b) => { b.onclick = () => { if (st.done || st.locked) return; placed.push(tiles.find((t) => t.i === +b.dataset.i)); draw(); }; });
        const chk = wrap.querySelector('[data-check]'); if (chk) chk.disabled = !placed.length;
      }
      function actions() {
        wrap.innerHTML = '<button class="btn ghost" data-clear>Clear</button><button class="btn primary" data-primary data-check disabled>Check</button>';
        wrap.querySelector('[data-clear]').onclick = () => { placed.length = 0; draw(); };
        wrap.querySelector('[data-check]').onclick = check;
        draw();
      }
      function check() {
        const val = placed.map((t) => t.w).join(' ');
        st.attempts++;
        if (U.norm(val) === U.norm(answer)) {
          record(st.attempts === 1);
          st.locked = true;
          PQ.Audio.sfx('good');
          slot.classList.add('good');
          fbBox.innerHTML = feedbackHTML('good', 'Dobrze!', ['<b>' + UI().polish(answer) + '</b> ' + sayBtn(answer), item.explain ? U.esc(item.explain) : '']);
          continueBtn(answer);
        } else {
          const res = PQ.Checker.check(val, [answer]);
          record(false, res.rule ? res.rule.tag : null);
          PQ.Audio.sfx('bad');
          fbBox.innerHTML = feedbackHTML('bad', 'Almost — check the word order and forms', [
            'Correct: <b>' + U.esc(answer) + '</b> ' + sayBtn(answer), res.rule ? U.esc(res.rule.text) : (item.explain ? U.esc(item.explain) : 'The natural word order is shown above.')]);
          wrap.innerHTML = '<button class="btn" data-retry>Try again</button><button class="btn ghost" data-skip>Continue</button>';
          wrap.querySelector('[data-retry]').onclick = () => { placed.length = 0; fbBox.innerHTML = ''; actions(); };
          wrap.querySelector('[data-skip]').onclick = () => finish(answer);
        }
      }
      actions();
    }

    /* ---------------- speaking ---------------- */
    function renderSpeak() {
      const target = G().tpl(item.target);
      const w = PQ.Vocab.list.find((x) => U.norm(x.pl) === U.norm(target));
      const pron = w ? w.pron : '';
      const canMic = PQ.Audio.canListen;
      root.innerHTML = '<div class="ex ex-speak"><p class="ex-prompt">Repeat after me</p>' +
        '<div class="speak-card"><div class="big-word">' + UI().polish(target) + sayBtn(target) + '</div>' +
        (pron ? '<p class="pron">' + U.esc(pron) + '</p>' : '') + (item.en && showTr() ? '<p class="muted">' + U.esc(item.en) + '</p>' : '') + '</div>' +
        '<div class="speak-actions">' + (canMic ? '<button class="btn primary mic" data-mic>' + A().icon('mic') + ' Speak</button>' : '') +
        '<button class="btn' + (canMic ? ' ghost' : ' primary') + '" data-self ' + (canMic ? '' : 'data-primary') + '>' + A().icon('check') + ' I said it aloud</button></div>' +
        (canMic ? '' : '<p class="muted small">Speech recognition isn\'t available here (it needs Chrome or Edge with microphone access). Listen, say it aloud, then confirm.</p>') +
        '<div class="ex-fb"></div><div class="ex-actions"></div></div>';
      if (G().s.settings.autoplay) setTimeout(() => PQ.Audio.say(target, { rate: 0.8 }), 250);
      root.querySelector('[data-self]').onclick = () => {
        record(true); PQ.Audio.sfx('good');
        root.querySelector('.ex-fb').innerHTML = feedbackHTML('good', 'Dobrze!', ['Saying words aloud is what makes them stick.']);
        root.querySelector('.speak-actions').remove();
        continueBtn(target);
      };
      const mic = root.querySelector('[data-mic]');
      if (mic) mic.onclick = async () => {
        mic.disabled = true; mic.classList.add('rec'); mic.lastChild.textContent = ' Listening…';
        const r = await PQ.Audio.listen();
        mic.disabled = false; mic.classList.remove('rec'); mic.lastChild.textContent = ' Speak again';
        const fbBox = root.querySelector('.ex-fb');
        if (!r.ok) {
          fbBox.innerHTML = feedbackHTML('meh', r.error === 'not-allowed' || r.error === 'blocked' ? 'Microphone blocked' : 'I didn\'t catch that', ['Try again, or use “I said it aloud”.']);
          return;
        }
        const best = Math.max.apply(null, r.alts.map((a) => PQ.Audio.similarity(a, target)));
        st.attempts++;
        if (best >= 0.72) {
          record(true); PQ.Audio.sfx('good');
          fbBox.innerHTML = feedbackHTML('good', best > 0.92 ? 'Excellent pronunciation!' : 'Good — understood!', ['I heard: „' + U.esc(r.text) + '”']);
          root.querySelector('.speak-actions').remove();
          continueBtn(target);
        } else {
          if (st.attempts >= 2) record(false);
          PQ.Audio.sfx('bad');
          fbBox.innerHTML = feedbackHTML('bad', 'Not quite — listen and try again', ['I heard: „' + U.esc(r.text) + '”', pron ? 'Pronunciation guide: ' + U.esc(pron) : '']);
        }
      };
    }

    if (item.kind === 'choice' || item.kind === 'listen') renderChoice();
    else if (item.kind === 'type' || item.kind === 'dictation') renderType();
    else if (item.kind === 'build') renderBuild();
    else if (item.kind === 'speak') renderSpeak();
    else { root.innerHTML = '<p>Unknown exercise.</p>'; finish(null); }
  }

  PQ.Ex = { mount, feedbackHTML, current: () => active };
})();
