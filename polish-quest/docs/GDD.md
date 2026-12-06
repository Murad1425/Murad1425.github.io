# Polish Quest: Your Life in Poland — Game Design Document

**Version:** 1.0 (Chapter 1 playable) · **Genre:** Educational RPG / life simulation / language learning
**Platform:** Browser (desktop + mobile), HTML5 / CSS3 / vanilla JavaScript, no build step, no paid APIs
**Audience:** Adults learning Polish as a second language, starting at A1 · **Setting:** Wrocław, Poland

---

## 1. Vision

You are a newcomer who has just landed in Wrocław. Every mission is a real situation from your first weeks: passport control, hostel check-in, your first coffee, the corner shop, a Polish class, a SIM card, new friends. The game teaches Polish because you need it to get things done, not because a lesson tells you to.

**Design pillars**
1. **Live it, don't study it.** Every exercise sits inside a conversation with a person who has a name, a role and a memory.
2. **Every mistake teaches.** Wrong answers never just show a red cross. The checker explains why the answer is wrong and how to fix it (for example, „Ja mieć” becomes „Mam”).
3. **Adult tone.** Warm, illustrated, grown-up UI. No cartoon mascots and no baby talk.
4. **Adaptive by default.** Difficulty, translation visibility, review selection and drill ranges all respond to the player's results.
5. **Small, complete, polished.** One fully playable chapter is worth more than seven empty ones.

## 2. Core gameplay loop

```
Map → choose location → mission briefing → dialogue scenes (talk · choose · type · build · listen · speak)
  → instant feedback with explanations → scene rewards → mission results (stars, XP, coins, words, reputation)
  → unlock next mission / location / grammar lesson → review words (spaced repetition) & drills → back to map
```

**Session loop (5–15 min):** finish 1–2 scenes, clear due reviews, claim daily challenges.
**Meta loop (days–weeks):** streak, weekly objectives, badges, reputation with NPCs, A1 progress toward Chapter 2.

## 3. Mechanics

### 3.1 Conversations (dialogue engine)
Each scene is a scripted conversation with one NPC. Step types:

| Step | What happens | Skill trained |
|---|---|---|
| `npc` | NPC line in Polish with audio, tappable words and a translation (shown, tap-to-reveal or hidden) | reading / listening |
| `narr` | Short narration or a grammar tip in context | — |
| `learn` | New-words card; each word opens a full word card and can be saved | vocabulary |
| `choice` | Pick a reply. Options can be correct, acceptable but wrong register (`meh`), or wrong. Each option has its own explanation | reading, pragmatics |
| `type` | Write the answer. On-screen Polish keyboard (ą ć ę ł ń ó ś ź ż), hints, and answer reveal paid with hint tokens or coins | writing |
| `build` | Arrange word tiles into a sentence, with distractor tiles | writing, word order |
| `listen` | Hear a line and pick its meaning, with the text revealable | listening |
| `dictation` | Hear and type: numbers, phone numbers, spelled-out letters | listening |
| `speak` | Repeat after the model. Speech recognition scores the attempt, with a self-check fallback | speaking |

**NPC memory.** Templates resolve per player: `{name}`, `{origin}` (with the correct Polish genitive, e.g. *z Azerbejdżanu*), `{age} {ageWord}` (*lat / lata / rok*), `{Pan}/{Pani}` and `{masc|fem}` forms by the player's grammatical gender. Choices can write to memory. Example: your Mission 3 coffee order is remembered, and Bartek offers „Jak zwykle kawę z mlekiem?” in Mission 10. Ola greets you by name, and Mrs Halina recognises you from the bus.

**Register.** Formal vs informal is a core skill. Answering an officer with „Cześć” is accepted but flagged and logged as a register mistake, and NPC reputation reflects it.

### 3.2 Vocabulary
- 174 Chapter 1 entries, each with Polish, type and gender, pronunciation guide, audio (TTS), English / Azerbaijani / Turkish translations, an example sentence with translation, and grammar notes or inflected forms.
- Any known Polish word in any dialogue line is tappable. Its word card shows gender (*ten / ta / to*), memory strength, and right/wrong counts, and lets you save the word.
- Notebook: search (diacritic-insensitive), filter by All / Saved / Due / Struggling and by topic.

### 3.3 Grammar
There are 9 A1 lessons, each unlocked by the mission that first needs it: formal vs informal, alphabet and pronunciation, accusative after *poproszę*, *być*, *mieć* and age, numbers 0–100, noun gender and adjective agreement, questions and negation, and present-tense verb patterns. Each lesson has key points, a cheat-sheet table with audio, and 6 exercises with explanations.

### 3.4 Answer checker
1. Normalise case and punctuation.
2. Exact match → correct.
3. Diacritics-only difference → accepted with a note about Polish letters.
4. Leading „ja” → accepted with a note that Polish drops pronouns.
5. **Mistake rules** (11 patterns) explain typical errors: unconjugated *mieć / być* / infinitives, missing accusative after *poproszę*, *z* + nominative country, „Jestem 30” for age, *lat / lata* agreement, dropped *się*, formal vs informal, *w → we Wrocławiu*, *dwa / dwie kawy*, and the instrumental after *jestem*.
6. Small typos on long answers are accepted, with the correct spelling shown.

### 3.5 Rewards and progression
- **XP and levels:** level = ⌊√(XP/60)⌋ + 1. Each level-up gives +25 coins. In “hard” difficulty XP is multiplied ×1.25.
- **Coins:** spent on hint tokens and streak freezes in the shop. Coins come from missions, scenes, challenges and badges.
- **Stars:** 1–3 per mission based on first-try accuracy (≥90% / ≥70%). Missions can be replayed for stars at reduced XP.
- **Reputation:** each NPC has a reputation score, raised by polite or fitting choices and by finishing scenes. Some badges depend on it (e.g. becoming a café regular).
- **Unlocks:** missions unlock in sequence and locations unlock with their first mission. Grammar lessons unlock with missions. Later-chapter locations are visible on the map but locked.
- **Daily challenges:** 3 per day, seeded from the date. **Weekly objectives:** 3 per ISO week. **Badges:** 19. **Streak:** consecutive active days, protected by streak freezes.

## 4. Adaptive learning system

| Signal | Stored as | Used for |
|---|---|---|
| Rolling accuracy (last 30 answers) | `recent[]` | Difficulty `easy / normal / hard` |
| Per-word right/wrong + Leitner box 1–6 | `words{}` | Spaced repetition (10 min → 1 d → 3 d → 7 d → 16 d → 35 d), “struggling” list |
| Mistake tags (decay on later correct answers) | `mistakes{}` | “Recurring mistakes” panel, links to the right lesson, Weak-spots drill |
| Skill accuracy: listening, reading, writing, speaking, grammar | `skills{}` | Progress dashboard |

**Effects of difficulty**
- *Easy:* hints shown automatically, number drills limited to 0–20, review favours recognition.
- *Normal:* the default mix.
- *Hard:* translations switch to tap-to-reveal (in adaptive mode), reviews favour typing (recall), numbers go up to 999, and XP ×1.25.

The final challenge always hides translations and is mostly typed.

## 5. Curriculum: Chapter 1 “Witaj w Polsce” (A1)

| # | Mission | Place | Communicative goals | Grammar focus |
|---|---|---|---|---|
| 1 | Przylot | Airport | Formal greeting, handing over documents, origin, asking where | Pan/Pani vs ty |
| 2 | Zameldowanie | Hostel | Name, spelling with letter names, room number, Wi-Fi password | Alphabet & pronunciation |
| 3 | Pierwsza kawa | Café | Ordering, milk/no milk, price, card/cash | Accusative -a → -ę |
| 4 | Sąsiedzi | Hostel | Formal vs informal introductions, “How are you?” | Pan/Pani vs ty |
| 5 | Zapisy | Language school | Age, origin, phone number, languages | *mieć* & age, numbers |
| 6 | Rynek | Market Square | *Co to jest?*, *Gdzie jest…?*, directions, dwarfs | Gender & agreement |
| 7 | Zakupy | Corner shop | *Czy jest…?*, *nie ma*, paying | Questions & negation |
| 8 | Pierwsza lekcja | Language school | *Nie rozumiem*, *Proszę powtórzyć*, *Jak się mówi…?* | Present-tense patterns |
| 9 | Karta SIM | Phone shop | *Czy mówi Pan…?*, 9-digit numbers | Numbers |
| 10 | Nowi znajomi | Café | *on/ona jest*, conjugated verbs, ordering for a group | *być* |
| 11 | Wieczór na wyspie | Słodowa Island | Exchanging numbers, *Dobranoc / Do zobaczenia* | Numbers |
| 12 | Impreza powitalna (final) | School | Everything: formal talk, number quiz, spelling game, full self-introduction | Review |

**Totals:** 12 missions · 31 dialogue scenes · 118 in-dialogue exercises · 54 grammar exercises · 174 words and expressions · 9 grammar lessons · 6 practice drills.

## 6. Interface

| Screen | Purpose |
|---|---|
| Main menu | Wrocław skyline poster, Continue / New game |
| Setup | Name, grammatical gender, age, origin, support language, look |
| Interactive city map | SVG map of Wrocław (Odra, islands, old-town moat) with location pins. Pins show open, new mission or locked (later chapter). A side panel shows the next mission, due reviews and today's challenges |
| Mission dashboard | All missions with art, goals, stars and status. Future chapters are listed |
| Briefing | Scene art, story, goals, conversation list, rewards, linked grammar lesson |
| Dialogue | Illustrated location header, NPC card, chat log, action area, scene progress |
| Vocabulary notebook | Search, filters, topics, gender tags, memory dots, audio, save |
| Grammar | Lesson cards (locked or unlocked, mistake warnings), lesson pages with tables and practice |
| Listen & speak | Audio check, review, weak spots, listening, number dictation, letter names, repeat-after-me |
| Achievements & rewards | Daily and weekly challenges with claim buttons, badges, shop |
| Progress dashboard | Level, A1 %, KPIs, skill bars, 14-day activity, recurring mistakes, memory-strength histogram |
| Profile | Profile editing, settings (translations, audio, speed, voice, SFX), relationships, export / import / reset |

**Visual direction:** a white ground with ink text, cobalt blue (city transport) as the dominant colour, tram red as the accent, and Old Town facade pastels in the illustrations. All art is generated SVG: stepped-gable townhouses, the gothic town hall, location interiors and 14 character portraits. The game supports light and dark themes and is responsive, with a sidebar on desktop and a bottom tab bar on phones.

**Controls:** mouse/touch everywhere; keyboard `1–4` to choose, `Enter` to check or continue, `Esc` to close dialogs, `Tab` to move focus with visible focus rings; map pins are focusable.

## 7. Technical architecture

```
index.html
css/style.css
js/core/   util · storage · state · audio · checker · srs · rewards      (systems, no DOM rendering)
js/data/   vocab · grammar · world · missions                             (pure content)
js/ui/     art · exercise · dialogue · screens · app                      (rendering & interaction)
```

- **One namespace** (`window.PQ`). Plain scripts in dependency order, so it runs from `file://` with no server, bundler or modules.
- **State** (`PQ.G`) is a single serialisable object, saved to `localStorage` after every answer. It is versioned with a `migrate()` hook. If storage is blocked it falls back to memory and warns the player. Export/import uses a portable code.
- **Event bus** (`PQ.G.Bus`) emits `reward`, `levelup`, `badge` and `answer` events for UI feedback.
- **Exercise engine** (`PQ.Ex.mount`) is shared by dialogues, grammar, reviews and drills. Every exercise is plain data.
- **Content as data:** adding a mission means adding an object to `missions.js` using the helpers `N R W C O T B L D S`. Adding words means calling `v()` in `vocab.js`. No engine changes are needed.
- **Graceful degradation:** without TTS, audio buttons show text and listening tasks show the written line. Without speech recognition, speaking uses a self-check. Without a Polish voice, the player sees a notice and gets pronunciation guides. A global error handler catches errors, and each screen render is wrapped in try/catch.

## 8. Quality checks performed
- An automated headless-Chromium playthrough completed all 12 missions and 31 scenes, plus every screen, a grammar session, the word card, the location panel and the mobile layout (390 px), with zero runtime errors.
- A content validator checks that every referenced word and lesson exists, that every choice has a correct option, that every NPC template resolves, and that every model answer passes its own checker.
- Checker unit cases cover the key beginner mistakes listed in §3.4.
