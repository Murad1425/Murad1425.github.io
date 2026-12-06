/* Polish Quest — Chapter 1 „Witaj w Polsce” (Welcome to Poland): 12 missions, 31 dialogue scenes.
   Template tokens: {name} {origin} {originEn} {age} {ageWord} {ageWords} {Pan} {Pana} {PanaG} {coffee}
   and {masculine|feminine} choices — resolved per player by PQ.G.tpl(). */
(function () {
  'use strict';
  const PQ = window.PQ;

  /* ---- authoring helpers ---- */
  const N = (pl, en, who) => ({ k: 'npc', pl, en, who });
  const R = (text) => ({ k: 'narr', text });
  const W = (...ids) => ({ k: 'learn', ids });
  const O = (pl, en, ok, fb, x) => Object.assign({ pl, en, ok, fb }, x || {});
  const C = (options, x) => ({ k: 'ex', ex: Object.assign({ kind: 'choice', options, skill: 'reading' }, x || {}) });
  const T = (prompt, answers, x) => ({ k: 'ex', ex: Object.assign({ kind: 'type', prompt, answers, skill: 'writing' }, x || {}) });
  const B = (prompt, answer, extra, x) => ({ k: 'ex', ex: Object.assign({ kind: 'build', prompt, answer, extra: extra || [], skill: 'writing' }, x || {}) });
  const L = (audio, prompt, options, x) => ({ k: 'ex', ex: Object.assign({ kind: 'listen', audio, prompt, options, skill: 'listening' }, x || {}) });
  const D = (audio, prompt, answers, x) => ({ k: 'ex', ex: Object.assign({ kind: 'dictation', audio, prompt, answers, skill: 'listening' }, x || {}) });
  const S = (target, en, x) => ({ k: 'ex', ex: Object.assign({ kind: 'speak', target, en, skill: 'speaking' }, x || {}) });
  const t = (txt, ok, x) => Object.assign({ t: txt, ok: !!ok }, x || {});

  const REG_HI = 'Informal: friends and classmates. With an official, use „Dzień dobry”.';

  const list = [
    /* ============================== M1 ============================== */
    {
      id: 'm1', title: 'Przylot', en: 'Arrival', loc: 'lotnisko', grammar: 'g2',
      brief: 'You land at Wrocław Airport. Get through passport control, find the bus to the centre and survive your first small talk.',
      goals: ['Greet formally', 'Hand over documents', 'Say where you are from', 'Ask where something is'],
      words: ['dzien_dobry', 'paszport', 'prosze', 'dziekuje', 'skad', 'jestem_z', 'do_widzenia', 'witamy', 'przepraszam', 'gdzie', 'autobus', 'centrum', 'tu', 'prosto', 'nastepny', 'przystanek', 'lotnisko'],
      reward: { xp: 60, coins: 20 },
      scenes: [
        { id: 'a', title: 'Kontrola paszportowa', en: 'Passport control', npc: 'tomasz', steps: [
          R('The queue moves. The border guard looks up from his desk.'),
          N('Dzień dobry.', 'Hello.'),
          C([O('Dzień dobry.', 'Hello.', true, '„Dzień dobry” is the safe formal greeting from morning until evening.'),
             O('Cześć!', 'Hi!', 'meh', REG_HI),
             O('Dobranoc.', 'Good night.', false, '„Dobranoc” is only for leaving late at night or going to sleep.')], { words: ['dzien_dobry'] }),
          N('Paszport, proszę.', 'Passport, please.'),
          W('paszport', 'prosze'),
          C([O('Proszę.', 'Here you are.', true, '„Proszę” also means „here you are” when you hand something over.'),
             O('Dziękuję.', 'Thank you.', false, '„Dziękuję” = thank you. When you give something, say „Proszę”.'),
             O('Przepraszam.', 'Sorry.', false, '„Przepraszam” = excuse me / sorry. Handing something over: „Proszę”.')], { words: ['prosze'] }),
          N('Skąd {Pan} jest?', 'Where are you from?'),
          W('skad', 'jestem_z'),
          B('Answer: “I am from {originEn}.”', 'Jestem {origin}', ['mam', 'jest'], { words: ['jestem_z'], tags: ['dopełniacz'] }),
          N('Cel wizyty? Praca, nauka, turystyka?', 'Purpose of your visit? Work, study, tourism?'),
          C([O('Praca i nauka.', 'Work and study.', true, '„praca” (work) and „nauka” (study) — both feminine nouns ending in -a.'),
             O('Turystyka.', 'Tourism.', true, 'Short answers are perfectly fine at the border.'),
             O('Nie rozumiem.', 'I don\'t understand.', 'meh', 'Honest! „Cel wizyty” = purpose of the visit. Next time you can answer „Praca” or „Nauka”.')]),
          N('Witamy w Polsce! Do widzenia.', 'Welcome to Poland! Goodbye.'),
          C([O('Dziękuję. Do widzenia!', 'Thank you. Goodbye!', true, '„Do widzenia” — the formal goodbye.', { rep: 1 }),
             O('Cześć!', 'Bye!', 'meh', '„Cześć” works as „bye” with friends, not with a border guard.'),
             O('Dzień dobry!', 'Hello!', false, '„Dzień dobry” is a greeting. To say goodbye: „Do widzenia”.')], { words: ['do_widzenia'] })
        ] },
        { id: 'b', title: 'Informacja', en: 'Information desk', npc: 'ewa', steps: [
          R('You need to get to the city centre. There is an information desk by the exit.'),
          N('Dzień dobry, w czym mogę pomóc?', 'Hello, how can I help?'),
          T('Politely start your question: “Excuse me…”', ['Przepraszam'], { hint: 'P r z e …', words: ['przepraszam'] }),
          W('gdzie', 'autobus', 'centrum'),
          B('Ask: “Where is the bus to the centre?”', 'Gdzie jest autobus do centrum', ['co', 'jak'], { words: ['gdzie', 'autobus'] }),
          N('Autobus numer sto sześć. Przystanek jest tam, prosto.', 'Bus number 106. The stop is over there, straight ahead.'),
          L('Autobus numer sto sześć.', 'Which bus goes to the centre?', [t('106', 1), t('116'), t('160'), t('6')], { explain: '„sto” = 100 and „sześć” = 6 → 106. (Line 106 really runs from the airport to the centre.)' }),
          C([O('Dziękuję bardzo!', 'Thank you very much!', true, '„bardzo” = very.', { rep: 1 }),
             O('Proszę bardzo.', 'You\'re welcome.', false, '„Proszę bardzo” answers someone else\'s thanks. Here you are the one thanking: „Dziękuję bardzo”.')]),
          N('Proszę bardzo. Miłego dnia!', 'You\'re welcome. Have a nice day!')
        ] },
        { id: 'c', title: 'W autobusie', en: 'On the bus', npc: 'halina', steps: [
          R('The bus is full. An older lady points at the seat next to you.'),
          N('Przepraszam, czy to miejsce jest wolne?', 'Excuse me, is this seat free?'),
          C([O('Tak, proszę.', 'Yes, please (go ahead).', true, '„Tak, proszę” — yes, go ahead.', { rep: 1 }),
             O('Nie rozumiem.', 'I don\'t understand.', 'meh', 'Fair! „wolne” = free. „Czy…?” asks a yes/no question, so „Tak, proszę” works.'),
             O('Dziękuję.', 'Thank you.', false, '„Czy …?” is a yes/no question — answer with „Tak” or „Nie”.')]),
          N('Dziękuję. {Pan} nie jest stąd, prawda?', 'Thank you. You\'re not from here, are you?'),
          C([O('Nie, jestem {origin}.', 'No, I\'m from {originEn}.', true, '„Jestem z …” + country in the genitive. Learn yours as a chunk.'),
             O('{Tak, jestem Polakiem.|Tak, jestem Polką.}', 'Yes, I am Polish.', false, 'That would mean you are Polish! Say „Nie, jestem {origin}”.')], { words: ['jestem_z', 'nie'] }),
          N('O, ciekawe! A dokąd {Pan} jedzie?', 'Oh, interesting! And where are you going?'),
          B('Answer: “To the hostel in the centre.”', 'Do hostelu w centrum', ['jest', 'z']),
          N('To niedaleko. Następny przystanek to Rynek. Powodzenia!', 'It\'s not far. The next stop is the Market Square. Good luck!'),
          W('nastepny', 'przystanek'),
          L('Następny przystanek: Rynek.', 'The announcement plays. What did it say?', [t('Next stop: Market Square', 1), t('Last stop: Airport'), t('The bus is late')], { explain: '„następny przystanek” = next stop. You will hear this on every bus and tram.', words: ['nastepny'] })
        ] }
      ]
    },

    /* ============================== M2 ============================== */
    {
      id: 'm2', title: 'Zameldowanie', en: 'Hostel check-in', loc: 'hostel', grammar: 'g1',
      brief: 'Check in at the hostel. Give your name, spell it the Polish way and catch your room number and Wi-Fi password.',
      goals: ['Say your name', 'Understand Polish letter names', 'Catch a number', 'Thank politely'],
      words: ['mam', 'nazywam_sie', 'jak_sie_nazywa', 'imie', 'nazwisko', 'pokoj', 'klucz', 'haslo', 'numer', 'n12', 'hostel', 'smacznego'],
      reward: { xp: 60, coins: 20 },
      scenes: [
        { id: 'a', title: 'Recepcja', en: 'Reception', npc: 'kasia', steps: [
          N('Dzień dobry! Witamy w hostelu „Krasnal”. Czy ma {Pan} rezerwację?', 'Hello! Welcome to hostel „Krasnal”. Do you have a reservation?'),
          C([O('Tak, mam rezerwację.', 'Yes, I have a reservation.', true, '„mam” = I have (from „mieć”).'),
             O('Tak, mieć rezerwację.', 'Yes, to have a reservation.', false, '„mieć” is the infinitive. „I have” = „mam”.', { tag: 'mieć' }),
             O('Tak, jestem rezerwację.', 'Yes, I am reservation.', false, '„jestem” = I am. For „I have” use „mam”.', { tag: 'mieć' })], { words: ['mam'] }),
          N('Jak się {Pan} nazywa?', 'What is your name?'),
          W('nazywam_sie', 'imie', 'nazwisko'),
          T('Answer: “My name is {name}.”', ['Nazywam się {name}'], { hint: 'Nazywam się …', words: ['nazywam_sie'], tags: ['się'] }),
          N('Przepraszam, jak to się pisze? Proszę przeliterować.', 'Sorry, how is that spelled? Please spell it.'),
          R('Polish letters have names: a, be, ce, de… Kasia repeats the tricky ones back to you.'),
          L('eł', 'Kasia asks: “Is that eł?” Which letter is „eł”?', [t('Ł', 1), t('L'), t('E')], { explain: '„el” = L, but „eł” = Ł, pronounced like English w in „water”.', tags: ['alfabet'] }),
          L('jot', 'Which letter is „jot”?', [t('J', 1), t('Y'), t('G')], { explain: '„jot” = J, pronounced like English y in „yes”.', tags: ['alfabet'] }),
          L('wu', 'And „wu”?', [t('W', 1), t('U'), t('V')], { explain: '„wu” = W, pronounced like English v.', tags: ['alfabet'] }),
          N('Dziękuję. Wszystko się zgadza.', 'Thank you. Everything is correct.')
        ] },
        { id: 'b', title: 'Pokój i Wi-Fi', en: 'Room and Wi-Fi', npc: 'kasia', steps: [
          N('Ma {Pan} pokój numer dwanaście.', 'You have room number twelve.'),
          L('Pokój numer dwanaście.', 'Which room is yours?', [t('12', 1), t('2'), t('20'), t('11')], { explain: '„dwanaście” = 12. Careful: „dwa” = 2, „dwadzieścia” = 20.', words: ['n12', 'pokoj'], set: { room: 12 } }),
          N('Proszę, to jest klucz.', 'Here you are, this is the key.'),
          C([O('Dziękuję!', 'Thank you!', true, ''),
             O('Proszę.', 'Please.', false, 'She gave you something — now you thank her: „Dziękuję”.')], { words: ['dziekuje', 'klucz'] }),
          N('Hasło do Wi-Fi: wu, er, o, ce, eł, a, wu.', 'The Wi-Fi password: W, R, O, C, Ł, A, W.'),
          D('wu, er, o, ce, eł, a, wu', 'Type the Wi-Fi password you heard.', ['wrocław'], { explain: 'wu = W, er = R, o = O, ce = C, eł = Ł, a = A, wu = W → WROCŁAW.', words: ['haslo'], tags: ['alfabet'] }),
          N('Śniadanie jest od siódmej do dziesiątej. Miłego pobytu!', 'Breakfast is from seven to ten. Enjoy your stay!'),
          C([O('Dziękuję bardzo!', 'Thank you very much!', true, '', { rep: 1 }),
             O('Smacznego!', 'Enjoy your meal!', false, '„Smacznego” is said to someone about to eat. Here: „Dziękuję”.')], { words: ['smacznego'] })
        ] }
      ]
    },

    /* ============================== M3 ============================== */
    {
      id: 'm3', title: 'Pierwsza kawa', en: 'First coffee', loc: 'kawiarnia', grammar: 'g6',
      brief: 'Order your first Polish coffee. Polish nouns change after „poproszę” — this is where you meet the accusative case.',
      goals: ['Order with „poproszę”', 'Change -a → -ę', 'Understand a price', 'Pay by card or cash'],
      words: ['poprosze', 'kawa', 'herbata', 'woda', 'mleko', 'z_mlekiem', 'ciastko', 'na_miejscu', 'na_wynos', 'razem', 'zloty', 'karta', 'gotowka', 'paragon', 'n20', 'n2', 'krasnal', 'co_to_jest'],
      reward: { xp: 70, coins: 25 },
      scenes: [
        { id: 'a', title: 'Zamówienie', en: 'Ordering', npc: 'bartek', steps: [
          N('Dzień dobry! Co podać?', 'Hello! What can I get you?'),
          R('To order: „Poproszę” + the thing. Feminine nouns ending in -a change to -ę: kawa → kawę.'),
          W('poprosze', 'kawa', 'herbata', 'woda'),
          C([O('Poproszę kawę.', 'A coffee, please.', true, 'kawa → kawę after „poproszę” (accusative).', { set: { coffee: 'kawę', coffeeEn: 'a coffee' } }),
             O('Poproszę kawa.', 'Please coffee.', false, 'After „poproszę” the noun takes the accusative: kawa → kawę.', { tag: 'biernik' }),
             O('Ja kawa.', 'Me coffee.', false, 'Polite and correct: „Poproszę kawę.”', { tag: 'biernik' })], { words: ['kawa', 'poprosze'] }),
          N('Z mlekiem czy bez?', 'With milk or without?'),
          C([O('Z mlekiem, proszę.', 'With milk, please.', true, '„z mlekiem” — with milk.', { set: { coffee: 'kawę z mlekiem', coffeeEn: 'a coffee with milk' } }),
             O('Bez mleka, proszę.', 'Without milk, please.', true, '„bez” takes the genitive: mleko → mleka.', { set: { coffee: 'czarną kawę', coffeeEn: 'a black coffee' } })], { words: ['z_mlekiem', 'mleko'] }),
          N('Coś jeszcze? Mamy dobre ciastka.', 'Anything else? We have good cakes.'),
          T('Order a tea as well. Use „poproszę” + herbata in the right form.', ['Poproszę herbatę', 'I herbatę proszę', 'Poproszę też herbatę', 'I poproszę herbatę', 'Herbatę proszę', 'I herbatę'], { hint: 'Poproszę h…ę', explain: 'herbata → herbatę after „poproszę”.', words: ['herbata'], tags: ['biernik'] }),
          N('Na miejscu czy na wynos?', 'For here or to go?'),
          C([O('Na miejscu.', 'For here.', true, ''), O('Na wynos.', 'To go.', true, '')], { words: ['na_miejscu', 'na_wynos'] })
        ] },
        { id: 'b', title: 'Płacenie', en: 'Paying', npc: 'bartek', steps: [
          N('Razem dwadzieścia dwa złote.', 'That\'s twenty-two zlotys altogether.'),
          L('Razem dwadzieścia dwa złote.', 'How much do you pay?', [t('22 zł', 1), t('12 zł'), t('20 zł'), t('32 zł')], { explain: '„dwadzieścia” = 20, „dwa” = 2 → 22. With 2–4 it\'s „złote”, with 5+ „złotych”.', words: ['n20', 'zloty', 'razem'] }),
          N('Kartą czy gotówką?', 'Card or cash?'),
          C([O('Kartą.', 'By card.', true, '„kartą” = by card (instrumental case — the tool you use).'), O('Gotówką.', 'In cash.', true, '')], { words: ['karta', 'gotowka'] }),
          N('Proszę, paragon.', 'Here is your receipt.'),
          C([O('Dziękuję.', 'Thank you.', true, '', { rep: 1 }), O('Proszę.', 'Please.', false, 'He gave you something — you thank him: „Dziękuję”.')], { words: ['paragon'] })
        ] },
        { id: 'c', title: 'Przy stoliku', en: 'At the table', npc: 'bartek', steps: [
          N('Proszę, kawa i herbata. Smacznego!', 'Here you are, coffee and tea. Enjoy!'),
          C([O('Dziękuję!', 'Thank you!', true, 'Exactly how Poles answer „Smacznego”.'),
             O('Smacznego!', 'Enjoy your meal!', 'meh', 'You can say „Smacznego” back only if he is eating too. Usually: „Dziękuję”.')]),
          S('Dziękuję', 'Thank you', { words: ['dziekuje'] }),
          N('Pierwszy raz we Wrocławiu?', 'First time in Wrocław?'),
          C([O('Tak, pierwszy raz.', 'Yes, the first time.', true, ''), O('Nie, drugi raz.', 'No, the second time.', true, '')]),
          N('Super! Polecam Rynek i krasnale.', 'Great! I recommend the Market Square and the dwarfs.'),
          C([O('Krasnale? Co to jest?', 'Dwarfs? What is that?', true, '„Co to jest?” — What is this / that? One of the most useful questions.', { rep: 1 }),
             O('Gdzie to jest?', 'Where is it?', true, '„Gdzie?” = where? Also useful!')], { words: ['co_to_jest'] }),
          N('Małe figurki z brązu. Są wszędzie w mieście!', 'Small bronze figurines. They\'re everywhere in the city!'),
          W('krasnal')
        ] }
      ]
    },

    /* ============================== M4 ============================== */
    {
      id: 'm4', title: 'Sąsiedzi', en: 'Neighbours', loc: 'hostel', grammar: 'g2',
      brief: 'Meet the people around you. One conversation is formal (Pan / Pani), one is informal (ty). Choosing the right register earns respect.',
      goals: ['Formal introduction', 'Informal introduction', 'Ask „How are you?”', 'Say goodbye correctly'],
      words: ['milo_mi', 'jak_sie_pan_ma', 'jak_sie_masz', 'mam_na_imie', 'jak_masz_na_imie', 'swietnie', 'tak_sobie', 'dobrze', 'czesc', 'hej', 'do_zobaczenia', 'chetnie', 'tez', 'ty', 'sasiad', 'pani'],
      reward: { xp: 70, coins: 25 },
      scenes: [
        { id: 'a', title: 'Pani Halina', en: 'Mrs Halina', npc: 'halina', steps: [
          R('In the corridor you meet the lady from the bus. It turns out she lives in the flat next to the hostel.'),
          N('O, dzień dobry! To {Pan}! Z autobusu, prawda?', 'Oh, hello! It\'s you! From the bus, right?'),
          C([O('Tak! Dzień dobry!', 'Yes! Hello!', true, '', { rep: 1 }), O('Cześć!', 'Hi!', 'meh', 'Mrs Halina is older and you barely know her — „Dzień dobry” fits better.')]),
          N('Jestem Halina Nowak. Mieszkam obok.', 'I\'m Halina Nowak. I live next door.'),
          T('Introduce yourself formally: “My name is {name}.”', ['Nazywam się {name}', 'Jestem {name}', 'Mam na imię {name}'], { hint: 'Nazywam się …', words: ['nazywam_sie'], tags: ['się'] }),
          N('Bardzo mi miło.', 'Very nice to meet you.'),
          C([O('Mnie też bardzo miło.', 'Nice to meet you too.', true, '„Mnie też” = me too.', { rep: 1 }), O('Miło mi.', 'Nice to meet you.', true, 'Short and correct.')], { words: ['milo_mi', 'tez'] }),
          N('Jak się {Pan} ma? Jak pierwszy dzień?', 'How are you? How is the first day?'),
          C([O('Dobrze, dziękuję. A Pani?', 'Fine, thank you. And you (madam)?', true, '„A Pani?” — the polite way to return the question.', { rep: 2 }),
             O('Dobrze, a ty?', 'Fine, and you?', 'meh', '„ty” is informal. To an older lady you have just met: „A Pani?”', { tag: 'formalność' }),
             O('Mam dobrze.', 'I have good.', false, 'Polish answers „Jak się Pan ma?” simply with „Dobrze”.', { tag: 'mieć' })], { words: ['jak_sie_pan_ma', 'pani'] }),
          N('Też dobrze, dziękuję. Do widzenia!', 'Fine too, thank you. Goodbye!'),
          C([O('Do widzenia!', 'Goodbye!', true, ''), O('Cześć!', 'Bye!', 'meh', REG_HI)])
        ] },
        { id: 'b', title: 'Ola', en: 'Ola', npc: 'ola', steps: [
          N('Hej! Jestem Ola, jestem tu wolontariuszką. A ty, jak masz na imię?', 'Hey! I\'m Ola, I volunteer here. And you, what\'s your name?'),
          W('mam_na_imie', 'jak_masz_na_imie'),
          B('Answer informally: “My name is {name}.”', 'Mam na imię {name}', ['jestem', 'się'], { words: ['mam_na_imie'] }),
          N('Miło mi! Skąd jesteś?', 'Nice to meet you! Where are you from?'),
          C([O('Jestem {origin}. A ty?', 'I\'m from {originEn}. And you?', true, 'With Ola „ty” is perfect — she started informally.', { rep: 1 }),
             O('Skąd {Pan} jest?', 'Where are you from? (formal)', false, 'That is the formal question — and it was her question! Answer with „Jestem z …”.')], { words: ['jestes'] }),
          N('Ja jestem z Wrocławia. Jak się masz?', 'I\'m from Wrocław. How are you?'),
          C([O('Świetnie!', 'Great!', true, ''), O('Dobrze, dzięki.', 'Fine, thanks.', true, '„dzięki” = informal thanks.'), O('Tak sobie.', 'So-so.', true, 'Honest answers are welcome in Poland.')], { words: ['swietnie', 'tak_sobie', 'jak_sie_masz'] }),
          N('Jutro jest spotkanie dla nowych osób. Przyjdziesz?', 'There\'s a meetup for new people tomorrow. Will you come?'),
          C([O('Tak, chętnie!', 'Yes, gladly!', true, '„chętnie” = gladly, happily.', { rep: 1 }), O('Nie wiem.', 'I don\'t know.', true, 'Fine — but Ola looks a bit disappointed.')], { words: ['chetnie'] }),
          N('Super! Do zobaczenia!', 'Great! See you!'),
          C([O('Do zobaczenia!', 'See you!', true, ''), O('Do widzenia, Pani Olu.', 'Goodbye, Ms Ola.', 'meh', 'Correct grammar, but much too formal for Ola. „Do zobaczenia” or „Cześć”.', { tag: 'formalność' })], { words: ['do_zobaczenia'] })
        ] }
      ]
    },

    /* ============================== M5 ============================== */
    {
      id: 'm5', title: 'Zapisy', en: 'Course registration', loc: 'szkola', grammar: 'g4',
      brief: 'Register for a Polish course. The secretary needs your name, age, origin and phone number — numbers matter here.',
      goals: ['Give your age with „mieć”', 'Say where you are from', 'Understand a phone number', 'Talk about languages'],
      words: ['lat', 'miec', 'pracuje', 'studiuje', 'numer_telefonu', 'po_polsku', 'po_angielsku', 'troche', 'mowie', 'czy', 'n5', 'n7', 'n0', 'sala', 'szkola'],
      reward: { xp: 80, coins: 30 },
      scenes: [
        { id: 'a', title: 'Formularz', en: 'The form', npc: 'agnieszka', steps: [
          N('Dzień dobry. Zapisy na kurs polskiego?', 'Hello. Registering for the Polish course?'),
          C([O('Tak, dzień dobry.', 'Yes, hello.', true, '')]),
          N('Imię i nazwisko, proszę.', 'First name and surname, please.'),
          T('Give your name.', ['Nazywam się {name}', '{name}'], { hint: 'Nazywam się …', words: ['imie', 'nazwisko'] }),
          N('Ile ma {Pan} lat?', 'How old are you?'),
          W('lat', 'miec'),
          T('Answer with your age: “I am {age}.” (Polish: I have … years.)', ['Mam {age} {ageWord}', 'Mam {ageWords} {ageWord}'], { hint: 'Mam {age} {ageWord}', explain: 'Age uses „mieć”: „Mam {age} {ageWord}” — literally „I have {age} years”.', words: ['lat', 'mam'], tags: ['wiek'] }),
          N('A skąd {Pan} jest?', 'And where are you from?'),
          T('Answer: “I am from {originEn}.”', ['Jestem {origin}', '{origin}'], { hint: 'Jestem z…', words: ['jestem_z'], tags: ['dopełniacz'] }),
          N('Czym się {Pan} zajmuje? Pracuje {Pan} czy studiuje?', 'What do you do? Do you work or study?'),
          C([O('Pracuję.', 'I work.', true, '', { set: { job: 'work' } }), O('Studiuję.', 'I study.', true, '', { set: { job: 'study' } }), O('Pracuję i studiuję.', 'I work and study.', true, '', { set: { job: 'both' } }),
             O('Pracować.', 'To work.', false, 'That is the infinitive. „I work” = „pracuję”.', { tag: 'koniugacja' })], { words: ['pracuje', 'studiuje'] })
        ] },
        { id: 'b', title: 'Numer telefonu', en: 'Phone number', npc: 'agnieszka', steps: [
          N('Proszę zapisać numer szkoły.', 'Please write down the school\'s number.'),
          D('siedem, zero, jeden, dwa, trzy, zero, cztery, pięć, zero', 'Type the school\'s phone number (digits).', ['701230450', '701 230 450'], { explain: 'siedem 7 · zero 0 · jeden 1 · dwa 2 · trzy 3 · zero 0 · cztery 4 · pięć 5 · zero 0', words: ['n7', 'n0', 'n5'] }),
          N('A {PanaG} numer?', 'And your number?'),
          R('You don\'t have a Polish SIM card yet. You say your foreign number digit by digit.'),
          C([O('sześć, zero, sześć', '6-0-6', true, 'Digit by digit is always fine.'), O('sześćset sześć', '606', true, 'Poles often group digits like this: „sześćset sześć” = 606.'), O('szesnaście, sześć', '16-6', false, '„szesnaście” = 16. For 6-0-6 say „sześć, zero, sześć”.')], { prompt: 'How do you say 6-0-6?' }),
          N('Dziękuję. Mam wszystko.', 'Thank you. I have everything.')
        ] },
        { id: 'c', title: 'Poziom', en: 'Your level', npc: 'agnieszka', steps: [
          N('Czy mówi {Pan} po polsku?', 'Do you speak Polish?'),
          W('po_polsku', 'troche', 'mowie'),
          C([O('Trochę.', 'A little.', true, 'Perfect A1 honesty.', { rep: 1 }),
             O('Nie mówię po polsku.', 'I don\'t speak Polish.', true, 'Negation: „nie” goes directly before the verb.'),
             O('Tak, bardzo dobrze!', 'Yes, very well!', 'meh', 'Ambitious! At A1, „Trochę” (a little) is more honest.')], { words: ['po_polsku', 'troche'] }),
          N('A po angielsku?', 'And English?'),
          B('Say: “Yes, I speak English.”', 'Tak mówię po angielsku', ['mówić', 'jestem'], { words: ['mowie', 'po_angielsku'], tags: ['koniugacja'] }),
          N('Dobrze. Grupa A1, poniedziałek, godzina siedemnasta. Sala numer pięć.', 'OK. Group A1, Monday, 5 pm. Room number five.'),
          L('Sala numer pięć.', 'Which room is the lesson in?', [t('5', 1), t('15'), t('50'), t('9')], { explain: '„pięć” = 5. „piętnaście” = 15, „pięćdziesiąt” = 50.', words: ['n5', 'sala'] }),
          N('Do zobaczenia w poniedziałek!', 'See you on Monday!'),
          C([O('Dziękuję, do widzenia!', 'Thank you, goodbye!', true, '', { rep: 1 }), O('Pa!', 'Bye!', 'meh', '„Pa” is very informal — for close friends.')])
        ] }
      ]
    },

    /* ============================== M6 ============================== */
    {
      id: 'm6', title: 'Rynek', en: 'Market Square', loc: 'rynek', grammar: 'g5',
      brief: 'Explore Wrocław\'s Market Square with a friendly guide. Ask „Co to jest?”, find your way and hunt for the city\'s famous dwarfs.',
      goals: ['Ask „Co to jest?”', 'Ask „Gdzie jest…?”', 'Understand directions', 'Match adjectives to gender'],
      words: ['co_to_jest', 'to_jest', 'ratusz', 'kosciol', 'rynek', 'ladny', 'stary', 'bardzo', 'w_lewo', 'prosto', 'tu', 'krasnal', 'ten_ta_to', 'n4', 'n7', 'miasto', 'maly', 'duzy'],
      reward: { xp: 80, coins: 30 },
      scenes: [
        { id: 'a', title: 'Co to jest?', en: 'What is this?', npc: 'jurek', steps: [
          R('The Market Square: colourful townhouses and a gothic town hall in the middle.'),
          N('Dzień dobry! Pierwszy raz na Rynku?', 'Hello! First time at the Market Square?'),
          C([O('Tak, pierwszy raz.', 'Yes, the first time.', true, '')]),
          T('Point at the big gothic building and ask: “What is this?”', ['Co to jest'], { hint: 'Co … …?', words: ['co_to_jest'] }),
          N('To jest ratusz. Bardzo stary, gotycki.', 'This is the town hall. Very old, gothic.'),
          L('To jest ratusz.', 'What is the building?', [t('the town hall', 1), t('a church'), t('a market'), t('a hostel')], { words: ['ratusz', 'to_jest'] }),
          R('Ratusz is masculine, so the adjective ends in -y: ładny, stary.'),
          B('Say: “The town hall is very pretty.”', 'Ratusz jest bardzo ładny', ['ładna', 'ładne'], { words: ['ladny', 'bardzo'], tags: ['rodzaj'] }),
          N('Prawda? Wrocław to piękne miasto.', 'Right? Wrocław is a beautiful city.')
        ] },
        { id: 'b', title: 'Gdzie jest…?', en: 'Where is…?', npc: 'jurek', steps: [
          N('Szuka {Pan} czegoś?', 'Are you looking for something?'),
          B('Ask: “Excuse me, where is the tram stop?”', 'Przepraszam gdzie jest przystanek', ['co', 'kto'], { words: ['gdzie', 'przystanek'] }),
          N('Przystanek jest tam. Prosto i w lewo.', 'The stop is over there. Straight ahead and to the left.'),
          W('w_lewo', 'prosto'),
          L('Prosto i w lewo.', 'Which way do you go?', [t('straight, then left', 1), t('straight, then right'), t('back, then left')], { explain: '„prosto” = straight, „w lewo” = left, „w prawo” = right.', words: ['w_lewo', 'prosto'] }),
          N('A kościół jest tu, po prawej.', 'And the church is here, on the right.'),
          C([O('Dziękuję bardzo!', 'Thank you very much!', true, '', { rep: 1 }), O('Nie rozumiem. Proszę powtórzyć.', 'I don\'t understand. Please repeat.', true, 'Always allowed — Pan Jurek happily repeats.')])
        ] },
        { id: 'c', title: 'Polowanie na krasnale', en: 'Dwarf hunt', npc: 'jurek', steps: [
          N('Wie {Pan}, że we Wrocławiu jest ponad sześćset krasnali?', 'Did you know there are more than six hundred dwarfs in Wrocław?'),
          L('ponad sześćset krasnali', 'How many dwarfs?', [t('600+', 1), t('60+'), t('16+'), t('6+')], { explain: '„sześćset” = 600 (sześć + set). „sześćdziesiąt” = 60, „szesnaście” = 16.' }),
          N('Policzmy! Tu jest jeden, tam są dwa…', 'Let\'s count! Here is one, there are two…'),
          T('You spot four dwarfs on one bench. Write the number 4 in Polish.', ['cztery'], { words: ['n4'], hint: 'c z …', skill: 'writing' }),
          T('Seven around the town hall! Write 7 in Polish.', ['siedem'], { words: ['n7'], hint: 's i …' }),
          C([O('ten krasnal', 'this dwarf', true, 'krasnal ends in a consonant → masculine → „ten”.'), O('ta krasnal', '', false, '„ta” is feminine (ta kawa). Krasnal is masculine: „ten krasnal”.', { tag: 'rodzaj' }), O('to krasnal', '', false, '„to” is neuter (to miasto). Krasnal is masculine: „ten krasnal”.', { tag: 'rodzaj' })], { prompt: 'Which is correct?', words: ['ten_ta_to'] }),
          N('Brawo! Ma {Pan} oko do krasnali.', 'Bravo! You have an eye for dwarfs.')
        ] }
      ]
    },

    /* ============================== M7 ============================== */
    {
      id: 'm7', title: 'Zakupy', en: 'Groceries', loc: 'sklep', grammar: 'g7',
      brief: 'Buy breakfast at the corner shop. Ask what they have, understand „nie ma”, and pay.',
      goals: ['Ask „Czy jest…?”', 'Order two things', 'Understand „nie ma”', 'Finish with „To wszystko”'],
      words: ['sklep', 'chleb', 'ser', 'bulka', 'jablko', 'czy_jest', 'nie_ma', 'jeszcze_cos', 'to_wszystko', 'gazowana', 'torba', 'niestety', 'szkoda', 'n9', 'n50'],
      reward: { xp: 80, coins: 30 },
      scenes: [
        { id: 'a', title: 'Czy jest…?', en: 'Is there…?', npc: 'zbyszek', steps: [
          N('Dzień dobry.', 'Hello.'),
          C([O('Dzień dobry.', 'Hello.', true, '')]),
          W('czy_jest', 'chleb'),
          B('Ask: “Is there bread?”', 'Czy jest chleb', ['jestem', 'co'], { words: ['czy_jest', 'chleb'], tags: ['pytania'] }),
          N('Jest. Tu, po lewej.', 'There is. Here, on the left.'),
          T('Ask for bread and water: „Poproszę chleb i …”', ['Poproszę chleb i wodę', 'Chleb i wodę proszę', 'Poproszę wodę i chleb'], { hint: 'Poproszę chleb i w…ę', explain: 'woda → wodę (feminine -a → -ę). Chleb is masculine inanimate, so it stays „chleb”.', words: ['chleb', 'woda'], tags: ['biernik'] }),
          N('Wodę gazowaną czy niegazowaną?', 'Sparkling or still water?'),
          C([O('Niegazowaną.', 'Still.', true, ''), O('Gazowaną.', 'Sparkling.', true, '')], { words: ['gazowana'] }),
          N('Jeszcze coś?', 'Anything else?'),
          C([O('Czy jest mleko?', 'Is there milk?', true, '')], { words: ['jeszcze_cos'] }),
          N('Niestety, mleka nie ma.', 'Unfortunately, there\'s no milk.'),
          R('„nie ma” + genitive: mleko → mleka. You\'ll hear this a lot.'),
          C([O('Szkoda. To wszystko.', 'Pity. That\'s all.', true, '', { rep: 1 }), O('Tak, poproszę.', 'Yes, please.', false, 'He said there is NO milk („nie ma”). Answer „Szkoda. To wszystko.”', { tag: 'negacja' })], { words: ['nie_ma', 'to_wszystko', 'szkoda'] })
        ] },
        { id: 'b', title: 'Kasa', en: 'Checkout', npc: 'zbyszek', steps: [
          N('Dziewięć złotych pięćdziesiąt.', 'Nine zlotys fifty.'),
          L('Dziewięć złotych pięćdziesiąt.', 'How much is it?', [t('9.50 zł', 1), t('19.50 zł'), t('9.15 zł'), t('90.50 zł')], { explain: '„dziewięć” = 9, „pięćdziesiąt” = 50 (groszy). „dziewiętnaście” would be 19.', words: ['n9', 'n50'] }),
          N('Torbę?', 'A bag?'),
          C([O('Nie, dziękuję.', 'No, thank you.', true, ''), O('Tak, poproszę.', 'Yes, please.', true, '')], { words: ['torba'] }),
          N('Kartą?', 'By card?'),
          C([O('Tak, kartą.', 'Yes, by card.', true, '')]),
          N('Dziękuję, do widzenia!', 'Thank you, goodbye!'),
          C([O('Do widzenia!', 'Goodbye!', true, '', { rep: 1 }), O('Dobranoc!', 'Good night!', false, 'It\'s morning — „Do widzenia”.')])
        ] }
      ]
    },

    /* ============================== M8 ============================== */
    {
      id: 'm8', title: 'Pierwsza lekcja', en: 'First lesson', loc: 'szkola', grammar: 'g9',
      brief: 'Your first Polish class. Learn the survival phrases every learner needs — and introduce yourself to the group.',
      goals: ['Say you don\'t understand', 'Ask to repeat', 'Ask how to say something', 'Introduce yourself to a group'],
      words: ['nie_rozumiem', 'rozumiem', 'prosze_powtorzyc', 'wolniej', 'jak_sie_mowi', 'co_to_znaczy', 'nie_wiem', 'lekcja', 'ksiazka', 'strona', 'slowo', 'jablko', 'n10', 'nauczyciel', 'student'],
      reward: { xp: 90, coins: 30 },
      scenes: [
        { id: 'a', title: 'Na lekcji', en: 'In class', npc: 'monika', steps: [
          N('Dzień dobry wszystkim! Nazywam się Monika Kowalska. Jestem nauczycielką.', 'Hello everyone! My name is Monika Kowalska. I am a teacher.'),
          N('Proszę otworzyć książki. Strona dziesięć.', 'Please open your books. Page ten.'),
          W('nie_rozumiem', 'prosze_powtorzyc', 'wolniej'),
          C([O('Przepraszam, nie rozumiem.', 'Sorry, I don\'t understand.', true, 'The most important sentence for a learner.'),
             O('Nie wiem.', 'I don\'t know.', 'meh', '„Nie wiem” = I don\'t know (a fact). When you didn\'t understand: „Nie rozumiem”.')], { words: ['nie_rozumiem'] }),
          N('Nie ma problemu.', 'No problem.'),
          B('Ask: “Please repeat more slowly.”', 'Proszę powtórzyć wolniej', ['mówię', 'szybko'], { words: ['prosze_powtorzyc', 'wolniej'] }),
          N('Pro-szę o-two-rzyć książ-ki. Stro-na dzie-sięć.', 'Please open your books. Page ten.'),
          L('Strona dziesięć.', 'Which page?', [t('10', 1), t('12'), t('6'), t('100')], { explain: '„dziesięć” = 10. „dwanaście” = 12, „sześć” = 6, „sto” = 100.', words: ['n10', 'strona'] })
        ] },
        { id: 'b', title: 'Jak się mówi…?', en: 'How do you say…?', npc: 'monika', steps: [
          N('Pytania? Czy ktoś ma pytanie?', 'Questions? Does anyone have a question?'),
          W('jak_sie_mowi'),
          B('Ask: “How do you say ‘apple’ in Polish?”', 'Jak się mówi apple po polsku', ['co', 'gdzie'], { words: ['jak_sie_mowi'] }),
          N('Jabłko. Jab-łko.', 'Jabłko. Ap-ple.'),
          S('jabłko', 'apple', { words: ['jablko'] }),
          N('A co to znaczy „smacznego”? Kto wie?', 'And what does „smacznego” mean? Who knows?'),
          L('Smacznego!', 'What does „smacznego” mean?', [t('Enjoy your meal!', 1), t('Thank you!'), t('Good night!')], { words: ['smacznego'], explain: 'Said to people who are about to eat.' }),
          N('Brawo!', 'Bravo!')
        ] },
        { id: 'c', title: 'Przedstaw się', en: 'Introduce yourself', npc: 'monika', steps: [
          N('Teraz proszę się przedstawić: imię, skąd {Pan} jest i co {Pan} robi.', 'Now please introduce yourself: name, where you\'re from and what you do.'),
          T('Part 1 — your name.', ['Mam na imię {name}', 'Nazywam się {name}', 'Jestem {name}'], { hint: 'Mam na imię …', tags: ['się'] }),
          T('Part 2 — where you are from.', ['Jestem {origin}'], { hint: 'Jestem z…', tags: ['dopełniacz'] }),
          R('After „jestem” + profession, Polish uses the instrumental: student → studentem, studentka → studentką.'),
          T('Part 3 — what you do: “I work.” or “I am a student.”', ['Pracuję', 'Studiuję', 'Jestem {studentem|studentką}', 'Pracuję i studiuję'], { hint: 'Pracuję. / Jestem {studentem|studentką}.', words: ['pracuje', 'student'], tags: ['narzędnik'] }),
          N('Świetnie! Brawo, {name}!', 'Great! Bravo, {name}!')
        ] }
      ]
    },

    /* ============================== M9 ============================== */
    {
      id: 'm9', title: 'Karta SIM', en: 'Getting a SIM card', loc: 'salon', grammar: 'g8',
      brief: 'Buy a Polish SIM card. Ask if the assistant speaks English, choose a plan and write down your new number.',
      goals: ['Ask „Czy mówi Pan…?”', 'Order with the accusative', 'Catch a 9-digit number', 'Ask for repetition'],
      words: ['telefon', 'numer', 'karta', 'nowy', 'n1', 'n3', 'n6', 'n8', 'czy', 'pan'],
      reward: { xp: 90, coins: 35 },
      scenes: [
        { id: 'a', title: 'W salonie', en: 'In the shop', npc: 'michal', steps: [
          N('Dzień dobry, w czym mogę pomóc?', 'Hello, how can I help?'),
          C([O('Dzień dobry. Czy mówi Pan po angielsku?', 'Hello. Do you speak English?', true, 'Formal question to a man: „Czy mówi Pan…”. To a woman: „Czy mówi Pani…”.'),
             O('Dzień dobry. Czy mówisz po angielsku?', 'Hello. Do you (informal) speak English?', 'meh', 'Correct grammar, but „mówisz” is informal. With a shop assistant: „Czy mówi Pan…?”', { tag: 'formalność' })], { words: ['czy', 'pan'] }),
          N('Trochę. Ale spróbujmy po polsku!', 'A little. But let\'s try in Polish!'),
          T('Ask for a SIM card: „Poproszę …”', ['Poproszę kartę SIM', 'Poproszę kartę'], { hint: 'Poproszę k…ę SIM', explain: 'karta → kartę after „poproszę”.', words: ['karta'], tags: ['biernik'] }),
          N('Na kartę czy abonament?', 'Prepaid or contract?'),
          C([O('Na kartę.', 'Prepaid.', true, '„na kartę” = prepaid (top-up).'), O('Abonament.', 'Contract.', true, '')]),
          N('Poproszę paszport.', 'Your passport, please.'),
          C([O('Proszę.', 'Here you are.', true, '', { rep: 1 }), O('Dziękuję.', 'Thank you.', false, 'You are handing it over: „Proszę”.')])
        ] },
        { id: 'b', title: 'Nowy numer', en: 'Your new number', npc: 'michal', steps: [
          N('Gotowe! {PanaG} nowy numer: pięć, zero, jeden, dwa, trzy, cztery, pięć, sześć, siedem.', 'Done! Your new number: 5-0-1-2-3-4-5-6-7.'),
          D('pięć, zero, jeden, dwa, trzy, cztery, pięć, sześć, siedem', 'Write down your new number (digits).', ['501234567', '501 234 567'], { explain: 'pięć 5 · zero 0 · jeden 1 · dwa 2 · trzy 3 · cztery 4 · pięć 5 · sześć 6 · siedem 7', set: { phone: '501234567' }, words: ['n1', 'n3', 'n6'] }),
          N('Czy wszystko jasne?', 'Is everything clear?'),
          C([O('Tak, wszystko jasne. Dziękuję!', 'Yes, all clear. Thank you!', true, ''), O('Nie rozumiem. Proszę powtórzyć.', 'I don\'t understand. Please repeat.', true, 'Asking is always smart.')]),
          N('Proszę bardzo. Miłego dnia!', 'You\'re welcome. Have a nice day!'),
          L('osiem', 'Quick check — Pan Michał points at the price tag „osiem złotych”. Which number?', [t('8', 1), t('18'), t('80'), t('7')], { words: ['n8'], explain: '„osiem” = 8, „osiemnaście” = 18, „osiemdziesiąt” = 80.' })
        ] }
      ]
    },

    /* ============================== M10 ============================== */
    {
      id: 'm10', title: 'Nowi znajomi', en: 'New friends', loc: 'kawiarnia', grammar: 'g3',
      brief: 'Hang out with classmates. Use „ty” forms, talk about yourself — and see if Bartek the barista remembers your order.',
      goals: ['Use on / ona jest', 'Answer with conjugated verbs', 'Say where you live', 'Order for a group'],
      words: ['kolega', 'on_ona', 'mieszkam', 'mieszkac', 'pracowac', 'jak_zwykle', 'dzieki', 'n30', 'n3'],
      reward: { xp: 90, coins: 35 },
      scenes: [
        { id: 'a', title: 'Diego i Mariam', en: 'Diego and Mariam', npc: 'diego', steps: [
          N('Cześć! Jestem Diego, z Hiszpanii.', 'Hi! I\'m Diego, from Spain.'),
          C([O('Cześć! Mam na imię {name}.', 'Hi! My name is {name}.', true, '', { rep: 1 }),
             O('Dzień dobry, Panie Diego.', 'Good day, Mr Diego.', 'meh', 'Much too formal for a classmate. „Cześć!” is right.', { tag: 'formalność' })]),
          N('To jest Mariam. Ona jest z Gruzji.', 'This is Mariam. She is from Georgia.'),
          W('on_ona', 'kolega'),
          C([O('Mariam jest z Gruzji.', '', true, '„ona jest” — she is.'), O('Mariam jestem z Gruzji.', '', false, '„jestem” = I am. For she / he: „jest”.', { tag: 'być' }), O('Mariam są z Gruzji.', '', false, '„są” = they are. For one person: „jest”.', { tag: 'być' })], { prompt: 'Which sentence is correct?', skill: 'grammar' }),
          N('Cześć! Co robisz we Wrocławiu? Pracujesz?', 'Hi! What do you do in Wrocław? Do you work?', 'mariam'),
          C([O('Tak, pracuję.', 'Yes, I work.', true, ''), O('Nie, studiuję.', 'No, I study.', true, ''), O('Tak, pracować.', 'Yes, to work.', false, 'Infinitive! „I work” = „pracuję”.', { tag: 'koniugacja' })], { words: ['pracuje', 'pracowac'] }),
          N('Ja też! Gdzie mieszkasz?', 'Me too! Where do you live?', 'mariam'),
          B('Answer: “I live in a hostel in the centre.”', 'Mieszkam w hostelu w centrum', ['mieszkać', 'jestem'], { words: ['mieszkam'], tags: ['koniugacja'] }),
          N('Fajnie, blisko szkoły!', 'Cool, close to the school!', 'mariam')
        ] },
        { id: 'b', title: 'Jak zwykle?', en: 'The usual?', npc: 'bartek', steps: [
          R('You take your new friends to the café from your first day.'),
          N('O, dzień dobry! Jak zwykle {coffee}?', 'Oh, hello! The usual — {coffeeEn}?'),
          W('jak_zwykle'),
          C([O('Tak, poproszę!', 'Yes, please!', true, 'Bartek remembered your order. Regulars get treated well in Poland.', { rep: 2 }),
             O('Nie, dzisiaj poproszę herbatę.', 'No, today a tea please.', true, 'herbata → herbatę. Nice variation!')]),
          N('A dla kolegów?', 'And for your friends?'),
          R('Kawa is feminine, so 2 = „dwie”, and with 2–4 the noun goes into the plural: dwie kawy.'),
          T('Order for your friends: “Two coffees, please.”', ['Poproszę dwie kawy', 'Dwie kawy proszę', 'Dwie kawy'], { hint: 'Poproszę dwie k…y', explain: '„dwie kawy”: feminine 2 = dwie; 2–4 + plural.', words: ['kawa', 'n2'], tags: ['liczebnik'] }),
          N('Razem trzydzieści złotych.', 'Thirty zlotys altogether.'),
          L('Razem trzydzieści złotych.', 'How much?', [t('30 zł', 1), t('13 zł'), t('3 zł'), t('33 zł')], { explain: '„trzydzieści” = 30, „trzynaście” = 13, „trzy” = 3.', words: ['n30'] }),
          N('Dzięki! Miłego dnia!', 'Thanks! Have a nice day!', 'diego')
        ] }
      ]
    },

    /* ============================== M11 ============================== */
    {
      id: 'm11', title: 'Wieczór na wyspie', en: 'Evening on the island', loc: 'wyspa', grammar: 'g8',
      brief: 'Ola invites you to Wyspa Słodowa, where students meet in the evening. Exchange numbers and say goodbye like a local.',
      goals: ['Greet a friend', 'Say a 3-digit number', 'Say goodnight', 'Pronounce „Do zobaczenia”'],
      words: ['dobry_wieczor', 'dobranoc', 'pa', 'do_zobaczenia', 'telefon', 'dom', 'n100'],
      reward: { xp: 90, coins: 35 },
      scenes: [
        { id: 'a', title: 'Spotkanie', en: 'Meeting up', npc: 'ola', steps: [
          R('Sunset over the Odra river. Music, students on the grass. Ola waves.'),
          N('Hej, {name}! Jak się masz?', 'Hey, {name}! How are you?'),
          C([O('Świetnie! A ty?', 'Great! And you?', true, '', { rep: 1 }), O('Dobrze, dzięki!', 'Fine, thanks!', true, '')]),
          N('Super, że jesteś! To jest Wyspa Słodowa. Tu spotykają się studenci.', 'Great that you came! This is Słodowa Island. Students meet here.'),
          N('Masz polski numer? Daj mi swój numer.', 'Do you have a Polish number? Give me your number.'),
          C([O('Tak, mam nowy numer.', 'Yes, I have a new number.', true, '„nowy numer” — numer is masculine → nowy.'), O('Tak, mam nowa numer.', '', false, 'numer is masculine → „nowy numer”.', { tag: 'rodzaj' })], { words: ['nowy'] }),
          R('Your number starts with 501. Poles often read numbers in groups of three.'),
          C([O('pięćset jeden', '501', true, '„pięćset” = 500, „jeden” = 1.'), O('pięćdziesiąt jeden', '51', false, 'That is 51. 500 = „pięćset”.'), O('piętnaście jeden', '', false, '„piętnaście” = 15. 500 = „pięćset”.')], { prompt: 'How do you read 501?', skill: 'grammar' }),
          N('Dzięki! Napiszę jutro.', 'Thanks! I\'ll text you tomorrow.')
        ] },
        { id: 'b', title: 'Do zobaczenia', en: 'See you', npc: 'ola', steps: [
          N('Już późno. Idę do domu.', 'It\'s late already. I\'m going home.'),
          C([O('Dobranoc! Do zobaczenia jutro!', 'Good night! See you tomorrow!', true, 'Late evening + leaving = „Dobranoc”.', { rep: 1 }),
             O('Dzień dobry!', 'Good morning!', false, 'That is a greeting for daytime. Leaving at night: „Dobranoc”.'),
             O('Smacznego!', 'Enjoy your meal!', false, 'Nobody is eating! „Dobranoc” or „Do zobaczenia”.')], { words: ['dobranoc'] }),
          S('Do zobaczenia', 'See you', { words: ['do_zobaczenia'] }),
          N('Pa pa! Dobranoc!', 'Bye bye! Good night!'),
          W('pa', 'dom')
        ] }
      ]
    },

    /* ============================== M12 FINAL ============================== */
    {
      id: 'm12', title: 'Impreza powitalna', en: 'Final challenge: Welcome party', loc: 'szkola', final: true, grammar: 'g3',
      brief: 'The school\'s welcome party. Everything from Chapter 1 comes together: formal and informal Polish, numbers, spelling and a full self-introduction — mostly typed, no translations shown.',
      goals: ['Formal conversation with the director', 'Numbers quiz', 'Spelling game', 'Full self-introduction'],
      words: ['dobry_wieczor', 'kot', 'dom', 'n17', 'n40', 'n12', 'na_zdrowie'],
      reward: { xp: 200, coins: 100 },
      scenes: [
        { id: 'a', title: 'Pan Dyrektor', en: 'The director', npc: 'dyrektor', steps: [
          N('Dobry wieczór! Jestem dyrektorem szkoły. Jak się {Pan} nazywa?', 'Good evening! I am the school director. What is your name?'),
          T('Answer formally with your full name.', ['Nazywam się {name}'], { tags: ['się'] }),
          N('Miło mi {Pana} poznać. Skąd {Pan} jest?', 'Nice to meet you. Where are you from?'),
          T('Answer.', ['Jestem {origin}'], { tags: ['dopełniacz'] }),
          N('Jak się {Pan} czuje w Polsce?', 'How do you feel in Poland?'),
          C([O('Bardzo dobrze, dziękuję.', 'Very well, thank you.', true, '', { rep: 2 }), O('Dobrze, a ty?', 'Fine, and you?', 'meh', 'To the director: „A Pan?” — never „ty”.', { tag: 'formalność' })]),
          N('Świetnie. Smacznego i na zdrowie!', 'Great. Enjoy the food and cheers!')
        ] },
        { id: 'b', title: 'Quiz z liczb', en: 'Number quiz', npc: 'monika', steps: [
          N('Mały quiz! Proszę słuchać.', 'A little quiz! Please listen.'),
          D('siedemnaście', 'Type the number (digits).', ['17'], { explain: '„siedemnaście” = 17 (siedem + naście).', words: ['n17'] }),
          D('czterdzieści pięć', 'Type the number (digits).', ['45'], { explain: '„czterdzieści” = 40 + „pięć” = 5.', words: ['n40', 'n5'] }),
          D('dwanaście złotych', 'How much? (digits)', ['12', '12 zł', '12 złotych'], { explain: '„dwanaście” = 12.', words: ['n12'] }),
          N('Bardzo dobrze!', 'Very good!')
        ] },
        { id: 'c', title: 'Literowanie', en: 'Spelling game', npc: 'monika', steps: [
          N('Teraz literujemy! Jakie to słowo?', 'Now we spell! Which word is it?'),
          D('ka, o, te', 'Type the word.', ['kot'], { explain: 'ka = K, o = O, te = T → KOT (cat).', words: ['kot'], tags: ['alfabet'] }),
          D('de, o, em', 'Type the word.', ['dom'], { explain: 'de = D, o = O, em = M → DOM (house).', words: ['dom'], tags: ['alfabet'] }),
          L('żet', 'Which letter is „żet”?', [t('Ż', 1), t('Z'), t('Ź')], { explain: 'zet = Z, żet = Ż (like the s in „pleasure”), ziet = Ź (a softer zh).', tags: ['alfabet'] })
        ] },
        { id: 'd', title: 'Wielka prezentacja', en: 'The big introduction', npc: 'ola', steps: [
          N('Teraz ty! Powiedz coś o sobie.', 'Now you! Say something about yourself.'),
          T('Your name.', ['Mam na imię {name}', 'Nazywam się {name}', 'Jestem {name}'], { tags: ['się'] }),
          T('Your age.', ['Mam {age} {ageWord}', 'Mam {ageWords} {ageWord}'], { tags: ['wiek'] }),
          T('Where you are from.', ['Jestem {origin}'], { tags: ['dopełniacz'] }),
          T('Where you live: “I live in Wrocław.”', ['Mieszkam we Wrocławiu'], { tags: ['we', 'koniugacja'] }),
          T('Which languages you speak: “I speak English and a little Polish.”', ['Mówię po angielsku i trochę po polsku', 'Mówię po angielsku i po polsku', 'Mówię trochę po polsku', 'Mówię po polsku i po angielsku'], { tags: ['koniugacja'] }),
          N('Brawo! Witamy we Wrocławiu!', 'Bravo! Welcome to Wrocław!'),
          C([O('Dziękuję bardzo! Na zdrowie!', 'Thank you very much! Cheers!', true, 'Chapter 1 complete — you can now live your first days in Polish.', { rep: 2 })])
        ] }
      ]
    }
  ];

  // Final challenge: harder — translations hidden, fewer hints.
  list.forEach((m) => { if (m.final) m.hard = true; });

  PQ.Missions = {
    list,
    byId: list.reduce((o, m) => (o[m.id] = m, o), {}),
    count: { missions: list.length, scenes: list.reduce((a, m) => a + m.scenes.length, 0) }
  };
})();
