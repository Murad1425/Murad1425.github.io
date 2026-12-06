/* Polish Quest — A1 grammar lessons for Chapter 1. Short, practical, each with exercises.
   `after` = the mission that unlocks the lesson. `tag` links the lesson to mistake tracking. */
(function () {
  'use strict';
  const PQ = window.PQ;
  const ch = (q, options, x) => Object.assign({ kind: 'choice', prompt: q, options, skill: 'grammar' }, x || {});
  const ty = (q, answers, x) => Object.assign({ kind: 'type', prompt: q, answers, skill: 'grammar' }, x || {});
  const o = (pl, ok, fb) => ({ pl, ok: !!ok, fb: fb || '' });

  const lessons = [
    {
      id: 'g2', title: 'Pan, Pani czy ty?', en: 'Formal vs informal “you”', after: 'm1', tag: 'formalność',
      intro: 'Polish has two ways to say “you”. Use <b>Pan</b> (to a man) or <b>Pani</b> (to a woman) with officials, shop staff, older people and anyone you don\'t know. Use <b>ty</b> with friends, classmates, children and people who already use „ty” with you.',
      points: [
        'Formal „you” takes the <b>he / she</b> form of the verb: <i>Jak się Pan nazywa?</i> <i>Skąd Pani jest?</i>',
        'Informal „you” has its own ending: <i>Jak się nazywasz?</i> <i>Skąd jesteś?</i>',
        'Greetings follow the same rule: <b>Dzień dobry / Do widzenia</b> (formal) vs <b>Cześć / Hej / Pa</b> (informal).',
        'When unsure, start formal. A Pole will often suggest switching: <i>Mówmy sobie po imieniu!</i> — Let\'s use first names!'
      ],
      table: { head: ['', 'Formal (Pan / Pani)', 'Informal (ty)'], rows: [
        ['Hello', 'Dzień dobry', 'Cześć / Hej'], ['Goodbye', 'Do widzenia', 'Cześć / Pa / Do zobaczenia'],
        ['What\'s your name?', 'Jak się Pan / Pani nazywa?', 'Jak masz na imię?'], ['Where are you from?', 'Skąd Pan / Pani jest?', 'Skąd jesteś?'],
        ['How are you?', 'Jak się Pan / Pani ma?', 'Jak się masz?'], ['And you?', 'A Pan? / A Pani?', 'A ty?']
      ] },
      ex: [
        ch('You meet a police officer. Which greeting?', [o('Dzień dobry.', 1), o('Cześć!', 0, 'Too informal for an officer.'), o('Pa!', 0, '„Pa” means bye — and it\'s very informal.')]),
        ch('Ask your classmate Diego where he is from.', [o('Skąd jesteś?', 1), o('Skąd Pan jest?', 0, 'Formal — too stiff for a classmate.'), o('Skąd jestem?', 0, 'That means „Where am I from?”')]),
        ch('Ask a woman at the bank what her name is.', [o('Jak się Pani nazywa?', 1), o('Jak się nazywasz?', 0, 'Informal. At the bank use Pani.'), o('Jak się Pan nazywa?', 0, '„Pan” is for a man.')]),
        ch('Mrs Halina asks „Jak się Pan ma?”. Return the question politely.', [o('A Pani?', 1), o('A ty?', 0, 'Informal — not for Mrs Halina.'), o('A Pan?', 0, 'She is a woman: „A Pani?”')]),
        ty('Write the formal goodbye.', ['Do widzenia'], { hint: 'Do w…' }),
        ty('Write the informal “How are you?”', ['Jak się masz'], { hint: 'Jak się m…' })
      ]
    },
    {
      id: 'g1', title: 'Alfabet i wymowa', en: 'Alphabet & pronunciation', after: 'm2', tag: 'alfabet',
      intro: 'Polish is written almost exactly as it is spoken. Learn a handful of special letters and letter pairs, and you can read anything aloud. Stress is almost always on the <b>second-to-last</b> syllable: <i>Wro-cła-wiu</i>, <i>dzię-ku-ję</i>.',
      points: [
        '<b>w</b> sounds like English v; <b>ł</b> sounds like English w: <i>Wrocław</i> ≈ “VROTS-wahf”.',
        '<b>sz</b> = sh, <b>cz</b> = ch, <b>rz</b> and <b>ż</b> = the s in “pleasure”.',
        '<b>ś, ć, ź, ń</b> are soft (tongue toward the palate). Before a vowel they are written <b>si, ci, zi, ni</b>: <i>siedem, cześć</i>.',
        '<b>ą</b> and <b>ę</b> are nasal vowels (like French „on”, „in”). Final <b>-ę</b> is usually pronounced like plain <i>e</i>: <i>dziękuję</i>.',
        'Letter names you\'ll hear when spelling: a, be, ce, de, e, ef, gie, ha, i, jot, ka, el, <b>eł</b>, em, en, o, pe, er, es, te, u, <b>wu</b>, igrek (y), zet.'
      ],
      table: { say: 2, head: ['Letter(s)', 'Sounds like', 'Example'], rows: [
        ['w', 'v in “van”', 'woda'], ['ł', 'w in “water”', 'Wrocław'], ['ó / u', 'oo in “book”', 'mówię'],
        ['y', 'i in “bit”', 'tramwaj ty'], ['j', 'y in “yes”', 'jestem'], ['c', 'ts in “cats”', 'centrum'],
        ['ch / h', 'h in “hello” (raspier)', 'chleb'], ['sz', 'sh in “shop”', 'paszport'], ['cz', 'ch in “chair”', 'cześć'],
        ['rz / ż', 's in “pleasure”', 'rzeka żaba'], ['ś / si', 'soft sh', 'świetnie'], ['ć / ci', 'soft ch', 'cześć'],
        ['dz / dź / dż', 'ds / soft j / j', 'dzień dobry'], ['ą', 'nasal on', 'są'], ['ę', 'nasal en', 'dziękuję'], ['ń / ni', 'ny in “canyon”', 'nie']
      ] },
      ex: [
        ch('How is „w” pronounced in „woda”?', [o('like English v', 1), o('like English w', 0, 'That is „ł”.'), o('like English u', 0)]),
        ch('Which letter sounds like English w?', [o('ł', 1), o('w', 0, '„w” sounds like v.'), o('l', 0, '„l” is a normal l.')]),
        ch('„cz” in „cześć” sounds like…', [o('ch in chair', 1), o('ts in cats', 0, 'That is „c”.'), o('sh in shop', 0, 'That is „sz”.')]),
        ch('Where is the stress in „dziękuję”?', [o('dzię-KU-ję', 1), o('DZIĘ-ku-ję', 0, 'Polish stresses the second-to-last syllable.'), o('dzię-ku-JĘ', 0, 'Not the last — the second-to-last.')]),
        ch('Which letter is called „eł”?', [o('Ł', 1), o('L', 0, '„L” is called „el”.'), o('E', 0)]),
        ty('Spell “W-R-O-C-Ł-A-W” as one word.', ['Wrocław'], { hint: 'Wroc…' })
      ]
    },
    {
      id: 'g6', title: 'Poproszę… — biernik', en: 'Ordering: the accusative case', after: 'm3', tag: 'biernik',
      intro: 'Polish nouns change their endings depending on their job in the sentence. When something is the object of „poproszę” (I\'d like), „mam” (I have) or „lubię” (I like), it takes the <b>accusative</b> (biernik).',
      points: [
        '<b>Feminine</b> nouns in -a change to <b>-ę</b>: kawa → <b>kawę</b>, woda → <b>wodę</b>, herbata → <b>herbatę</b>, karta → <b>kartę</b>.',
        '<b>Masculine things</b> (not people or animals) don\'t change: <i>Poproszę chleb, ser, paszport.</i>',
        '<b>Neuter</b> nouns don\'t change: <i>Poproszę mleko, ciastko, jabłko.</i>',
        'Adjectives follow: <i>Poproszę czarną kawę</i> (black coffee), <i>gazowaną wodę</i>.'
      ],
      table: { say: 2, head: ['Dictionary form', 'Gender', 'After „poproszę”'], rows: [
        ['kawa', 'feminine', 'kawę'], ['herbata', 'feminine', 'herbatę'], ['woda', 'feminine', 'wodę'], ['bułka', 'feminine', 'bułkę'],
        ['chleb', 'masculine', 'chleb'], ['ser', 'masculine', 'ser'], ['mleko', 'neuter', 'mleko'], ['ciastko', 'neuter', 'ciastko']
      ] },
      ex: [
        ch('Poproszę ___ (kawa).', [o('kawę', 1), o('kawa', 0, 'Feminine -a → -ę after „poproszę”.'), o('kawy', 0, '„kawy” is plural or genitive.')]),
        ch('Poproszę ___ (chleb).', [o('chleb', 1), o('chlebę', 0, 'Masculine nouns for things don\'t change.'), o('chleba', 0, 'That\'s genitive (nie ma chleba).')]),
        ch('Poproszę ___ (mleko).', [o('mleko', 1), o('mlekę', 0, 'Neuter nouns don\'t change in the accusative.'), o('mleka', 0)]),
        ty('Poproszę ___ (herbata).', ['herbatę'], { hint: 'herbat…' }),
        ty('Poproszę ___ (woda).', ['wodę'], { hint: 'wod…' }),
        ty('Order a SIM card: “Poproszę ___ SIM.” (karta)', ['kartę'], { hint: 'kart…' })
      ]
    },
    {
      id: 'g3', title: 'Być — to be', en: 'The verb „być” and pronouns', after: 'm4', tag: 'być',
      intro: '„Być” is the most important irregular verb. Because the ending shows who is speaking, Polish usually <b>drops the pronoun</b>: <i>Jestem z Turcji</i> instead of <i>Ja jestem z Turcji</i>.',
      points: [
        'Pronouns: ja (I), ty (you), on / ona / ono (he / she / it), my (we), wy (you all), oni / one (they).',
        'Formal Pan / Pani use the he / she form: <i>Pan jest</i>, <i>Pani jest</i>.',
        '„jest” also means “there is”: <i>Czy jest chleb?</i>',
        'Profession after „być” uses the instrumental: <i>Jestem studentem / studentką.</i>'
      ],
      table: { say: 1, head: ['Pronoun', 'być', 'Example'], rows: [
        ['ja', 'jestem', 'Jestem z Polski.'], ['ty', 'jesteś', 'Skąd jesteś?'], ['on / ona / Pan / Pani', 'jest', 'Ona jest z Gruzji.'],
        ['my', 'jesteśmy', 'Jesteśmy w szkole.'], ['wy', 'jesteście', 'Gdzie jesteście?'], ['oni / one', 'są', 'Oni są z Hiszpanii.']
      ] },
      ex: [
        ch('Ja ___ z Turcji.', [o('jestem', 1), o('jest', 0, '„jest” = he / she is.'), o('jesteś', 0, '„jesteś” = you are.')]),
        ch('Skąd ty ___?', [o('jesteś', 1), o('jestem', 0), o('są', 0)]),
        ch('Diego i Mariam ___ w szkole.', [o('są', 1, ''), o('jest', 0, 'Two people → „są”.'), o('jesteśmy', 0, '„jesteśmy” = we are.')]),
        ch('Pani Monika ___ nauczycielką.', [o('jest', 1), o('jesteś', 0, 'Formal Pani uses the 3rd person: jest.'), o('jestem', 0)]),
        ty('“We are in Wrocław.” — ___ we Wrocławiu.', ['Jesteśmy'], { hint: 'Jesteś…' }),
        ty('“I am a student.” (male: studentem / female: studentką)', ['Jestem studentem', 'Jestem studentką'], { hint: 'Jestem student…' })
      ]
    },
    {
      id: 'g4', title: 'Mieć — to have', en: 'The verb „mieć” and your age', after: 'm5', tag: 'mieć',
      intro: '„Mieć” means to have. Polish also uses it for <b>age</b>: <i>Mam 30 lat</i> — literally “I have 30 years”. The verb always changes with the subject — never say „ja mieć”.',
      points: [
        'mam, masz, ma, mamy, macie, mają.',
        'Age: 1 → <b>rok</b>; 2–4, 22–24, 32–34… → <b>lata</b>; everything else → <b>lat</b>: <i>Mam 25 lat, Mam 23 lata.</i>',
        '„Mam na imię…” — literally “I have as a name…”.',
        'Negation: <i>Nie mam</i> + genitive: <i>Nie mam czasu</i> (I have no time).'
      ],
      table: { say: 1, head: ['Pronoun', 'mieć', 'Example'], rows: [
        ['ja', 'mam', 'Mam pokój numer dwanaście.'], ['ty', 'masz', 'Masz telefon?'], ['on / ona / Pan / Pani', 'ma', 'Czy ma Pan rezerwację?'],
        ['my', 'mamy', 'Mamy dobre ciastka.'], ['wy', 'macie', 'Macie pytania?'], ['oni / one', 'mają', 'Oni mają lekcję.']
      ] },
      ex: [
        ch('Ja mieć samochód. → Correct it:', [o('Mam samochód.', 1, 'Ja mam = I have. The pronoun is usually dropped.'), o('Ja mieć samochód.', 0, 'mieć is the infinitive.'), o('Jestem samochód.', 0, 'That means “I am a car”!')]),
        ch('Ile ___ lat? (asking a friend)', [o('masz', 1), o('mam', 0, '„mam” = I have.'), o('ma', 0, '„ma” — for Pan / Pani or he / she.')]),
        ch('Mam 23 ___.', [o('lata', 1), o('lat', 0, '2–4 (and 22–24…) take „lata”.'), o('rok', 0, '„rok” is only for 1.')]),
        ch('Mam 35 ___.', [o('lat', 1), o('lata', 0, '5 at the end → „lat”.'), o('roku', 0)]),
        ty('“I am 30.” (use digits or words)', ['Mam 30 lat', 'Mam trzydzieści lat'], { hint: 'Mam … lat' }),
        ty('“Do you have a phone?” (informal) — ___ telefon?', ['Masz telefon', 'Masz'], { hint: 'M…' })
      ]
    },
    {
      id: 'g8', title: 'Liczby 0–100', en: 'Numbers 0–100', after: 'm5', tag: 'liczby',
      intro: 'You need numbers for prices, rooms, buses and phone numbers from day one. Learn 0–20 by heart; after that, numbers are built like English: <i>dwadzieścia jeden</i> = 21.',
      points: [
        '11–19 end in <b>-naście</b>: jedenaście, dwanaście… dziewiętnaście.',
        'Tens: dwadzieścia (20), trzydzieści (30), czterdzieści (40), then <b>-dziesiąt</b>: pięćdziesiąt (50) … dziewięćdziesiąt (90). 100 = sto.',
        'Hundreds: sto, dwieście, trzysta, czterysta, pięćset, sześćset…',
        '2 with feminine nouns is <b>dwie</b>: dwie kawy. Money: 1 złoty, 2–4 złote, 5+ złotych.',
        'Phone numbers are read digit by digit or in groups: 501 = „pięćset jeden”.'
      ],
      table: { say: 1, head: ['Number', 'Polish', '…teen / ten'], rows: [
        ['1', 'jeden', 'jedenaście (11)'], ['2', 'dwa', 'dwanaście (12) · dwadzieścia (20)'], ['3', 'trzy', 'trzynaście (13) · trzydzieści (30)'],
        ['4', 'cztery', 'czternaście (14) · czterdzieści (40)'], ['5', 'pięć', 'piętnaście (15) · pięćdziesiąt (50)'], ['6', 'sześć', 'szesnaście (16) · sześćdziesiąt (60)'],
        ['7', 'siedem', 'siedemnaście (17) · siedemdziesiąt (70)'], ['8', 'osiem', 'osiemnaście (18) · osiemdziesiąt (80)'], ['9', 'dziewięć', 'dziewiętnaście (19) · dziewięćdziesiąt (90)'], ['10', 'dziesięć', 'sto (100)']
      ] },
      ex: [
        ch('„dwanaście” =', [o('12', 1), o('2', 0), o('20', 0, '20 = dwadzieścia.')]),
        ch('„czterdzieści pięć” =', [o('45', 1), o('54', 0), o('14', 0)]),
        ch('Which is 50?', [o('pięćdziesiąt', 1), o('piętnaście', 0, '15'), o('pięćset', 0, '500')]),
        ch('Pięć ___ (zloty)', [o('złotych', 1), o('złote', 0, '2–4 take „złote”.'), o('złoty', 0, 'Only 1 złoty.')]),
        ty('Write 7 in Polish.', ['siedem'], { hint: 's…' }),
        ty('Write 20 in Polish.', ['dwadzieścia'], { hint: 'dwa…' })
      ]
    },
    {
      id: 'g5', title: 'Rodzaj: on, ona, ono', en: 'Gender of nouns & adjectives', after: 'm6', tag: 'rodzaj',
      intro: 'Every Polish noun is masculine, feminine or neuter. You can usually tell from the ending — and adjectives must match the noun.',
      points: [
        '<b>Masculine</b> — ends in a consonant: ratusz, chleb, krasnal, telefon. Adjective: <b>-y / -i</b> (nowy, duży).',
        '<b>Feminine</b> — ends in <b>-a</b>: kawa, ulica, szkoła. Adjective: <b>-a</b> (nowa, duża).',
        '<b>Neuter</b> — ends in <b>-o, -e, -ę</b>: miasto, mleko, imię. Adjective: <b>-e</b> (nowe, duże).',
        '“This”: <b>ten</b> (m), <b>ta</b> (f), <b>to</b> (n). Exceptions exist (pan, kolega are masculine) — the vocabulary notebook shows the gender of every noun.'
      ],
      table: { head: ['Gender', 'Example noun', 'Adjective', '“this”'], rows: [
        ['masculine', 'ratusz', 'stary ratusz', 'ten ratusz'], ['feminine', 'ulica', 'ładna ulica', 'ta ulica'], ['neuter', 'miasto', 'duże miasto', 'to miasto']
      ] },
      ex: [
        ch('Gender of „szkoła”?', [o('feminine', 1), o('masculine', 0), o('neuter', 0)]),
        ch('Gender of „miasto”?', [o('neuter', 1), o('feminine', 0, 'It ends in -o → neuter.'), o('masculine', 0)]),
        ch('___ krasnal', [o('ten', 1), o('ta', 0, 'krasnal ends in a consonant → masculine.'), o('to', 0)]),
        ch('Kawa jest ___.', [o('dobra', 1), o('dobry', 0, 'kawa is feminine → dobra.'), o('dobre', 0)]),
        ch('Miasto jest ___.', [o('duże', 1), o('duży', 0), o('duża', 0)]),
        ty('“The town hall is old.” — Ratusz jest ___.', ['stary'], { hint: 'star…' })
      ]
    },
    {
      id: 'g7', title: 'Pytania i przeczenia', en: 'Questions & negation', after: 'm7', tag: 'pytania',
      intro: 'Yes/no questions start with <b>czy</b> (or just rising intonation). Negation is simple: put <b>nie</b> right before the verb.',
      points: [
        '<i>Czy jest mleko?</i> — Is there milk? <i>Czy mówi Pan po angielsku?</i> — Do you speak English?',
        'Question words: co (what), kto (who), gdzie (where), skąd (from where), jak (how), ile (how much), kiedy (when).',
        '<i>Nie rozumiem. Nie wiem. Nie mówię po polsku.</i>',
        '„There is no…” = <b>nie ma</b> + genitive: <i>Nie ma mleka. Nie ma problemu.</i>'
      ],
      table: { say: 1, head: ['Question word', 'Polish', 'Example'], rows: [
        ['what', 'co', 'Co to jest?'], ['who', 'kto', 'Kto to jest?'], ['where', 'gdzie', 'Gdzie jest przystanek?'], ['from where', 'skąd', 'Skąd jesteś?'],
        ['how', 'jak', 'Jak się masz?'], ['how much', 'ile', 'Ile płacę?'], ['when', 'kiedy', 'Kiedy jest lekcja?']
      ] },
      ex: [
        ch('___ mówi Pan po angielsku?', [o('Czy', 1), o('Co', 0, '„Co” = what.'), o('Gdzie', 0)]),
        ch('___ jest przystanek?', [o('Gdzie', 1), o('Kto', 0), o('Ile', 0)]),
        ch('„I don\'t understand.”', [o('Nie rozumiem.', 1), o('Rozumiem nie.', 0, '„nie” goes before the verb.'), o('Nie wiem.', 0, 'That means „I don\'t know”.')]),
        ch('„There is no milk.”', [o('Nie ma mleka.', 1), o('Nie jest mleko.', 0, 'Use „nie ma” + genitive.'), o('Mleko nie.', 0)]),
        ty('Ask “What is this?”', ['Co to jest'], { hint: 'Co…' }),
        ty('“I don\'t speak Polish.” — ___ mówię po polsku.', ['Nie'], { hint: 'N…' })
      ]
    },
    {
      id: 'g9', title: 'Czasowniki: teraz', en: 'Present-tense verb patterns', after: 'm8', tag: 'koniugacja',
      intro: 'Polish verbs change their ending for each person. A1 verbs follow three main patterns — learn the “I” and “you” forms and you can guess the rest.',
      points: [
        '<b>-m / -sz</b>: mieszkać → mieszka<b>m</b>, mieszka<b>sz</b>; rozumieć → rozumie<b>m</b>, rozumie<b>sz</b>.',
        '<b>-ę / -isz</b>: mówić → mówi<b>ę</b>, mówi<b>sz</b>.',
        '<b>-uję / -ujesz</b> (verbs in -ować): pracować → prac<b>uję</b>, prac<b>ujesz</b>; studiować → studi<b>uję</b>.',
        'Never use the dictionary form (-ć) for “I …”: not „ja pracować” but <i>pracuję</i>.'
      ],
      table: { say: 1, head: ['Pattern', 'ja (I)', 'ty (you)', 'on / ona / Pan / Pani'], rows: [
        ['mieszkać', 'mieszkam', 'mieszkasz', 'mieszka'], ['rozumieć', 'rozumiem', 'rozumiesz', 'rozumie'], ['mówić', 'mówię', 'mówisz', 'mówi'],
        ['pracować', 'pracuję', 'pracujesz', 'pracuje'], ['studiować', 'studiuję', 'studiujesz', 'studiuje']
      ] },
      ex: [
        ch('Ja ___ we Wrocławiu. (mieszkać)', [o('mieszkam', 1), o('mieszkać', 0, 'Infinitive — conjugate it!'), o('mieszka', 0, 'That is he / she.')]),
        ch('Ty ___ po polsku? (mówić)', [o('mówisz', 1), o('mówię', 0, '„mówię” = I speak.'), o('mówi', 0)]),
        ch('Ja ___ w biurze. (pracować)', [o('pracuję', 1), o('pracuje', 0, 'Without the tail on ę it means he / she works.'), o('pracować', 0)]),
        ch('Czy Pan ___? (rozumieć)', [o('rozumie', 1), o('rozumiesz', 0, 'Formal Pan uses the he / she form.'), o('rozumiem', 0)]),
        ty('“I understand.”', ['Rozumiem'], { hint: 'Rozum…' }),
        ty('“I study.” (studiować)', ['Studiuję'], { hint: 'Studi…' })
      ]
    }
  ];

  PQ.Grammar = { lessons, byId: lessons.reduce((m, l) => (m[l.id] = l, m), {}), byTag: lessons.reduce((m, l) => (m[l.tag] = l, m), {}) };
})();
