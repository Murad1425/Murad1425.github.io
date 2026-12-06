# Polish Quest: Your Life in Poland

A browser RPG for learning Polish from A1, set in Wrocław. Chapter 1, *Witaj w Polsce*, is fully playable. It has 12 missions, 31 dialogue scenes, 174 words and expressions, 9 grammar lessons, spaced repetition, listening and speaking drills, rewards, and progress tracking.

## Run it locally

No install or build is needed.

1. Unzip the folder.
2. Double-click `index.html`, or open it in Chrome, Edge, Firefox or Safari.

For microphone speech recognition, serve the folder over `http://localhost`, because browsers only allow the mic on secure origins:

```bash
cd polish-quest
python3 -m http.server 8000     # or: npx serve .
# open http://localhost:8000
```

Progress is saved automatically in your browser's local storage. To move it between browsers, use **Profile → Export / Import**.

### Audio tips
- Audio uses the browser's built-in text-to-speech and needs no paid APIs. For natural Polish, install a Polish voice. On Windows go to *Settings → Time & language → Speech → Add voices → Polski*. On macOS go to *System Settings → Accessibility → Spoken Content → System voice → Manage voices → Polish*. On Android the Google TTS Polish voice works. Then pick it under **Profile → Settings → Polish voice**.
- Speech recognition works in Chrome and Edge. Elsewhere, speaking exercises fall back to “I said it aloud” self-checks.

## Controls
| Action | Mouse / touch | Keyboard |
|---|---|---|
| Choose an answer | tap the option | `1`–`4` |
| Check / continue | button | `Enter` |
| Hear Polish | speaker icon | — |
| Look up a word | tap any dotted-underlined Polish word | `Tab` + `Enter` |
| Close a dialog | ✕ / tap outside | `Esc` |

## Project structure
```
index.html            entry point (loads scripts in dependency order)
css/style.css         all styles (light/dark, responsive)
js/core/              game systems — no rendering
  util.js             helpers, Polish number words & plurals, error safety net
  storage.js          localStorage with memory fallback, versioned saves, export/import
  state.js            game state, events, templates ({name}, {origin}, {Pan}…), XP/levels, adaptive difficulty
  audio.js            speech synthesis, speech recognition, sound effects
  checker.js          answer checking + mistake-explanation rules
  srs.js              spaced repetition (Leitner boxes), review item generation
  rewards.js          badges, daily/weekly challenges, shop
js/data/              content only — edit freely
  vocab.js            174 words (pl, gender, pronunciation, en/az/tr, examples)
  grammar.js          9 lessons with tables and exercises
  world.js            map locations, characters, player origins
  missions.js         Chapter 1: 12 missions / 31 scenes
js/ui/                rendering
  art.js              generated SVG: icons, portraits, scenes, map, skyline
  exercise.js         shared exercise engine (choice/type/build/listen/dictation/speak)
  dialogue.js         mission & scene runner, results
  screens.js          all screens
  app.js              shell, routing, navigation, modals, word cards, sessions
docs/GDD.md           game design document
docs/ROADMAP.md       expansion plan A2 → B2
```

## Adding content
**A word:** add a line in `js/data/vocab.js`:
```js
v('city', 'most', 'most', 'm', 'MOST', 'bridge', 'körpü', 'köprü', 'Ten most jest stary.', 'This bridge is old.');
```

**A mission:** add an object to the `list` in `js/data/missions.js`. The helpers are:
`N(pl, en)` NPC line · `R(text)` narration · `W(...ids)` new words · `C([O(pl, en, ok, feedback)])` choice ·
`T(prompt, answers)` typing · `B(prompt, answer, extraTiles)` sentence builder · `L(audio, prompt, options)` listening ·
`D(audio, prompt, answers)` dictation · `S(target, en)` speaking.
Templates such as `{name}`, `{origin}`, `{Pan}` and `{studentem|studentką}` adapt to each player.

**A mistake explanation:** add a rule to `RULES` in `js/core/checker.js`.
