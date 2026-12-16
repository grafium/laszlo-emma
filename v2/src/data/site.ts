// Minden közös szöveg és adat egy helyen.

export const contact = {
  phone: '+36 70 454 1389',
  phoneHref: 'tel:+36704541389',
  email: 'Laszlo.Emma@oc.hu',
  emailHref: 'mailto:Laszlo.Emma@oc.hu',
  hours: 'Hétfőtől péntekig, 9:00 és 18:00 között',
  office: 'Otthon Centrum, Marina parti iroda',
  addressLine1: '1138 Budapest, XIII. kerület',
  addressLine2: 'Úszódaru utca 3., N lépcsőház, fszt. Üz-2.',
  mapHref: 'https://www.google.com/maps/search/?api=1&query=Budapest+%C3%9Aszódaru+utca+3',
  ocProfile: 'https://www.oc.hu/munkatarsaink/laszlo-emma',
  ocHome: 'https://www.oc.hu',
  facebook: '/laszloemmaingatlan',
  facebookHref: 'https://www.facebook.com/laszloemmaingatlan',
  instagram: '@laszloemmaingatlan',
  instagramHref: 'https://www.instagram.com/laszloemmaingatlan/',
};

export const nav = [
  { href: '/', label: 'Kezdőlap', num: '01' },
  { href: '/rolam', label: 'Rólam', num: '02' },
  { href: '/tortenetem', label: 'Történetem', num: '03' },
  { href: '/szakteruletek', label: 'Szakterületek', num: '04' },
  { href: '/szolgaltatasok', label: 'Szolgáltatások', num: '05' },
  { href: '/referenciak', label: 'Referenciák', num: '06' },
  { href: '/kapcsolat', label: 'Kapcsolat', num: '07' },
];

export const stats = [
  { value: 6, decimals: 0, prefix: '', suffix: ' év', label: 'tapasztalat az ingatlanpiacon' },
  { value: 2, decimals: 0, prefix: '', suffix: ' Mrd Ft+', label: 'értékben értékesített ingatlan' },
  { value: 60, decimals: 0, prefix: 'max. ', suffix: ' nap', label: 'alatt jellemzően gazdára talál az otthona' },
  { value: 9.3, decimals: 1, prefix: '', suffix: ' / 10', label: 'ügyfélértékelés az Otthon Centrumnál' },
];

export const heroStats = [
  { value: 2, decimals: 0, prefix: '', suffix: ' Mrd Ft+', label: 'értékesített ingatlanérték' },
  { value: 60, decimals: 0, prefix: 'max. ', suffix: ' nap', label: 'jellemző értékesítési idő' },
  { value: 9.3, decimals: 1, prefix: '', suffix: ' / 10', label: 'ügyfélértékelés' },
];

export const testimonials = [
  {
    score: '10/10',
    name: 'P. Gábor',
    initial: 'G',
    role: 'Lakásvásárlás',
    text: 'Emmától professzionális segítseget kaptunk. Egy lakás kiválasztása, megvasárlása nem könnyű feladat, nehéz döntés, sok stresszel jár. Ebben a folyamatban volt segitségünkre Emma, tanácsaival elősegítettet a döntési folyamatot, előkeszitette a lépéseket, segitette a kommunikácioban az eladóval. Szívesen ajánlom tanácsadónak. Hozzáteszem ez a 2. lakásom, amit az OC közvetítésével vásároltam.',
  },
  {
    score: '10/10',
    name: 'H. Anikó',
    initial: 'A',
    role: 'Ügyfél',
    text: 'Nagyon készséges, pontos és gyorsan cselekszik. A felmerülő kérdésekre gyorsan és prcízen válaszol. Megjelenése is kellemes benyomást tesz, ápolt és jól öltözött.',
  },
  { score: '10/10', name: 'H. Zsuzsanna', initial: 'Z', role: 'Ügyfél', text: 'Emma kedves és segítőkész. Ajánlom őt mindenkinek.' },
  {
    score: '10/10',
    name: 'Sz. Emília',
    initial: 'E',
    role: 'Ügyfél',
    text: 'Nagyon kedves barátságos személyiség kérdésemre pontos válaszokat kaptam.',
  },
  { score: '10/10', name: 'M. Máté', initial: 'M', role: 'Ügyfél', text: 'Gyors, rugalmas, 100% ajánlott' },
  { score: '10/10', name: 'K.-T. Zsófia', initial: 'Z', role: 'Ügyfél', text: 'Profi és segitőkész!' },
  { score: '10/10', name: 'S. S. Edit', initial: 'E', role: 'Ügyfél', text: 'Kedves és precíz!' },
  { score: '10/10', name: 'Top Trade', initial: 'T', role: 'Céges ügyfél', text: 'Korrekt megbízható' },
  {
    score: '9/10',
    name: 'M. Emese',
    initial: 'E',
    role: 'Ügyfél',
    text: 'Emma kedves, segítőkész volt könnyű volt vele a kommunikáció.',
  },
  { score: '10/10', name: 'T. Róbert', initial: 'R', role: 'Ügyfél', text: 'Szuper.' },
];

export const homeServices = [
  {
    title: 'Ingyenes konzultáció & stratégia',
    text: 'Felmérjük céljait, ingatlana erősségeit és az aktuális piaci helyzetet. Ebből születik meg a személyre szabott értékesítési terv, díjmentesen.',
  },
  {
    title: 'Piaci értékelés & árazás',
    text: 'Összehasonlító piaci elemzéssel határozzuk meg azt az árat, amely vonzza a vevőket, és mégsem hagy pénzt az asztalon.',
  },
  {
    title: 'Prémium megjelenés',
    text: 'Igényes fotók, pontos és érzelmekre ható leírás, kiemelt hirdetés. Az első benyomás dönt, ezért gondoskodom róla, hogy az Öné kitűnjön.',
  },
  {
    title: 'Közösségi média kampány',
    text: 'Minden csatornán jelen vagyok, és ott is megmozgatom ingatlanát, ahol a vevők a mindennapjaikat töltik.',
  },
  {
    title: 'Vevőszűrés & tárgyalás',
    text: 'Csak komoly, felkészült érdeklődőkkel töltjük az idejét, a tárgyalóasztalnál pedig határozottan képviselem az érdekeit.',
  },
  {
    title: 'Teljes körű ügyintézés',
    text: 'Jogi, pénzügyi és energetikai háttérrel kísérem a folyamatot az adásvételi szerződéstől egészen a kulcsátadásig.',
  },
];

export const method = [
  { title: 'Ismerkedés & stratégia', text: 'Díjmentes konzultáció, az ingatlan személyes felmérése, a céljai és az ütemterv rögzítése.' },
  {
    title: 'Árazás & előkészítés',
    text: 'Piaci összehasonlító elemzés, a dokumentumok rendezése és az energetikai tanúsítvány előkészítése.',
  },
  {
    title: 'Marketing & bemutatás',
    text: 'Profi hirdetés, közösségi média kampány, az OC hálózat és a partnerközvetítők bevonása, bejárások.',
  },
  {
    title: 'Tárgyalás & lezárás',
    text: 'Ajánlatok kezelése, tárgyalás, szerződéskötés, hitelügyintézési támogatás és kulcsátadás.',
  },
];

export const keywords = [
  'Marina Part',
  'Használt & újszerű ingatlanok',
  'Díjmentes konzultáció',
  'Közösségi média marketing',
  'Otthon Centrum hálózat',
  'XIII. kerület',
  'Precizitás',
  'Bizalom',
];
