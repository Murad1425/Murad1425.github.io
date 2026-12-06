/* Polish Quest — Chapter 1 vocabulary (A1). Each entry:
   id, cat, pl, type (m/f/n noun gender, v, adj, adv, phr, q, num, pron), pronunciation,
   en / az / tr translations, example + example translation, extras (forms, gram, alt). */
(function () {
  'use strict';
  const PQ = window.PQ;
  const list = [];
  function v(cat, id, pl, type, pron, en, az, tr, ex, exEn, extra) {
    list.push(Object.assign({ cat, id, pl, type, pron, en, az, tr, ex, exEn }, extra || {}));
  }

  /* ---------- Greetings ---------- */
  v('greet', 'dzien_dobry', 'Dzień dobry', 'phr', 'JEYN DOB-rih', 'Hello / Good morning (formal)', 'Salam / Sabahınız xeyir (rəsmi)', 'Merhaba / Günaydın (resmi)', 'Dzień dobry, poproszę kawę.', 'Hello, a coffee, please.', { gram: 'Use all day until evening, with anyone you would address as Pan / Pani.' });
  v('greet', 'dobry_wieczor', 'Dobry wieczór', 'phr', 'DOB-rih VYEH-choor', 'Good evening', 'Axşamınız xeyir', 'İyi akşamlar', 'Dobry wieczór! Witamy na imprezie.', 'Good evening! Welcome to the party.');
  v('greet', 'czesc', 'Cześć', 'phr', 'CHESHCH', 'Hi / Bye (informal)', 'Salam / Hələlik (səmimi)', 'Selam / Hoşça kal (samimi)', 'Cześć, jestem Ola!', 'Hi, I\'m Ola!', { gram: 'Informal: friends, classmates, people your age who use „ty”.' });
  v('greet', 'hej', 'Hej', 'phr', 'HEY', 'Hey (informal)', 'Hey', 'Hey', 'Hej! Jak się masz?', 'Hey! How are you?');
  v('greet', 'do_widzenia', 'Do widzenia', 'phr', 'doh vee-DZEN-yah', 'Goodbye (formal)', 'Sağ olun (vidalaşarkən)', 'Hoşça kalın / Güle güle', 'Dziękuję, do widzenia!', 'Thank you, goodbye!');
  v('greet', 'do_zobaczenia', 'Do zobaczenia', 'phr', 'doh zoh-bah-CHEN-yah', 'See you', 'Görüşənədək', 'Görüşürüz', 'Do zobaczenia jutro!', 'See you tomorrow!');
  v('greet', 'dobranoc', 'Dobranoc', 'phr', 'doh-BRAH-nots', 'Good night', 'Gecəniz xeyrə qalsın', 'İyi geceler', 'Dobranoc, do jutra!', 'Good night, see you tomorrow!', { gram: 'Only when leaving late at night or going to sleep — never as a greeting.' });
  v('greet', 'pa', 'Pa!', 'phr', 'PAH', 'Bye! (very informal)', 'Hələlik!', 'Bay bay!', 'Pa pa, do jutra!', 'Bye bye, see you tomorrow!');
  v('greet', 'witamy', 'Witamy', 'phr', 'vee-TAH-mih', 'Welcome (we welcome you)', 'Xoş gəlmisiniz', 'Hoş geldiniz', 'Witamy w Polsce!', 'Welcome to Poland!');
  v('greet', 'jak_sie_masz', 'Jak się masz?', 'phr', 'yahk sheh MAHSH', 'How are you? (informal)', 'Necəsən?', 'Nasılsın?', 'Cześć! Jak się masz?', 'Hi! How are you?');
  v('greet', 'jak_sie_pan_ma', 'Jak się Pan / Pani ma?', 'phr', 'yahk sheh PAHN mah', 'How are you? (formal)', 'Necəsiniz? (rəsmi)', 'Nasılsınız? (resmi)', 'Dzień dobry, jak się Pani ma?', 'Hello, how are you (madam)?');
  v('greet', 'dobrze', 'dobrze', 'adv', 'DOB-zheh', 'well / fine / OK', 'yaxşı', 'iyi / tamam', 'Dobrze, dziękuję.', 'Fine, thank you.');
  v('greet', 'swietnie', 'świetnie', 'adv', 'SHFYET-nyeh', 'great', 'əla', 'harika', 'Świetnie, a ty?', 'Great, and you?');
  v('greet', 'tak_sobie', 'tak sobie', 'phr', 'tahk SOH-byeh', 'so-so', 'elə də yox', 'şöyle böyle', '— Jak się masz? — Tak sobie.', '— How are you? — So-so.');
  v('greet', 'milo_mi', 'Miło mi', 'phr', 'MEE-woh mee', 'Nice to meet you', 'Tanış olmağıma şadam', 'Memnun oldum', 'Miło mi, jestem Diego.', 'Nice to meet you, I\'m Diego.', { forms: ['miło'] });

  /* ---------- Politeness ---------- */
  v('polite', 'prosze', 'proszę', 'phr', 'PROH-sheh', 'please / here you are / you\'re welcome', 'zəhmət olmasa / buyurun', 'lütfen / buyurun / rica ederim', 'Paszport, proszę.', 'Passport, please.', { gram: 'Three jobs: asking (please), handing over (here you are), answering thanks.' });
  v('polite', 'poprosze', 'poproszę', 'phr', 'poh-PROH-sheh', 'I\'d like… (when ordering)', '…istərdim (sifariş verərkən)', '… alabilir miyim / … lütfen', 'Poproszę kawę.', 'I\'d like a coffee.', { gram: 'Followed by the accusative: kawa → kawę.' });
  v('polite', 'dziekuje', 'dziękuję', 'phr', 'jen-KOO-yeh', 'thank you', 'təşəkkür edirəm', 'teşekkür ederim', 'Dziękuję bardzo!', 'Thank you very much!');
  v('polite', 'dzieki', 'dzięki', 'phr', 'JEN-kee', 'thanks (informal)', 'sağ ol', 'sağ ol', 'Dzięki, Ola!', 'Thanks, Ola!');
  v('polite', 'przepraszam', 'przepraszam', 'phr', 'psheh-PRAH-shahm', 'excuse me / sorry', 'bağışlayın', 'affedersiniz / özür dilerim', 'Przepraszam, gdzie jest przystanek?', 'Excuse me, where is the stop?');
  v('polite', 'prosze_bardzo', 'proszę bardzo', 'phr', 'PROH-sheh BAR-dzoh', 'you\'re welcome / here you go', 'dəyməz / buyurun', 'rica ederim / buyurun', '— Dziękuję! — Proszę bardzo.', '— Thanks! — You\'re welcome.');
  v('polite', 'smacznego', 'Smacznego!', 'phr', 'smahch-NEH-goh', 'Enjoy your meal!', 'Nuş olsun!', 'Afiyet olsun!', 'Proszę, kawa. Smacznego!', 'Here\'s your coffee. Enjoy!');
  v('polite', 'na_zdrowie', 'Na zdrowie!', 'phr', 'nah ZDROH-vyeh', 'Cheers! / Bless you!', 'Sağlığınıza!', 'Şerefe! / Çok yaşa!', 'Na zdrowie!', 'Cheers!');
  v('polite', 'tak', 'tak', 'phr', 'TAHK', 'yes', 'bəli', 'evet', 'Tak, mam rezerwację.', 'Yes, I have a reservation.');
  v('polite', 'nie', 'nie', 'phr', 'NYEH', 'no / not', 'xeyr / yox / deyil', 'hayır / değil', 'Nie, dziękuję.', 'No, thank you.', { gram: '„nie” goes right before the verb: Nie rozumiem.' });
  v('polite', 'chetnie', 'chętnie', 'adv', 'HENT-nyeh', 'gladly / I\'d love to', 'məmnuniyyətlə', 'memnuniyetle', 'Tak, chętnie!', 'Yes, gladly!');
  v('polite', 'szkoda', 'szkoda', 'phr', 'SHKOH-dah', 'pity / too bad', 'heyif', 'yazık / maalesef', 'Szkoda! To wszystko.', 'Too bad! That\'s all.');
  v('polite', 'niestety', 'niestety', 'adv', 'nyeh-STEH-tih', 'unfortunately', 'təəssüf ki', 'maalesef', 'Niestety, mleka nie ma.', 'Unfortunately, there\'s no milk.');

  /* ---------- Introductions & people ---------- */
  v('intro', 'nazywam_sie', 'Nazywam się…', 'phr', 'nah-ZIH-vahm sheh', 'My name is… (full name)', 'Mənim adım …', 'Benim adım …', 'Nazywam się Anna Nowak.', 'My name is Anna Nowak.', { forms: ['nazywam', 'nazywa'], gram: 'From „nazywać się” (to be called). „się” always stays.' });
  v('intro', 'jak_sie_nazywa', 'Jak się Pan / Pani nazywa?', 'phr', 'yahk sheh PAHN nah-ZIH-vah', 'What is your name? (formal)', 'Adınız nədir? (rəsmi)', 'Adınız nedir? (resmi)', 'Dzień dobry, jak się Pani nazywa?', 'Hello, what is your name (madam)?');
  v('intro', 'mam_na_imie', 'Mam na imię…', 'phr', 'mahm nah EE-myeh', 'My first name is…', 'Adım …', 'Adım …', 'Mam na imię Ola.', 'My name is Ola.');
  v('intro', 'jak_masz_na_imie', 'Jak masz na imię?', 'phr', 'yahk mahsh nah EE-myeh', 'What\'s your name? (informal)', 'Adın nədir?', 'Adın ne?', 'Cześć! Jak masz na imię?', 'Hi! What\'s your name?');
  v('intro', 'imie', 'imię', 'n', 'EE-myeh', 'first name', 'ad', 'ad / isim', 'Imię i nazwisko, proszę.', 'First name and surname, please.', { forms: ['imię'] });
  v('intro', 'nazwisko', 'nazwisko', 'n', 'nahz-VEES-koh', 'surname', 'soyad', 'soyadı', 'Jak się pisze Pana nazwisko?', 'How is your surname spelled?');
  v('intro', 'byc', 'być', 'v', 'BIHCH', 'to be', 'olmaq', 'olmak', 'Być czy nie być?', 'To be or not to be?', { gram: 'jestem, jesteś, jest, jesteśmy, jesteście, są' });
  v('intro', 'jestem', 'jestem', 'v', 'YES-tem', 'I am', 'mən …-am', 'ben …-im', 'Jestem z Turcji.', 'I am from Turkey.');
  v('intro', 'jestes', 'jesteś', 'v', 'YES-tesh', 'you are (informal)', 'sən …-san', 'sen …-sin', 'Skąd jesteś?', 'Where are you from?');
  v('intro', 'jest', 'jest', 'v', 'YEST', 'is / there is', '…-dır / var', '…-dır / var', 'Gdzie jest przystanek?', 'Where is the stop?');
  v('intro', 'miec', 'mieć', 'v', 'MYECH', 'to have', 'malik olmaq (…-ı var)', 'sahip olmak (…-ı var)', 'Ja mam, ty masz, on ma.', 'I have, you have, he has.', { gram: 'mam, masz, ma, mamy, macie, mają' });
  v('intro', 'mam', 'mam', 'v', 'MAHM', 'I have', 'məndə var / mənim … var', 'benim … var', 'Mam pokój numer dwanaście.', 'I have room number twelve.', { forms: ['masz', 'ma'] });
  v('intro', 'skad', 'skąd?', 'q', 'SKONT', 'where from?', 'haradan?', 'nereden?', 'Skąd jesteś?', 'Where are you from?', { forms: ['skąd'] });
  v('intro', 'jestem_z', 'Jestem z…', 'phr', 'YES-tem z', 'I\'m from…', 'Mən …-danam', 'Ben …-denim / …-lıyım', 'Jestem z Azerbejdżanu.', 'I\'m from Azerbaijan.', { gram: '„z” + genitive: z Polski, z Turcji, z Azerbejdżanu.' });
  v('intro', 'polska', 'Polska', 'f', 'POL-skah', 'Poland', 'Polşa', 'Polonya', 'Witamy w Polsce!', 'Welcome to Poland!', { forms: ['polsce', 'polski'] });
  v('intro', 'polak', 'Polak / Polka', 'mf', 'POH-lahk / POL-kah', 'Pole (man / woman)', 'polyak (kişi / qadın)', 'Polonyalı (erkek / kadın)', 'Ola jest Polką.', 'Ola is Polish.', { forms: ['polakiem', 'polką'] });
  v('intro', 'po_polsku', 'po polsku', 'phr', 'poh POL-skoo', 'in Polish', 'polyakca', 'Lehçe', 'Mówię trochę po polsku.', 'I speak a little Polish.', { forms: ['polsku'] });
  v('intro', 'po_angielsku', 'po angielsku', 'phr', 'poh ahn-GYEL-skoo', 'in English', 'ingiliscə', 'İngilizce', 'Czy mówi Pan po angielsku?', 'Do you speak English (sir)?', { forms: ['angielsku'] });
  v('intro', 'mowic', 'mówić', 'v', 'MOO-veech', 'to speak', 'danışmaq', 'konuşmak', 'Proszę mówić wolniej.', 'Please speak more slowly.', { forms: ['mówi', 'mówisz'], gram: 'mówię, mówisz, mówi, mówimy, mówicie, mówią' });
  v('intro', 'mowie', 'mówię', 'v', 'MOO-vyeh', 'I speak', 'danışıram', 'konuşuyorum', 'Mówię po angielsku.', 'I speak English.');
  v('intro', 'troche', 'trochę', 'adv', 'TROH-heh', 'a little', 'bir az', 'biraz', 'Trochę rozumiem.', 'I understand a little.');
  v('intro', 'lat', 'lat / lata', 'npl', 'LAHT / LAH-tah', 'years (of age)', 'yaş', 'yaş', 'Mam trzydzieści lat.', 'I\'m thirty years old.', { forms: ['lat', 'lata', 'rok'], gram: '2–4 (22–24…) → lata; 5–21, 25–31… → lat; 1 → rok.' });
  v('intro', 'pracowac', 'pracować', 'v', 'prah-TSOH-vahch', 'to work', 'işləmək', 'çalışmak', 'Lubię pracować.', 'I like to work.', { forms: ['pracujesz', 'pracuje'], gram: 'pracuję, pracujesz, pracuje…' });
  v('intro', 'pracuje', 'pracuję', 'v', 'prah-TSOO-yeh', 'I work', 'işləyirəm', 'çalışıyorum', 'Pracuję we Wrocławiu.', 'I work in Wrocław.');
  v('intro', 'studiuje', 'studiuję', 'v', 'stoo-DYOO-yeh', 'I study (at university)', 'oxuyuram (universitetdə)', 'okuyorum (üniversitede)', 'Studiuję informatykę.', 'I study computer science.', { forms: ['studiujesz', 'studiuje'] });
  v('intro', 'mieszkac', 'mieszkać', 'v', 'MYESH-kahch', 'to live (reside)', 'yaşamaq', 'oturmak / yaşamak', 'Gdzie chcesz mieszkać?', 'Where do you want to live?', { forms: ['mieszkasz', 'mieszka'] });
  v('intro', 'mieszkam', 'mieszkam', 'v', 'MYESH-kahm', 'I live', 'yaşayıram', 'oturuyorum', 'Mieszkam we Wrocławiu.', 'I live in Wrocław.');
  v('intro', 'we_wroclawiu', 'we Wrocławiu', 'phr', 'veh vrots-WAH-vyoo', 'in Wrocław', 'Vrotslavda', 'Wrocław\'da', 'Witamy we Wrocławiu!', 'Welcome to Wrocław!', { forms: ['wrocławiu', 'wrocławia'] });
  v('intro', 'student', 'student / studentka', 'mf', 'STOO-dent / stoo-DENT-kah', 'student (m / f)', 'tələbə', 'öğrenci', 'Jestem studentem.', 'I am a student.', { forms: ['studentem', 'studentką', 'studentka'] });
  v('intro', 'nauczyciel', 'nauczyciel / nauczycielka', 'mf', 'nah-oo-CHIH-chel', 'teacher (m / f)', 'müəllim', 'öğretmen', 'Pani Monika jest nauczycielką.', 'Ms Monika is a teacher.', { forms: ['nauczycielką', 'nauczycielem'] });
  v('intro', 'pan', 'pan', 'm', 'PAHN', 'Mr / sir / you (formal, to a man)', 'cənab / siz (kişiyə)', 'Bay / siz (erkeğe)', 'Czy Pan jest z Polski?', 'Are you from Poland (sir)?', { forms: ['pana'], gram: 'Formal „you” uses 3rd-person verbs: Pan jest, Pan ma.' });
  v('intro', 'pani', 'pani', 'f', 'PAH-nee', 'Mrs / madam / you (formal, to a woman)', 'xanım / siz (qadına)', 'Hanım / siz (kadına)', 'Jak się Pani nazywa?', 'What is your name (madam)?', { forms: ['panią'] });
  v('intro', 'kolega', 'kolega / koleżanka', 'mf', 'koh-LEH-gah / koh-leh-ZHAN-kah', 'friend, colleague (m / f)', 'dost, həmkar', 'arkadaş, meslektaş', 'To jest mój kolega Diego.', 'This is my friend Diego.', { forms: ['kolegów', 'koleżanka'] });
  v('intro', 'sasiad', 'sąsiad / sąsiadka', 'mf', 'SOHN-shyaht / sohn-SHYAHT-kah', 'neighbour (m / f)', 'qonşu', 'komşu', 'Pani Halina to moja sąsiadka.', 'Mrs Halina is my neighbour.');
  v('intro', 'on_ona', 'on / ona', 'pron', 'ON / OH-nah', 'he / she', 'o (kişi / qadın)', 'o (erkek / kadın)', 'Ona jest z Gruzji.', 'She is from Georgia.');
  v('intro', 'ty', 'ty', 'pron', 'TIH', 'you (informal)', 'sən', 'sen', 'A ty?', 'And you?');
  v('intro', 'ja', 'ja', 'pron', 'YAH', 'I', 'mən', 'ben', 'Ja też!', 'Me too!');
  v('intro', 'tez', 'też', 'adv', 'TESH', 'also, too', 'də / həm də', 'de / da', 'Mnie też miło.', 'Nice to meet you too.');

  /* ---------- Questions ---------- */
  v('q', 'co', 'co?', 'q', 'TSOH', 'what?', 'nə?', 'ne?', 'Co podać?', 'What can I get you?', { forms: ['co'] });
  v('q', 'kto', 'kto?', 'q', 'KTOH', 'who?', 'kim?', 'kim?', 'Kto to jest?', 'Who is it?', { forms: ['kto'] });
  v('q', 'gdzie', 'gdzie?', 'q', 'GJEH', 'where?', 'harada?', 'nerede?', 'Gdzie jest ratusz?', 'Where is the town hall?', { forms: ['gdzie'] });
  v('q', 'jak', 'jak?', 'q', 'YAHK', 'how?', 'necə?', 'nasıl?', 'Jak się masz?', 'How are you?', { forms: ['jak'] });
  v('q', 'ile', 'ile?', 'q', 'EE-leh', 'how much / how many?', 'nə qədər? / neçə?', 'ne kadar? / kaç?', 'Ile płacę?', 'How much do I pay?', { forms: ['ile'] });
  v('q', 'kiedy', 'kiedy?', 'q', 'KYEH-dih', 'when?', 'nə vaxt?', 'ne zaman?', 'Kiedy jest lekcja?', 'When is the lesson?', { forms: ['kiedy'] });
  v('q', 'czy', 'czy', 'q', 'CHIH', '(starts a yes/no question)', '(sual ədatı: -mı?)', '(soru: mı / mi?)', 'Czy mówi Pan po polsku?', 'Do you speak Polish (sir)?');
  v('q', 'co_to_jest', 'Co to jest?', 'phr', 'tsoh toh YEST', 'What is this?', 'Bu nədir?', 'Bu ne?', 'Co to jest? To jest ratusz.', 'What is this? This is the town hall.');
  v('q', 'to_jest', 'To jest…', 'phr', 'toh YEST', 'This is…', 'Bu …-dır', 'Bu …', 'To jest Mariam.', 'This is Mariam.');

  /* ---------- Classroom ---------- */
  v('class', 'nie_rozumiem', 'Nie rozumiem.', 'phr', 'nyeh roh-ZOO-myem', 'I don\'t understand.', 'Başa düşmürəm.', 'Anlamıyorum.', 'Przepraszam, nie rozumiem.', 'Sorry, I don\'t understand.');
  v('class', 'rozumiem', 'Rozumiem.', 'phr', 'roh-ZOO-myem', 'I understand.', 'Başa düşürəm.', 'Anlıyorum.', 'Tak, rozumiem.', 'Yes, I understand.', { forms: ['rozumiem'] });
  v('class', 'prosze_powtorzyc', 'Proszę powtórzyć.', 'phr', 'PROH-sheh pof-TOO-zhihch', 'Please repeat.', 'Zəhmət olmasa, təkrar edin.', 'Lütfen tekrar edin.', 'Proszę powtórzyć wolniej.', 'Please repeat more slowly.', { forms: ['powtórzyć'] });
  v('class', 'wolniej', 'wolniej', 'adv', 'VOL-nyey', 'more slowly', 'daha yavaş', 'daha yavaş', 'Proszę mówić wolniej.', 'Please speak more slowly.');
  v('class', 'jak_sie_mowi', 'Jak się mówi … po polsku?', 'phr', 'yahk sheh MOO-vee … poh POL-skoo', 'How do you say … in Polish?', 'Polyakca … necə deyilir?', 'Lehçe … nasıl denir?', 'Jak się mówi „apple” po polsku?', 'How do you say „apple” in Polish?');
  v('class', 'co_to_znaczy', 'Co to znaczy?', 'phr', 'tsoh toh ZNAH-chih', 'What does it mean?', 'Bu nə deməkdir?', 'Bu ne demek?', 'Co to znaczy „smacznego”?', 'What does „smacznego” mean?', { forms: ['znaczy'] });
  v('class', 'nie_wiem', 'Nie wiem.', 'phr', 'nyeh VYEM', 'I don\'t know.', 'Bilmirəm.', 'Bilmiyorum.', 'Przepraszam, nie wiem.', 'Sorry, I don\'t know.', { forms: ['wiem'] });
  v('class', 'lekcja', 'lekcja', 'f', 'LEK-tsyah', 'lesson', 'dərs', 'ders', 'Lekcja jest w poniedziałek.', 'The lesson is on Monday.');
  v('class', 'szkola', 'szkoła', 'f', 'SHKOH-wah', 'school', 'məktəb', 'okul', 'To jest szkoła językowa.', 'This is a language school.', { forms: ['szkoły'] });
  v('class', 'ksiazka', 'książka', 'f', 'KSHONZH-kah', 'book', 'kitab', 'kitap', 'Proszę otworzyć książkę.', 'Please open the book.', { forms: ['książkę', 'książki'] });
  v('class', 'slowo', 'słowo', 'n', 'SWOH-voh', 'word', 'söz', 'kelime', 'Nowe słowo: jabłko.', 'New word: apple.');
  v('class', 'strona', 'strona', 'f', 'STROH-nah', 'page', 'səhifə', 'sayfa', 'Strona dziesięć.', 'Page ten.');
  v('class', 'sala', 'sala', 'f', 'SAH-lah', 'room (classroom, hall)', 'sinif otağı / zal', 'derslik / salon', 'Sala numer pięć.', 'Room number five.');

  /* ---------- Numbers ---------- */
  const NUMS = [
    [0, 'zero', 'ZEH-roh', 'sıfır', 'sıfır'], [1, 'jeden', 'YEH-den', 'bir', 'bir'], [2, 'dwa', 'DVAH', 'iki', 'iki'],
    [3, 'trzy', 'TSHIH', 'üç', 'üç'], [4, 'cztery', 'CHTEH-rih', 'dörd', 'dört'], [5, 'pięć', 'PYENCH', 'beş', 'beş'],
    [6, 'sześć', 'SHESHCH', 'altı', 'altı'], [7, 'siedem', 'SHEH-dem', 'yeddi', 'yedi'], [8, 'osiem', 'OH-shem', 'səkkiz', 'sekiz'],
    [9, 'dziewięć', 'JEH-vyench', 'doqquz', 'dokuz'], [10, 'dziesięć', 'JEH-shench', 'on', 'on'],
    [11, 'jedenaście', 'yeh-deh-NAHSH-cheh', 'on bir', 'on bir'], [12, 'dwanaście', 'dvah-NAHSH-cheh', 'on iki', 'on iki'],
    [13, 'trzynaście', 'tshih-NAHSH-cheh', 'on üç', 'on üç'], [14, 'czternaście', 'chter-NAHSH-cheh', 'on dörd', 'on dört'],
    [15, 'piętnaście', 'pyent-NAHSH-cheh', 'on beş', 'on beş'], [16, 'szesnaście', 'shes-NAHSH-cheh', 'on altı', 'on altı'],
    [17, 'siedemnaście', 'sheh-dem-NAHSH-cheh', 'on yeddi', 'on yedi'], [18, 'osiemnaście', 'oh-shem-NAHSH-cheh', 'on səkkiz', 'on sekiz'],
    [19, 'dziewiętnaście', 'jeh-vyent-NAHSH-cheh', 'on doqquz', 'on dokuz'], [20, 'dwadzieścia', 'dvah-JESH-chah', 'iyirmi', 'yirmi'],
    [30, 'trzydzieści', 'tshih-JESH-chee', 'otuz', 'otuz'], [40, 'czterdzieści', 'chter-JESH-chee', 'qırx', 'kırk'],
    [50, 'pięćdziesiąt', 'pyench-JEH-shont', 'əlli', 'elli'], [100, 'sto', 'STOH', 'yüz', 'yüz']
  ];
  NUMS.forEach(([n, pl, pron, az, tr]) => {
    v('num', 'n' + n, pl, 'num', pron, String(n), String(n) + ' (' + az + ')', String(n) + ' (' + tr + ')',
      n <= 4 ? 'Pokój numer ' + pl + '.' : n < 21 ? 'Strona ' + pl + '.' : pl.charAt(0).toUpperCase() + pl.slice(1) + ' złotych.',
      n <= 4 ? 'Room number ' + n + '.' : n < 21 ? 'Page ' + n + '.' : n + ' zlotys.', { num: n, forms: n === 2 ? ['dwie'] : [] });
  });

  /* ---------- Café ---------- */
  v('cafe', 'kawa', 'kawa', 'f', 'KAH-vah', 'coffee', 'qəhvə', 'kahve', 'Poproszę kawę z mlekiem.', 'A coffee with milk, please.', { forms: ['kawę', 'kawy'], gram: 'Accusative: kawę. Plural: kawy.' });
  v('cafe', 'herbata', 'herbata', 'f', 'her-BAH-tah', 'tea', 'çay', 'çay', 'Poproszę herbatę.', 'A tea, please.', { forms: ['herbatę', 'herbaty'], gram: 'Accusative: herbatę.' });
  v('cafe', 'woda', 'woda', 'f', 'VOH-dah', 'water', 'su', 'su', 'Poproszę wodę.', 'Water, please.', { forms: ['wodę', 'wody'], gram: 'Accusative: wodę.' });
  v('cafe', 'mleko', 'mleko', 'n', 'MLEH-koh', 'milk', 'süd', 'süt', 'Czy jest mleko?', 'Is there milk?', { forms: ['mleka', 'mlekiem'], gram: 'z mlekiem (with milk), bez mleka (without milk).' });
  v('cafe', 'z_mlekiem', 'z mlekiem', 'phr', 'z MLEH-kyem', 'with milk', 'südlü', 'sütlü', 'Kawa z mlekiem, proszę.', 'Coffee with milk, please.');
  v('cafe', 'cukier', 'cukier', 'm', 'TSOO-kyer', 'sugar', 'şəkər', 'şeker', 'Kawa bez cukru.', 'Coffee without sugar.', { forms: ['cukru'] });
  v('cafe', 'ciastko', 'ciastko', 'n', 'CHAHST-koh', 'cake, cookie', 'peçenye / pirojna', 'kurabiye / pasta', 'Mamy dobre ciastka.', 'We have good cakes.', { forms: ['ciastka'] });
  v('cafe', 'na_miejscu', 'na miejscu', 'phr', 'nah MYEY-stsoo', 'for here (eat in)', 'burada (yerində)', 'burada / içeride', 'Na miejscu czy na wynos?', 'For here or to go?', { forms: ['miejscu'] });
  v('cafe', 'na_wynos', 'na wynos', 'phr', 'nah VIH-nos', 'to go (takeaway)', 'aparmaq üçün', 'paket / götürmek için', 'Kawa na wynos.', 'Coffee to go.', { forms: ['wynos'] });
  v('cafe', 'razem', 'razem', 'adv', 'RAH-zem', 'together / in total', 'cəmi / birlikdə', 'toplam / birlikte', 'Razem dwanaście złotych.', 'Twelve zlotys in total.');
  v('cafe', 'zloty', 'złoty', 'm', 'ZWOH-tih', 'zloty (Polish currency)', 'zlotı', 'zloti', 'Dwa złote. Pięć złotych.', 'Two zlotys. Five zlotys.', { forms: ['złote', 'złotych'], gram: '1 złoty, 2–4 złote, 5+ złotych.' });
  v('cafe', 'karta', 'karta', 'f', 'KAR-tah', 'card', 'kart', 'kart', 'Płacę kartą.', 'I pay by card.', { forms: ['kartą', 'kartę'], gram: 'kartą = by card (instrumental).' });
  v('cafe', 'gotowka', 'gotówka', 'f', 'goh-TOOF-kah', 'cash', 'nağd pul', 'nakit', 'Kartą czy gotówką?', 'Card or cash?', { forms: ['gotówką'] });
  v('cafe', 'paragon', 'paragon', 'm', 'pah-RAH-gon', 'receipt', 'qəbz / çek', 'fiş', 'Proszę, paragon.', 'Here is the receipt.');
  v('cafe', 'jak_zwykle', 'jak zwykle', 'phr', 'yahk ZVIK-leh', 'as usual', 'həmişəki kimi', 'her zamanki gibi', 'Jak zwykle, kawa z mlekiem?', 'As usual, coffee with milk?', { forms: ['zwykle'] });

  /* ---------- Shop ---------- */
  v('shop', 'sklep', 'sklep', 'm', 'SKLEP', 'shop', 'mağaza', 'mağaza / dükkan', 'Sklep jest tam.', 'The shop is over there.');
  v('shop', 'chleb', 'chleb', 'm', 'HLEP', 'bread', 'çörək', 'ekmek', 'Poproszę chleb.', 'Bread, please.', { gram: 'Masculine inanimate: no change in accusative.' });
  v('shop', 'bulka', 'bułka', 'f', 'BOOW-kah', 'bread roll', 'bulka', 'küçük ekmek', 'Poproszę dwie bułki.', 'Two rolls, please.', { forms: ['bułkę', 'bułki'] });
  v('shop', 'ser', 'ser', 'm', 'SER', 'cheese', 'pendir', 'peynir', 'Chleb i ser.', 'Bread and cheese.');
  v('shop', 'jablko', 'jabłko', 'n', 'YAHB-koh', 'apple', 'alma', 'elma', 'To jest jabłko.', 'This is an apple.', { forms: ['jabłka'] });
  v('shop', 'torba', 'torba', 'f', 'TOR-bah', 'bag', 'paket / çanta', 'poşet / çanta', 'Torbę? — Nie, dziękuję.', 'A bag? — No, thanks.', { forms: ['torbę'] });
  v('shop', 'czy_jest', 'Czy jest…?', 'phr', 'chih YEST', 'Is there…?', '… var?', '… var mı?', 'Czy jest chleb?', 'Is there bread?');
  v('shop', 'nie_ma', 'nie ma', 'phr', 'NYEH mah', 'there isn\'t / there\'s no', 'yoxdur', 'yok', 'Mleka nie ma.', 'There\'s no milk.', { gram: '„nie ma” + genitive: mleko → mleka.' });
  v('shop', 'jeszcze_cos', 'Jeszcze coś?', 'phr', 'YESH-cheh tsosh', 'Anything else?', 'Başqa bir şey?', 'Başka bir şey?', 'Jeszcze coś? — To wszystko.', 'Anything else? — That\'s all.', { forms: ['jeszcze', 'coś'] });
  v('shop', 'to_wszystko', 'To wszystko.', 'phr', 'toh FSHIST-koh', 'That\'s all.', 'Hamısı budur.', 'Hepsi bu.', 'Dziękuję, to wszystko.', 'Thank you, that\'s all.', { forms: ['wszystko'] });
  v('shop', 'gazowana', 'gazowana / niegazowana', 'adj', 'gah-zoh-VAH-nah', 'sparkling / still (water)', 'qazlı / qazsız', 'gazlı / gazsız', 'Woda niegazowana, proszę.', 'Still water, please.', { forms: ['gazowaną', 'niegazowaną'] });

  /* ---------- City & travel ---------- */
  v('city', 'lotnisko', 'lotnisko', 'n', 'lot-NEES-koh', 'airport', 'hava limanı', 'havalimanı', 'Lotnisko jest daleko.', 'The airport is far.');
  v('city', 'paszport', 'paszport', 'm', 'PAHSH-port', 'passport', 'pasport', 'pasaport', 'Paszport, proszę.', 'Passport, please.');
  v('city', 'autobus', 'autobus', 'm', 'ow-TOH-boos', 'bus', 'avtobus', 'otobüs', 'Gdzie jest autobus do centrum?', 'Where is the bus to the centre?');
  v('city', 'tramwaj', 'tramwaj', 'm', 'TRAHM-vai', 'tram', 'tramvay', 'tramvay', 'Tramwaj numer trzy.', 'Tram number three.');
  v('city', 'przystanek', 'przystanek', 'm', 'pshih-STAH-nek', 'stop (bus / tram)', 'dayanacaq', 'durak', 'Przystanek jest tam.', 'The stop is over there.');
  v('city', 'nastepny', 'następny przystanek', 'phr', 'nahs-TEMP-nih pshih-STAH-nek', 'next stop', 'növbəti dayanacaq', 'sonraki durak', 'Następny przystanek: Rynek.', 'Next stop: Market Square.', { forms: ['następny'] });
  v('city', 'centrum', 'centrum', 'n', 'TSEN-troom', 'city centre', 'mərkəz', 'merkez', 'Hostel jest w centrum.', 'The hostel is in the centre.');
  v('city', 'hostel', 'hostel', 'm', 'HOS-tel', 'hostel', 'hostel', 'hostel', 'Mieszkam w hostelu.', 'I live in a hostel.', { forms: ['hostelu'] });
  v('city', 'pokoj', 'pokój', 'm', 'POH-kooy', 'room', 'otaq', 'oda', 'Pokój numer dwanaście.', 'Room number twelve.');
  v('city', 'klucz', 'klucz', 'm', 'KLOOCH', 'key', 'açar', 'anahtar', 'Proszę, to jest klucz.', 'Here you are, this is the key.');
  v('city', 'numer', 'numer', 'm', 'NOO-mer', 'number', 'nömrə', 'numara', 'Jaki jest numer?', 'What is the number?');
  v('city', 'haslo', 'hasło', 'n', 'HAHS-woh', 'password', 'parol / şifrə', 'şifre', 'Hasło do Wi-Fi.', 'The Wi-Fi password.');
  v('city', 'telefon', 'telefon', 'm', 'teh-LEH-fon', 'phone', 'telefon', 'telefon', 'Masz telefon?', 'Do you have a phone?', { forms: ['telefonu'] });
  v('city', 'numer_telefonu', 'numer telefonu', 'phr', 'NOO-mer teh-leh-FOH-noo', 'phone number', 'telefon nömrəsi', 'telefon numarası', 'Proszę numer telefonu.', 'Your phone number, please.');
  v('city', 'rynek', 'Rynek', 'm', 'RIH-nek', 'market square', 'bazar meydanı', 'çarşı meydanı', 'Spotkajmy się na Rynku.', 'Let\'s meet at the Market Square.', { forms: ['rynku'] });
  v('city', 'ratusz', 'ratusz', 'm', 'RAH-toosh', 'town hall', 'bələdiyyə binası', 'belediye binası', 'To jest ratusz.', 'This is the town hall.');
  v('city', 'kosciol', 'kościół', 'm', 'KOSH-choow', 'church', 'kilsə', 'kilise', 'Gdzie jest kościół?', 'Where is the church?');
  v('city', 'miasto', 'miasto', 'n', 'MYAHS-toh', 'city, town', 'şəhər', 'şehir', 'Wrocław to piękne miasto.', 'Wrocław is a beautiful city.', { forms: ['mieście'] });
  v('city', 'ulica', 'ulica', 'f', 'oo-LEE-tsah', 'street', 'küçə', 'sokak / cadde', 'Na jakiej ulicy?', 'On which street?');
  v('city', 'krasnal', 'krasnal', 'm', 'KRAHS-nahl', 'dwarf (Wrocław\'s famous little figurines)', 'cırtdan', 'cüce', 'Tu jest krasnal!', 'There\'s a dwarf here!', { forms: ['krasnale', 'krasnali'] });
  v('city', 'tu', 'tu / tam', 'adv', 'TOO / TAHM', 'here / there', 'burada / orada', 'burada / orada', 'Tu jest sklep, a tam przystanek.', 'Here is the shop, and there is the stop.', { forms: ['tu', 'tam'] });
  v('city', 'prosto', 'prosto', 'adv', 'PROS-toh', 'straight ahead', 'düz', 'dümdüz / doğru', 'Proszę iść prosto.', 'Please go straight ahead.');
  v('city', 'w_lewo', 'w lewo / w prawo', 'phr', 'v LEH-voh / f PRAH-voh', 'to the left / to the right', 'sola / sağa', 'sola / sağa', 'Prosto i w lewo.', 'Straight and to the left.', { forms: ['lewo', 'prawo'] });
  v('city', 'dom', 'dom', 'm', 'DOM', 'house, home', 'ev', 'ev', 'Idę do domu.', 'I\'m going home.', { forms: ['domu'] });
  v('city', 'kot', 'kot', 'm', 'KOT', 'cat', 'pişik', 'kedi', 'To jest kot.', 'This is a cat.');

  /* ---------- Describing ---------- */
  v('desc', 'dobry', 'dobry / dobra / dobre', 'adj', 'DOB-rih', 'good (m / f / n)', 'yaxşı', 'iyi', 'Dobra kawa!', 'Good coffee!', { forms: ['dobry', 'dobra', 'dobre'] });
  v('desc', 'ladny', 'ładny / ładna / ładne', 'adj', 'WAHD-nih', 'pretty, nice', 'gözəl', 'güzel', 'Ratusz jest bardzo ładny.', 'The town hall is very pretty.', { forms: ['ładny', 'ładna', 'ładne'] });
  v('desc', 'duzy', 'duży / duża / duże', 'adj', 'DOO-zhih', 'big', 'böyük', 'büyük', 'Rynek jest duży.', 'The market square is big.', { forms: ['duży', 'duża', 'duże'] });
  v('desc', 'maly', 'mały / mała / małe', 'adj', 'MAH-wih', 'small', 'kiçik', 'küçük', 'Krasnal jest mały.', 'The dwarf is small.', { forms: ['mały', 'mała', 'małe'] });
  v('desc', 'nowy', 'nowy / nowa / nowe', 'adj', 'NOH-vih', 'new', 'yeni', 'yeni', 'Mam nowy numer.', 'I have a new number.', { forms: ['nowy', 'nowa', 'nowe'] });
  v('desc', 'stary', 'stary / stara / stare', 'adj', 'STAH-rih', 'old', 'köhnə / qoca', 'eski / yaşlı', 'Ratusz jest bardzo stary.', 'The town hall is very old.', { forms: ['stary', 'stara', 'stare'] });
  v('desc', 'bardzo', 'bardzo', 'adv', 'BAR-dzoh', 'very', 'çox', 'çok', 'Dziękuję bardzo!', 'Thank you very much!');
  v('desc', 'i', 'i', 'part', 'EE', 'and', 'və', 've', 'Chleb i woda.', 'Bread and water.');
  v('desc', 'ale', 'ale', 'part', 'AH-leh', 'but', 'amma', 'ama', 'Mówię po polsku, ale trochę.', 'I speak Polish, but a little.');
  v('desc', 'ten_ta_to', 'ten / ta / to', 'pron', 'TEN / TAH / TOH', 'this (m / f / n)', 'bu', 'bu', 'Ten krasnal, ta ulica, to miasto.', 'This dwarf, this street, this city.', { forms: ['ten', 'ta'] });

  /* ---------- index ---------- */
  const byId = {}, index = {};
  const clean = (s) => s.toLowerCase().replace(/[?!.…„”]/g, '').trim();
  list.forEach((w) => {
    byId[w.id] = w;
    w.pl.split(' / ').forEach((part) => { const c = clean(part); if (c && !c.includes(' ')) index[c] = index[c] || w.id; });
    (w.forms || []).forEach((f) => { const c = clean(f); index[c] = index[c] || w.id; });
  });

  const CATS = { greet: 'Greetings', polite: 'Politeness', intro: 'About me', q: 'Questions', class: 'Classroom', num: 'Numbers', cafe: 'Café', shop: 'Shopping', city: 'City', desc: 'Describing' };
  const TYPES = { mf: 'noun (m / f)', npl: 'noun (plural forms)', m: 'masculine noun', f: 'feminine noun', n: 'neuter noun', v: 'verb', adj: 'adjective', adv: 'adverb', phr: 'phrase', q: 'question word', num: 'number', pron: 'pronoun', part: 'conjunction' };

  PQ.Vocab = {
    list, byId, index, CATS, TYPES,
    /** translation in the player's chosen support language */
    tr(w) { const l = (PQ.G.p && PQ.G.p.lang) || 'en'; return w[l] || w.en; },
    lookup(token) { const id = index[clean(token)]; return id ? byId[id] : null; }
  };
})();
