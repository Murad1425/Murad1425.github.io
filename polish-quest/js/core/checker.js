/* Polish Quest — answer checker with diacritic tolerance, typo tolerance and
   rule-based explanations of the most common beginner mistakes. */
(function () {
  'use strict';
  const PQ = window.PQ, U = PQ.U;

  /* Each rule: pattern on the learner's normalised answer → explanation.
     A rule only fires if the expected answer does NOT itself match the pattern. */
  const RULES = [
    { tag: 'mieć', re: /\b(ja )?mieć\b/, title: 'Conjugate „mieć”',
      text: 'In Polish, the verb mieć (to have) changes depending on the subject. Ja mam = I have, ty masz = you have, on / ona ma = he / she has.' },
    { tag: 'być', re: /\b(ja )?być\b/, title: 'Conjugate „być”',
      text: 'Być (to be) is irregular: jestem, jesteś, jest, jesteśmy, jesteście, są. „I am” = jestem.' },
    { tag: 'koniugacja', re: /\b(pracować|mówić|mieszkać|rozumieć|studiować|nazywać)\b/, title: 'Use the conjugated verb',
      text: 'The dictionary form (infinitive) ends in -ć. For „I …” use the conjugated form: pracuję, mówię, mieszkam, rozumiem, studiuję.' },
    { tag: 'biernik', re: /\b(poproszę|poprosze|proszę|prosze) (kawa|herbata|woda|bułka|bulka|karta|torba|kanapka)\b|^(kawa|herbata|woda|karta) prosz/, title: 'Accusative after „poproszę”',
      text: 'After „poproszę” (I would like) the noun goes into the accusative. Feminine nouns ending in -a change -a → -ę: kawa → kawę, woda → wodę, herbata → herbatę, karta → kartę.' },
    { tag: 'dopełniacz', re: /\b(z|ze) (polska|turcja|ukraina|gruzja|hiszpania|azerbejdżan|azerbejdzan|kazachstan|niemcy|indie|francja|włochy|nigeria|brazylia|białoruś|wielka brytania|stany zjednoczone)\b/, title: '„z” + genitive',
      text: 'The preposition „z” (from) needs the genitive case: z Polski, z Turcji, z Azerbejdżanu, z Ukrainy. Learn your own country as one fixed chunk.' },
    { tag: 'wiek', re: /\bjestem (\d+|dwadzieścia|trzydzieści|czterdzieści|pięćdziesiąt|sześćdziesiąt|osiemnaście|dziewiętnaście)/, title: 'Age uses „mieć”',
      text: 'Polish says your age with „mieć” (to have): Mam 30 lat — literally „I have 30 years”.' },
    { tag: 'się', re: /\bnazywam(?! się| sie)\b/, title: 'Keep „się”',
      text: '„Nazywać się” is a reflexive verb — „się” always stays: Nazywam się Anna. Jak się Pan nazywa?' },
    { tag: 'formalność', re: /\b(jak się nazywasz|skąd jesteś|jak się masz|a ty)\b/, onlyIfExpected: /\b(pan|pani)\b/, title: 'Formal vs informal',
      text: 'This situation is formal. Use Pan (to a man) / Pani (to a woman) with the 3rd-person verb: „Jak się Pan nazywa?”, „A Pani?”. Save „ty” for friends.' },
    { tag: 'we', re: /\bw wrocławiu\b|\bw wroclawiu\b/, title: '„w” → „we”',
      text: 'Before a word that starts with w + consonant, „w” becomes „we” for easier pronunciation: we Wrocławiu, we wtorek.' },
    { tag: 'liczebnik', re: /\b(dwa|trzy|cztery) (kawy|herbaty|wody)\b|\bdwie kawa\b/, title: 'Numbers with feminine nouns',
      text: 'Kawa is feminine, so 2 = „dwie”: dwie kawy. With 2–4 the noun takes the plural: dwie kawy, trzy herbaty.' },
    { tag: 'narzędnik', re: /\bjestem (student|studentka|nauczyciel|nauczycielka|lekarz|inżynier|programista)\b/, title: 'Instrumental after „jestem”',
      text: 'Jestem + profession uses the instrumental case: Jestem studentem (m) / studentką (f), Jestem nauczycielem / nauczycielką.' }
  ];

  // JS \b is ASCII-only; rebuild every rule with a Unicode-aware word boundary.
  const B = '(?:(?<!\\p{L})(?=\\p{L})|(?<=\\p{L})(?!\\p{L}))';
  RULES.forEach((r) => {
    r.re = new RegExp(r.re.source.split('\\b').join(B), 'u');
    if (r.onlyIfExpected) r.onlyIfExpected = new RegExp(r.onlyIfExpected.source.split('\\b').join(B), 'u');
  });

  function variants(answers) {
    return (answers || []).map((a) => PQ.G.tpl(a));
  }

  /**
   * @returns {status:'correct'|'accent'|'typo'|'wrong', best, note, rule}
   */
  function check(input, answers) {
    const list = variants(answers);
    const raw = U.norm(input);
    if (!raw) return { status: 'empty', best: list[0] };
    const tries = [raw];
    if (raw.startsWith('ja ')) tries.push(raw.slice(3));

    for (let t = 0; t < tries.length; t++) {
      const inp = tries[t];
      const note = t === 1 ? 'Tip: Polish usually drops „ja” — the verb ending already shows who is speaking.' : '';
      for (const a of list) {
        const na = U.norm(a);
        if (inp === na) return { status: 'correct', best: a, note };
      }
      for (const a of list) {
        const na = U.norm(a);
        if (U.stripDia(inp) === U.stripDia(na)) {
          return { status: 'accent', best: a, note: (note ? note + ' ' : '') + 'Watch the Polish letters (ą ć ę ł ń ó ś ź ż) — they change pronunciation and sometimes meaning.' };
        }
      }
    }

    // Grammar rules come before typo tolerance: "kawa" vs "kawę" is grammar, not a typo.
    const expectedNorm = list.map(U.norm).join(' | ');
    for (const r of RULES) {
      if (r.re.test(raw) && !r.re.test(expectedNorm)) {
        if (r.onlyIfExpected && !r.onlyIfExpected.test(expectedNorm)) continue;
        return { status: 'wrong', best: list[0], rule: r };
      }
    }
    // age-form rule: lat / lata / rok mismatch
    const ageExp = expectedNorm.match(/\b(lat|lata|rok)\b/);
    const ageInp = raw.match(/\b(lat|lata|rok)\b/);
    if (ageExp && ageInp && ageExp[1] !== ageInp[1]) {
      return { status: 'wrong', best: list[0], rule: { tag: 'wiek', title: 'lat or lata?', text: 'After 2, 3, 4 (and 22–24, 32–34…) use „lata”: Mam 23 lata. After 5–21, 25–31… use „lat”: Mam 30 lat. 1 = „rok”.' } };
    }

    // small typo tolerance on longer answers
    for (const a of list) {
      const na = U.stripDia(U.norm(a)), ni = U.stripDia(raw);
      const d = U.lev(ni, na);
      if (na.length >= 6 && d <= (na.length >= 14 ? 2 : 1)) return { status: 'typo', best: a, note: 'Small typo — the correct spelling is shown above.' };
    }
    return { status: 'wrong', best: list[0] };
  }

  PQ.Checker = { check, RULES, ok: (r) => r.status === 'correct' || r.status === 'accent' || r.status === 'typo' };
})();
