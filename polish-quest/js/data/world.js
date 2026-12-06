/* Polish Quest — world: locations (map), characters, player origins. */
(function () {
  'use strict';
  const PQ = window.PQ;

  const locations = [
    // Chapter 1 — playable
    { id: 'lotnisko', name: 'Lotnisko', en: 'Wrocław Airport', x: 95, y: 455, chapter: 1, scene: 'airport' },
    { id: 'hostel', name: 'Hostel „Krasnal”', en: 'Hostel near the Old Town', x: 420, y: 405, chapter: 1, scene: 'hostel' },
    { id: 'kawiarnia', name: 'Kawiarnia', en: 'Café on Ruska Street', x: 565, y: 425, chapter: 1, scene: 'cafe' },
    { id: 'rynek', name: 'Rynek', en: 'Market Square & Town Hall', x: 505, y: 330, chapter: 1, scene: 'rynek' },
    { id: 'sklep', name: 'Sklep osiedlowy', en: 'Corner shop', x: 365, y: 300, chapter: 1, scene: 'shop' },
    { id: 'szkola', name: 'Szkoła językowa', en: 'Language school', x: 655, y: 335, chapter: 1, scene: 'school' },
    { id: 'salon', name: 'Salon telefoniczny', en: 'Phone shop', x: 610, y: 515, chapter: 1, scene: 'phone' },
    { id: 'wyspa', name: 'Wyspa Słodowa', en: 'Słodowa Island', x: 470, y: 195, chapter: 1, scene: 'island' },
    // Later chapters — visible on the map, locked
    { id: 'dworzec', name: 'Dworzec Główny', en: 'Main railway station', x: 560, y: 590, chapter: 2 },
    { id: 'tramwaj', name: 'Przystanek', en: 'Tram stop Plac Grunwaldzki', x: 790, y: 270, chapter: 2 },
    { id: 'hala', name: 'Hala Targowa', en: 'Market hall', x: 640, y: 225, chapter: 3 },
    { id: 'galeria', name: 'Galeria', en: 'Shopping centre', x: 735, y: 420, chapter: 3 },
    { id: 'ostrow', name: 'Ostrów Tumski', en: 'Cathedral Island', x: 820, y: 150, chapter: 4 },
    { id: 'uniwersytet', name: 'Uniwersytet', en: 'University', x: 560, y: 160, chapter: 5 },
    { id: 'biuro', name: 'Biuro', en: 'Office', x: 860, y: 480, chapter: 5 },
    { id: 'apteka', name: 'Apteka', en: 'Pharmacy', x: 300, y: 520, chapter: 6 },
    { id: 'urzad', name: 'Urząd', en: 'Government office', x: 250, y: 360, chapter: 6 },
    { id: 'szpital', name: 'Przychodnia', en: 'Clinic', x: 905, y: 340, chapter: 6 }
  ];

  /* Avatar params: skin, hair colour, hair style (short/long/bun/bald/curly), top colour, extra */
  const npcs = {
    tomasz: { name: 'Pan Tomasz', role: 'Border guard', formal: true, av: { skin: '#e8b996', hair: '#3b2a20', style: 'short', top: '#2f4a3a', extra: 'cap' } },
    ewa: { name: 'Pani Ewa', role: 'Airport information', formal: true, av: { skin: '#f1c7a5', hair: '#8a4b2a', style: 'bun', top: '#2446a8', extra: 'scarf' } },
    halina: { name: 'Pani Halina', role: 'Neighbour', formal: true, av: { skin: '#efc3a4', hair: '#c9c4bd', style: 'curly', top: '#8c3b4e', extra: 'glasses' } },
    kasia: { name: 'Kasia', role: 'Hostel reception', formal: true, av: { skin: '#f3cdb0', hair: '#d9a441', style: 'long', top: '#e0362c' } },
    bartek: { name: 'Bartek', role: 'Barista', formal: true, av: { skin: '#e2ad85', hair: '#4a3022', style: 'short', top: '#3d3530', extra: 'beard' } },
    ola: { name: 'Ola', role: 'Hostel volunteer · friend', formal: false, av: { skin: '#f4d0b5', hair: '#a0522d', style: 'long', top: '#1f8a70' } },
    agnieszka: { name: 'Pani Agnieszka', role: 'School secretary', formal: true, av: { skin: '#eec1a0', hair: '#2a1d17', style: 'bun', top: '#5b4b8a', extra: 'glasses' } },
    jurek: { name: 'Pan Jurek', role: 'City guide', formal: true, av: { skin: '#e4b08b', hair: '#9c9c9c', style: 'short', top: '#b5651d', extra: 'hat' } },
    zbyszek: { name: 'Pan Zbyszek', role: 'Shopkeeper', formal: true, av: { skin: '#e9b48f', hair: '#6b6b6b', style: 'bald', top: '#2d6a9f', extra: 'moustache' } },
    monika: { name: 'Pani Monika', role: 'Polish teacher', formal: true, av: { skin: '#f2c9ab', hair: '#5a3825', style: 'long', top: '#2446a8', extra: 'glasses' } },
    michal: { name: 'Pan Michał', role: 'Phone shop', formal: true, av: { skin: '#e6b591', hair: '#1f1a17', style: 'short', top: '#e0362c' } },
    diego: { name: 'Diego', role: 'Classmate · Spain', formal: false, av: { skin: '#d39b72', hair: '#1c1410', style: 'curly', top: '#f0a202' } },
    mariam: { name: 'Mariam', role: 'Classmate · Georgia', formal: false, av: { skin: '#e2b08c', hair: '#120d0b', style: 'long', top: '#7a2e8e' } },
    dyrektor: { name: 'Pan Krzysztof', role: 'School director', formal: true, av: { skin: '#eab995', hair: '#bdb7ae', style: 'short', top: '#1b1d24', extra: 'tie' } },
    you: { name: 'You', role: '', formal: false, av: { skin: '#e8b996', hair: '#2a1d17', style: 'short', top: '#2446a8' } }
  };

  /* Origins with the Polish genitive needed for „Jestem z …” */
  const countries = [
    { id: 'az', en: 'Azerbaijan', pl: 'Azerbejdżan', z: 'z Azerbejdżanu' },
    { id: 'tr', en: 'Turkey', pl: 'Turcja', z: 'z Turcji' },
    { id: 'ua', en: 'Ukraine', pl: 'Ukraina', z: 'z Ukrainy' },
    { id: 'ge', en: 'Georgia', pl: 'Gruzja', z: 'z Gruzji' },
    { id: 'kz', en: 'Kazakhstan', pl: 'Kazachstan', z: 'z Kazachstanu' },
    { id: 'by', en: 'Belarus', pl: 'Białoruś', z: 'z Białorusi' },
    { id: 'in', en: 'India', pl: 'Indie', z: 'z Indii' },
    { id: 'gb', en: 'the United Kingdom', pl: 'Wielka Brytania', z: 'z Wielkiej Brytanii' },
    { id: 'us', en: 'the United States', pl: 'Stany Zjednoczone', z: 'ze Stanów Zjednoczonych' },
    { id: 'de', en: 'Germany', pl: 'Niemcy', z: 'z Niemiec' },
    { id: 'es', en: 'Spain', pl: 'Hiszpania', z: 'z Hiszpanii' },
    { id: 'it', en: 'Italy', pl: 'Włochy', z: 'z Włoch' },
    { id: 'fr', en: 'France', pl: 'Francja', z: 'z Francji' },
    { id: 'br', en: 'Brazil', pl: 'Brazylia', z: 'z Brazylii' },
    { id: 'ng', en: 'Nigeria', pl: 'Nigeria', z: 'z Nigerii' },
    { id: 'ph', en: 'the Philippines', pl: 'Filipiny', z: 'z Filipin' }
  ];

  PQ.World = {
    locations, npcs, countries,
    loc(id) { return locations.find((l) => l.id === id); },
    npc(id) { return npcs[id] || npcs.you; },
    chapterNames: { 1: 'Welcome to Poland', 2: 'First Days in Wrocław', 3: 'Everyday Life', 4: 'Social Life', 5: 'Work and Education', 6: 'Independent Living', 7: 'Becoming Fluent' }
  };
})();
