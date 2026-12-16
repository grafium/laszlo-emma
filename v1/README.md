# László Emma – Otthonszakértő weboldal

Többoldalas, reszponzív bemutatkozó weboldal [Astro](https://astro.build) keretrendszerben.

## Oldalak

| Útvonal | Oldal |
| --- | --- |
| `/` | Kezdőlap |
| `/rolam` | Rólam |
| `/tortenetem` | Történetem |
| `/szakteruletek` | Szakterületek |
| `/szolgaltatasok` | Szolgáltatások (GYIK-kel) |
| `/referenciak` | Referenciák (valós OC-értékelések) |
| `/kapcsolat` | Kapcsolat (űrlap + térkép) |

Minden oldalon látható a jobb alsó sarokban lebegő **hívás gomb** (`tel:` link).

## Futtatás

A gépen a Node.js hordozható változata van telepítve ide: `C:\Users\feren\tools\node`.
Ha a `node` parancs nem érhető el, egy PowerShell ablakban előbb add hozzá az útvonalhoz:

```powershell
$env:PATH = "C:\Users\feren\tools\node;" + $env:PATH
```

```powershell
npm run dev       # fejlesztői szerver: http://localhost:4321
npm run build     # éles build a dist/ mappába
npm run preview   # az éles build megtekintése
```

A `dist/` mappa tartalma bármely statikus tárhelyre feltölthető (Netlify, Vercel, Cloudflare Pages, cPanel stb.).

## Tartalom szerkesztése

- **Elérhetőségek, statisztikák, vélemények, közösségi média linkek:** `src/data/site.ts`
  - A `social` résznél add meg Emma Facebook / Instagram / TikTok / YouTube / LinkedIn profiljának URL-jét – a kitöltött linkek automatikusan megjelennek a láblécben és a Kapcsolat oldalon.
- **Végleges domain:** `astro.config.mjs` → `site`
- **Színek, betűk, animációk:** `src/styles/global.css`
- **Képek:** `src/assets/images/` (az Astro automatikusan WebP-be optimalizálja őket)

## Animációk

- Oldalváltási átmenetek (Astro View Transitions)
- Görgetésre beúszó elemek, függöny-effektes képek, szavankénti címsor-animáció
- Számláló statisztikák, futó szalag, forgó jelvény, lebegő kártyák
- Parallax képek és görgetési folyamatjelző (modern böngészőkben)
- Pulzáló, csörgő hívás gomb
- A „csökkentett mozgás” rendszerbeállítást tiszteletben tartja

## Képforrások

- Emma portréja és az OC Marina parti iroda fotója: Otthon Centrum (oc.hu)
- Marina Part fotók: Wikimedia Commons, CC BY-SA 4.0 (Christo, Globetrotter19) – a szerzők a képek mellett fel vannak tüntetve
- Egyéb fotók: [Unsplash](https://unsplash.com) (Unsplash License)

> Az Otthon Centrum képeinek és nevének használatát érdemes egyeztetni az irodával / a franchise szabályzatával.

## Cloudflare Workers (v1.laszloemma.hu)

Az oldal statikus Cloudflare Workerként fut (`wrangler.jsonc`, Worker neve: `laszloemma-v1`, csak a `dist/` fájlokat szolgálja ki).

- **Kézi telepítés:** `npx wrangler login`, majd `npm run deploy` (build + `wrangler deploy`).
- **Automatikus (Workers Builds):** Cloudflare Dashboard → Workers & Pages → Create → Import a repository → `grafium/laszlo-emma`,
  Root directory: `v1`, Build command: `npm run build`, Deploy command: `npx wrangler deploy`. Ezután minden pushra újra települ.
- A `v1.laszloemma.hu` Custom Domainként van beállítva: a DNS-rekordot és a tanúsítványt a Cloudflare hozza létre,
  ha a `laszloemma.hu` zóna ugyanabban a Cloudflare fiókban van.
