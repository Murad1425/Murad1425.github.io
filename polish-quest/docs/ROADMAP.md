# Polish Quest — Roadmap (A1 → B2)

Each chapter follows the Chapter 1 template: about 10–12 missions, 25–35 scenes, 120–200 new words, 6–10 grammar lessons, and a final challenge. New locations already appear, locked, on the map.

## Chapter 2 — Pierwsze dni we Wrocławiu (A1+)
**Locations:** Dworzec Główny (main station), tram stop at Plac Grunwaldzki, ticket machines
- Missions: buy a tram ticket (ulgowy / normalny), use the URBANCARD app vs a machine, ask for directions with landmarks, understand transport announcements, a ticket inspection, a delayed train and asking at the info desk, a day trip to Sobótka.
- Grammar: locative after *w / na* (*na dworcu, w tramwaju*), verbs of motion *iść / jechać*, time and the 24-hour clock, ordinal numbers.
- New mechanic: **announcement listening.** Station announcements at natural speed with background noise; replays cost a little.

## Chapter 3 — Codzienne życie (A2)
**Locations:** Hala Targowa, shopping centre, restaurant
- Missions: weekly shopping with weights and quantities (*pół kilo, dwa kilogramy*), the market stall haggle, ordering a full meal, complaining about a wrong dish, describing your daily routine, returning an item.
- Grammar: genitive plural with numbers (*pięć jabłek*), reflexive verbs for routines, *lubić* + accusative, adverbs of frequency.
- New mechanic: **budget.** In-game złoty wallet; shopping missions have a budget, and coins buy cosmetic items for your flat.

## Chapter 4 — Życie towarzyskie (A2)
**Locations:** Ostrów Tumski, flats of friends, a bar
- Missions: hobbies, making and moving plans, a phone call (audio only, no text), a birthday (*Sto lat!*), name days, a lamplighter walk on Ostrów Tumski.
- Grammar: past tense (*byłem / byłam*, *-łem / -łam* by gender), future with *będę*, the instrumental with *z* (*z przyjaciółmi*).
- New mechanic: **relationship arcs.** NPC reputation unlocks personal side-quests (Ola's exam, Diego's flat hunt).

## Chapter 5 — Praca i nauka (A2+ / B1)
**Locations:** University, office, co-working space
- Missions: a job interview, describing your experience (past tense + instrumental), workplace instructions, emails (formal templates), a team meeting, a university office.
- Grammar: aspect (*robić / zrobić*), conditional (*chciałbym*), formal written register.
- New mechanic: **writing tasks** checked by a rubric (structure, register, key phrases) with model answers.

## Chapter 6 — Samodzielne życie (B1)
**Locations:** Urząd (residence / PESEL office), clinic, pharmacy, rented flat
- Missions: rent a flat (contract terms, deposit), pay bills, register your address, book a doctor via phone, describe symptoms, a pharmacy, a broken boiler and the landlord.
- Grammar: dative (*Boli mnie…*, *dać komuś*), imperative, *trzeba / można / należy*.
- New mechanic: **paperwork.** Fill in realistic (clearly fictional) forms with dropdowns and free text.

## Chapter 7 — Płynnie po polsku (B2)
**Locations:** the whole city, plus media (radio, news)
- Missions: give opinions, argue politely, explain a problem at length, a radio interview, a debate at a meetup, helping a newer newcomer.
- Grammar: participles, the full case system review, aspect in narration, idioms and colloquial Polish.
- New mechanic: **open conversation.** Optional free-form chat with an NPC through a user-supplied LLM key (off by default, since the core game must stay free of paid APIs), graded against mission goals.

## Cross-cutting improvements
| Area | Next step |
|---|---|
| Audio | Optional recorded native audio packs (MP3 per line, generated filenames from line IDs); slow / normal speed toggle per line |
| Speaking | Phoneme-level feedback for sz / cz / rz / ś / ć using recognition alternatives |
| Expert replays | Replay finished missions with every choice turned into typing and all translations hidden |
| Support languages | Full Azerbaijani and Turkish translations of dialogue lines and explanations (Chapter 1 currently has them for vocabulary) |
| Accessibility | Screen-reader pass on the map, captions for all audio, high-contrast theme |
| Sync | Optional account / cloud save; the export code works today |
| Content tooling | A JSON schema + validator CLI for writers; a dialogue preview page |
| Analytics (local) | Forgetting-curve tuning per learner (SM-2 ease factors instead of fixed Leitner intervals) |
