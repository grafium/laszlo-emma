# László Emma – otthonszakértő portfólió (Astro)

Többoldalas, statikus portfólió weboldal Astro keretrendszerrel.

- **Színek:** a laszloemma.com palettája (`#993955` bordó, `#FCE4D8` barack, `#E5AEB0` rózsa, `#5E1F35` mély bordó, `#2B2023` tinta).
- **Szövegek:** a korábbi (Netlify) oldal szövegei, változatlanul.
- **Design:** Apple-elvek (apple-design skill): áttetsző fejléc, rendszerbetűtípus méretfüggő betűközzel, rugó-alapú, bármikor megszakítható mozgás, csökkentett mozgás / átlátszóság / magas kontraszt támogatása.

## Oldalak

| Útvonal | Oldal |
| --- | --- |
| `/` | Kezdőlap |
| `/rolam` | Rólam |
| `/tortenetem` | Történetem |
| `/szakteruletek` | Szakterületek |
| `/szolgaltatasok` | Szolgáltatások (GYIK-kel) |
| `/referenciak` | Referenciák |
| `/kapcsolat` | Kapcsolat (űrlap, amely kitöltött levelet nyit meg) |

## Parancsok

```sh
npm install
npm run dev      # fejlesztői szerver: http://localhost:4321
npm run build    # statikus kimenet a dist/ mappába
npm run preview  # a build megtekintése
```

## Webcím, keresők, megosztás

Az oldal címe az `astro.config.mjs` `site` sorában van (most: `https://v2.laszloemma.hu`).
Ha saját domain lesz, ezt az egy sort kell átírni, és újra buildelni: ebből készül a `sitemap-index.xml`, a
`robots.txt`, az oldalak kanonikus címe és a megosztási kép teljes címe.

- `public/og-image.jpg` – a kép, ami Facebookon, Messengerben megosztott linknél megjelenik (1200×630).
  A kép alatti rövid szöveg oldalanként a `share` attribútum (a `description` a Google-nek szól, az maradhat hosszabb).
- `public/_headers` – Cloudflare Workers (és Netlify): a `/_astro/` fájlok egy évig a böngészőben maradhatnak.
- A Kezdőlap a Google-nek szóló cégadatokat is tartalmazza (név, telefon, iroda címe, nyitvatartás).

## Fotók cseréje

A portré (`src/assets/emma.jpg`) a Kezdőlapon és a Rólam oldalon szerepel. A többi kép a `src/assets/photos/`
mappában van. Build közben minden kép automatikusan AVIF/WebP formátumba és több méretre optimalizálódik.
Ha van saját fotó (például egy eladott Marina parti lakásról), cserélje le a megfelelő fájlt ugyanazon a néven,
vagy tegye be az új képet, importálja, és adja át az `image` attribútumnak:

```astro
---
import lakas from '../assets/photos/lakas.jpg';
---
<Visual image={lakas} ratio="4 / 3" focus="50% 40%" label="Világos nappali a Marina Parton" />
```

A `ratio` a képkeret alakja (szélesség / magasság). A `focus` adja meg, a kép melyik része maradjon látható vágáskor (vízszintes %, függőleges %).
Build közben a kép a keret alakjára vágódik a `focus` körül (`src/image-service.ts`), így csak a látható rész töltődik le.
A `label` a kép leírása (alt szöveg): mindig azt írja le, ami ténylegesen látszik a képen.

### Képforrások

Az `oc-iroda.webp` (az Otthon Centrum Marina parti irodája, a Kezdőlap és a Rólam oldal „Otthon Centrum hálózat”
szakaszában) saját fotó, a megbízótól kaptuk.

A többi 19 fotó az [Unsplash](https://unsplash.com/license) oldaláról származik, ingyenes Unsplash-licenccel
(kereskedelmi célra is szabadon használható, feltüntetés nem kötelező). Mindegyik valódi fényképezőgéppel
vagy telefonnal készült (EXIF-adat alapján), és egy kivételével Budapesten (a fotó adatlapján megadott helyszín).
A kivétel a `phone-apps.jpg`: olyan budapesti fotó nem volt, amelyen a telefonon látszanak az appok.

A „Digitális jelenlét” csatornáinál a Facebook, Instagram, TikTok és YouTube logó a
[Simple Icons](https://simpleicons.org) csomagból jön (CC0 licenc), a platformok saját színével.

A többi ikon a [Phosphor](https://phosphoricons.com) készletből jön (MIT licenc, „regular” vastagság; a csillag és
az idézőjel a kitöltött változat). Új ikon: a `src/components/Icon.astro` fájlban kell importálni a nevével.

| Fájl | Hol szerepel | Fotós | Unsplash |
| --- | --- | --- | --- |
| armchair-plant.jpg | Kezdőlap, bemutatkozás | Konrad Koller | [v9yn_tMLpiE](https://unsplash.com/photos/v9yn_tMLpiE) |
| balcony-ivy.jpg | Kezdőlap, bemutatkozás (kis kép) | Konrad Koller | [u4JAHTowUWM](https://unsplash.com/photos/u4JAHTowUWM) |
| danube-chain-bridge.jpg | Kezdőlap, Marina Part | Thomas Winkler | [Rxq6wvbPuJI](https://unsplash.com/photos/Rxq6wvbPuJI) |
| phone-apps.jpg | Kezdőlap, digitális jelenlét (nem Budapesten készült, lásd fent) | William Hook | [9e9PD9blAto](https://unsplash.com/photos/9e9PD9blAto) |
| living-window.jpg | Rólam | Isaac Wolff | [8REET5uK-lo](https://unsplash.com/photos/8REET5uK-lo) |
| danube-parliament-dusk.jpg | Rólam, idézet | Leonhard Niederwimmer | [ys9pCAPX15E](https://unsplash.com/photos/ys9pCAPX15E) |
| danube-dusk-tall.jpg | Történetem, fejléc | Keszthelyi Timi | [ezUDjYy17EA](https://unsplash.com/photos/ezUDjYy17EA) |
| parliament-night.jpg | Történetem, idézet | Leonhard Niederwimmer | [KiUE0O5pVeI](https://unsplash.com/photos/KiUE0O5pVeI) |
| budapest-rooftops.jpg | Történetem | Gabriel Miklós | [DneGjEkhXXE](https://unsplash.com/photos/DneGjEkhXXE) |
| parliament-tall.jpg | Szakterületek, fejléc | detait | [mejkjmIPWYk](https://unsplash.com/photos/mejkjmIPWYk) |
| modern-green.jpg | Szakterületek, Marina Part | Balázs | [yaZn_EBpW9w](https://unsplash.com/photos/yaZn_EBpW9w) |
| courtyard-gang.jpg | Szakterületek, használt lakások | Linoleum Creative Collective | [SnnLm4ILq5E](https://unsplash.com/photos/SnnLm4ILq5E) |
| modern-white.jpg | Szakterületek, újszerű ingatlanok | Norbert Levajsics | [t4YuG0PQX6A](https://unsplash.com/photos/t4YuG0PQX6A) |
| parliament-from-buda.jpg | Szakterületek, panorámás lakások | Ervin Lukacs | [sMyQb3i9bNA](https://unsplash.com/photos/sMyQb3i9bNA) |
| door-yellow-house.jpg | Szolgáltatások, fejléc | Sebastian Herrmann | [ssiF0TyaJzk](https://unsplash.com/photos/ssiF0TyaJzk) |
| desk-window.jpg | Szolgáltatások, 01 Stratégia | Tomi Vadász | [rGmCCFcGwjM](https://unsplash.com/photos/rGmCCFcGwjM) |
| interior-chandelier.jpg | Szolgáltatások, 02 Marketing | Adrian Botica | [jGPXzSUE2uI](https://unsplash.com/photos/jGPXzSUE2uI) |
| door-arched.jpg | Szolgáltatások, 03 Lezárás | Reza Bina | [o36uH0put6Q](https://unsplash.com/photos/o36uH0put6Q) |
| danube-panorama-tall.jpg | Kapcsolat, fejléc | Krisztian Tabori | [zC2nZDiv7YI](https://unsplash.com/photos/zC2nZDiv7YI) |

## Logó

A `brand/` mappa (nem kerül fel az oldalra):

- `le-ingatlan-logo-eredeti.jpg` – a kapott logó.
- `le-ingatlan-logo.svg` – ugyanez vektorosan, átlátszó háttérrel, bármekkora méretben éles (nyomtatáshoz is).
- `le-ingatlan-jel.svg` – csak a ház + LE + kulcs jel, felirat nélkül.

Az oldalon a jel a fejlécben és a láblécben szerepel (`src/components/LogoMark.astro`). A böngészőfül ikonja
`public/favicon.svg` és `public/favicon.ico`, a telefon kezdőképernyőjére mentett ikon
`public/apple-touch-icon.png`, a Google-nek szóló logó `public/logo.png`.

## Szerkezet

- `src/data/site.ts` – elérhetőségek, menü, statisztikák, ügyfélvélemények
- `src/styles/global.css` – design tokenek és alapstílusok
- `src/components/` – fejléc + mobil menü, telefon gomb, lábléc, CTA, statisztika, karusszel, fotókeret (`Visual`)
- `src/scripts/spring.ts` – kis, megszakítható rugó (csillapítás + válaszidő), lendület-vetítés, gumiszalag-hatás
- `src/scripts/menu.ts` – mobil menü nyitása, zárása
- `src/scripts/carousel.ts` – lendülettel dobható vélemény-karusszel

## Cloudflare Workers (v2.laszloemma.hu)

Az oldal statikus Cloudflare Workerként fut (`wrangler.jsonc`, Worker neve: `laszloemma-v2`, csak a `dist/` fájlokat szolgálja ki).

- **Kézi telepítés:** `npx wrangler login`, majd `npm run deploy` (build + `wrangler deploy`).
- **Automatikus (Workers Builds):** Cloudflare Dashboard → Workers & Pages → Create → Import a repository → `grafium/laszlo-emma`,
  Root directory: `v2`, Build command: `npm run build`, Deploy command: `npx wrangler deploy`. Ezután minden pushra újra települ.
- A `v2.laszloemma.hu` Custom Domainként van beállítva: a DNS-rekordot és a tanúsítványt a Cloudflare hozza létre,
  ha a `laszloemma.hu` zóna ugyanabban a Cloudflare fiókban van.
