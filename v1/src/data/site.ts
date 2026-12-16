// Központi adatok: egy helyen módosítható minden elérhetőség és tartalmi alapadat.

export const site = {
  name: 'László Emma',
  firstName: 'Emma',
  role: 'Otthonszakértő',
  tagline: 'Ingatlanértékesítés Budapesten: Marina Part és XIII. kerület',
  phone: '+36 70 454 1389',
  phoneHref: 'tel:+36704541389',
  email: 'Laszlo.Emma@oc.hu',
  office: {
    name: 'Otthon Centrum, Marina parti iroda',
    street: 'Úszódaru utca 3., N lépcsőház, fszt. Üz-2.',
    city: '1138 Budapest, XIII. kerület',
    hours: 'Hétfőtől péntekig, 9:00 és 18:00 között',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Budapest+%C3%9Aszódaru+utca+3',
    mapsEmbed:
      'https://maps.google.com/maps?q=Budapest%2C%20%C3%9Aszódaru%20utca%203&z=15&output=embed',
  },
  ocProfile: 'https://www.oc.hu/munkatarsaink/laszlo-emma',
  rating: '9.3',
  // A közösségi média profilok linkjei. Amelyik ki van töltve, az megjelenik a láblécben
  // és a kapcsolat oldalon. Pl.: instagram: 'https://www.instagram.com/felhasznalonev'
  social: {
    facebook: '',
    instagram: '',
    tiktok: '',
    youtube: '',
    linkedin: '',
  } as Record<string, string>,
};

export const nav = [
  { href: '/', label: 'Kezdőlap' },
  { href: '/rolam', label: 'Rólam' },
  { href: '/tortenetem', label: 'Történetem' },
  { href: '/szakteruletek', label: 'Szakterületek' },
  { href: '/szolgaltatasok', label: 'Szolgáltatások' },
  { href: '/referenciak', label: 'Referenciák' },
  { href: '/kapcsolat', label: 'Kapcsolat' },
];

export const stats = [
  { value: 6, decimals: 0, prefix: '', suffix: ' év', label: 'tapasztalat az ingatlanpiacon' },
  { value: 2, decimals: 0, prefix: '', suffix: ' Mrd Ft+', label: 'értékben értékesített ingatlan' },
  { value: 60, decimals: 0, prefix: 'max. ', suffix: ' nap', label: 'alatt jellemzően gazdára talál az otthona' },
  { value: 9.3, decimals: 1, prefix: '', suffix: ' / 10', label: 'ügyfélértékelés az Otthon Centrumnál' },
];

// Valós ügyfélvélemények László Emma Otthon Centrum profiljáról (oc.hu).
// A nevek adatvédelmi okból rövidítve szerepelnek.
export const testimonials = [
  {
    name: 'P. Gábor',
    score: 10,
    context: 'Lakásvásárlás',
    text: 'Emmától professzionális segítseget kaptunk. Egy lakás kiválasztása, megvasárlása nem könnyű feladat, nehéz döntés, sok stresszel jár. Ebben a folyamatban volt segitségünkre Emma, tanácsaival elősegítettet a döntési folyamatot, előkeszitette a lépéseket, segitette a kommunikácioban az eladóval. Szívesen ajánlom tanácsadónak. Hozzáteszem ez a 2. lakásom, amit az OC közvetítésével vásároltam.',
  },
  {
    name: 'H. Anikó',
    score: 10,
    context: 'Ügyfél',
    text: 'Nagyon készséges, pontos és gyorsan cselekszik. A felmerülő kérdésekre gyorsan és prcízen válaszol. Megjelenése is kellemes benyomást tesz, ápolt és jól öltözött.',
  },
  {
    name: 'H. Zsuzsanna',
    score: 10,
    context: 'Ügyfél',
    text: 'Emma kedves és segítőkész. Ajánlom őt mindenkinek.',
  },
  {
    name: 'Sz. Emília',
    score: 10,
    context: 'Ügyfél',
    text: 'Nagyon kedves barátságos személyiség kérdésemre pontos válaszokat kaptam.',
  },
  {
    name: 'M. Máté',
    score: 10,
    context: 'Ügyfél',
    text: 'Gyors, rugalmas, 100% ajánlott',
  },
  {
    name: 'K.-T. Zsófia',
    score: 10,
    context: 'Ügyfél',
    text: 'Profi és segitőkész!',
  },
  {
    name: 'S. S. Edit',
    score: 10,
    context: 'Ügyfél',
    text: 'Kedves és precíz!',
  },
  {
    name: 'Top Trade',
    score: 10,
    context: 'Céges ügyfél',
    text: 'Korrekt megbízható',
  },
  {
    name: 'M. Emese',
    score: 9,
    context: 'Ügyfél',
    text: 'Emma kedves, segítőkész volt könnyű volt vele a kommunikáció.',
  },
  {
    name: 'T. Róbert',
    score: 10,
    context: 'Ügyfél',
    text: 'Szuper.',
  },
];

export const trainings = [
  'Ingatlanpiaci összehasonlító elemzés készítése',
  'Energetikai tanúsítvány előkészítése',
  'Általános otthontanácsadó',
  'Önismeret',
];

// Képforrások (a CC BY-SA licenc a szerző feltüntetését kéri)
export const credits = {
  marinaLakopark: {
    author: 'Christo',
    license: 'CC BY-SA 4.0',
    url: 'https://commons.wikimedia.org/wiki/File:Budapest,_Marina_Part_Lak%C3%B3park.jpg',
  },
  marinaObuda: {
    author: 'Globetrotter19',
    license: 'CC BY-SA 4.0',
    url: 'https://commons.wikimedia.org/wiki/File:%27%C3%93budai-sziget%27_Bootstation,_Geb%C3%A4udekomplex_%27Marina_part%27_2023_%C3%93budaisziget.jpg',
  },
  vizafogo: {
    author: 'Globetrotter19',
    license: 'CC BY-SA 4.0',
    url: 'https://commons.wikimedia.org/wiki/File:Motorboot,_Vizafog%C3%B3_von_%C3%93budaisziget,_2023_Budapest.jpg',
  },
};
