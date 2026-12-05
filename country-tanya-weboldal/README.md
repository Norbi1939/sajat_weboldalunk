# Country Tanya Étterem — Demo weboldal

Modern, mai elvárásoknak megfelelő bemutató weboldal egy magyar vidéki/country
hangulatú étteremhez, beépített AI-alapú asztalfoglalással (a meglévő n8n PROD
rendszeren keresztül).

⚠️ **Ez egy DEMO.** Nem a Country Tanya Étterem hivatalos weboldala, és nem
másolja le pixelpontosan azt — a nyilvánosan elérhető adatok (név, cím,
telefon, email, nyitvatartás) és az étterem stílusának fő karaktere (vidéki,
magyaros, rusztikus, családias) alapján készült, modern újragondolásként.

## Projektstruktúra

```
country-tanya-demo/
├── index.html          # Teljes egyoldalas weboldal (szekciók: header, hero,
│                        # rólunk, étlap, miért minket, galéria, foglalás,
│                        # nyitvatartás+kapcsolat, footer, chat widget)
├── css/
│   └── styles.css      # Teljes design rendszer (színek, tipográfia,
│                        # layout, reszponzivitás, chat widget stílusok)
├── js/
│   ├── config.js        # RESTAURANT_CONFIG + CHAT_CONFIG + CHAT_UI_STRINGS
│   │                     # — MINDEN étterem-specifikus adat itt van
│   ├── app.js            # Navigáció, hamburger menü, galéria/lightbox,
│   │                     # dinamikus tartalom (nyitvatartás, kapcsolat, footer)
│   └── chatbot.js        # AI chat widget: nyitás/zárás, HU/EN váltás,
│                          # history, webhook hívás, válasz-megjelenítés
├── assets/images/       # Helye van, jelenleg üres — lásd "Képek" lent
└── README.md
```

Vanilla HTML/CSS/JS — nincs build lépés, nincs framework, nincs külső JS
dependency (kizárólag Google Fonts CSS import). Ugyanezt a megközelítést
követi, mint a meglévő Valenne frontend (`index-2-chatbot-kesz-FIXED.html`).

## Localhost indítás

```bash
cd country-tanya-demo
python3 -m http.server 8766 --bind 127.0.0.1
```

Ezután nyisd meg: **http://localhost:8766/**

A `http://localhost:8766` origin már engedélyezve van a `country-tanya-demo`
tenant `allowed_origins` listájában az adatbázisban (lásd lent).

## Restaurant config módosítása

Minden étterem-specifikus adat a **`js/config.js`** fájlban van, két fő
objektumban:

- **`RESTAURANT_CONFIG`** — név, cím, telefon, email, nyitvatartás (csak
  megjelenítéshez!), Google Maps embed URL, social linkek, branding fontok.
- **`CHAT_CONFIG`** — `restaurantId` (n8n tenant slug), `webhookUrl`,
  `defaultLanguage`, sessionStorage kulcsok.
- **`CHAT_UI_STRINGS`** — a chat widget saját kezelőfelületi feliratai
  HU/EN nyelven (NEM az AI válasza — az mindig a backendtől jön).

Egy **következő étterem** klónozásához valójában csak ezt a fájlt (plusz a
`assets/images` mappát és pár branding színt a `styles.css` tetején) kell
cserélni — a HTML struktúra és a `chatbot.js`/`app.js` logika változatlan
maradhat.

## Restaurant slug beállítása

A `js/config.js`-ben:

```js
const CHAT_CONFIG = {
    restaurantId: "country-tanya-demo",   // <- ez megy a webhook `restaurant_id` mezőjébe
    webhookUrl: "https://n8n.mydrawings.hu/webhook/etterem-ai",
    defaultLanguage: "hu"
};
```

## Webhook integráció

A frontend a **meglévő, változatlan PROD n8n workflow** webhookjához
kapcsolódik (`https://n8n.mydrawings.hu/webhook/etterem-ai`) — ugyanaz az
endpoint, amit a Valenne frontend is használ.

**Request** (a Valenne frontend kontraktjával megegyező struktúra):

```json
{
  "message": "Szeretnék holnap este 7-re asztalt 4 főre.",
  "restaurant_id": "country-tanya-demo",
  "language": "hu",
  "session_id": "ctd-...",
  "source": "website",
  "page_url": "http://localhost:8766/",
  "timestamp": "2026-09-09T12:00:00.000Z",
  "history": [
    { "role": "user", "content": "..." },
    { "role": "assistant", "content": "..." }
  ]
}
```

**Response**: a backend `type` mezője alapján a frontend NEM dönt saját maga
intent-ről — kizárólag megjelenítést választ:

| `type` | Megjelenítés |
|---|---|
| `success` (+ `booking_code`) | Success card — "Foglalás sikeres ✓" |
| `modified` | Success card — "Módosítás sikeres ✓" |
| `cancelled` | Success card — "Foglalás lemondva ✓" |
| `needs_info`, ismeretlen/hiányzó `type` | Sima assistant szövegbuborék |
| `technical_error`, `rate_limit`, `invalid_origin`, `invalid_input`, `invalid`, `invalid_restaurant`, `security_block`, `not_found`, `full`, `closed`, `invalid_slot`, `unauthorized` | Inline hiba-buborék (nincs `alert()`) |

## Allowed_origins beállítás (Origin security)

A `country-tanya-demo` tenant `allowed_origins` mezője jelenleg **kizárólag**
a fejlesztői original tartalmazza:

```
["http://localhost:8766"]
```

**NINCS** benne `"*"` és **NINCS** benne `"null"` — ez szándékos, a meglévő
H1 Origin-védelem szerint. Más origin-ről (pl. `file://`, más domain) érkező
kérés blokkolva van.

Production domain hozzáadásához (amikor ismert lesz a végleges cím):

```sql
UPDATE public.restaurants
SET allowed_origins = array_append(allowed_origins, 'https://valodi-domain.hu')
WHERE slug = 'country-tanya-demo';
```

(A localhost dev origin bent hagyható a tömbben, vagy eltávolítható —
mindkét eset biztonságos, mivel csak explicit felsorolt originek engedélyezettek.)

## Production deploy lépések

1. Tölts fel valódi fotókat az `assets/images/` mappába (lásd "Képek" lent),
   és cseréld le a `.img-placeholder` elemeket `<img>` tagekre a
   `index.html`/`app.js`-ben.
2. Kérj be az étteremtől: valódi bemutatkozó szöveg, valódi étlap+árak,
   pontos kapacitás/slot beállítások (lásd "Demo/placeholder adatok" lent).
3. Állítsd be a végleges production domaint az `allowed_origins`-ban (fent).
4. Frissítsd a `js/config.js`-ben az `og:url`/`canonical` metaadatokat a
   végleges domainre.
5. Statikus hosting (bármi, ami sima HTML/CSS/JS-t kiszolgál: Netlify,
   Vercel static, S3+CloudFront, sima Apache/Nginx).
6. HTTPS kötelező éles környezetben (a webhook is HTTPS-t vár).

## Hogyan lehet egy következő étteremre klónozni

1. Másold a teljes `country-tanya-demo/` mappát `uj-etterem/` néven.
2. Cseréld le `js/config.js`-ben: `RESTAURANT_CONFIG`, `CHAT_CONFIG.restaurantId`.
3. Cseréld a branding színeket a `styles.css` tetején (`:root` változók).
4. Cseréld a képeket.
5. Az adatbázisban hozz létre egy új `restaurants` sort + `restaurant_opening_hours`
   sorokat az új slug-gal (ugyanaz a minta, mint a `country-tanya-demo`-nál —
   lásd a projekt korábbi C3/H1 dokumentációját az admin/tenant mechanizmusról).
6. Állítsd be az új tenant `allowed_origins`-át a végleges domainre.
7. Az n8n workflow-t **nem** kell módosítani — a tenant-alapú konfiguráció
   (DB-driven) automatikusan kiszolgálja az új éttermet is.

## Ismert demo/placeholder adatok

| Adat | Státusz |
|---|---|
| Név, cím, telefon, email, nyitvatartás | ✅ Publikus, ellenőrzött adat |
| Bemutatkozó szöveg ("Rólunk") | ⚠️ DEMO — nem valós étteremtörténet |
| Étlap tételek + árak | ⚠️ DEMO — nem a valós Country Tanya étlap |
| Galéria/ételfotók | ⚠️ CSS placeholder — nincs jogtiszta valós fotó |
| `capacity_per_slot` (30 fő) | ⚠️ DEMO ÉRTÉK — be kell kérni az étteremtől |
| `slot_minutes` (30 perc) | ⚠️ DEMO ÉRTÉK |
| `reservation_duration_minutes` (120 perc) | ⚠️ DEMO ÉRTÉK |
| `max_booking_days_ahead` (60 nap) | ⚠️ DEMO ÉRTÉK |
| Google Maps embed | ⚠️ Cím alapján generált generikus embed, nem az étterem saját beágyazása |
| Adatkezelési tájékoztató / Impresszum tartalom | ⚠️ Csak placeholder link (`#privacy`, `#imprint`) — jogi szöveg nincs kitalálva, valódi jogi szöveggel kell pótolni |
| Social media linkek | ⚠️ Placeholder (`#`) — nincs megerősített profil |

## Amit majd az éles Country Tanya bekötéshez be kell kérni

- Valódi, jogtiszta fotók (épület, belső tér, ételek).
- Valódi bemutatkozó szöveg / étterem-történet.
- Valódi, aktuális étlap tételekkel és árakkal.
- Pontos kapacitás/foglalási szabályok (max létszám/slot, foglalási időtáv,
  slot-hossz, mennyivel előre foglalható).
- Végleges production domain (Origin whitelisting-hez).
- Jogilag ellenőrzött Adatkezelési tájékoztató és Impresszum szöveg.
- Megerősített social media linkek (ha vannak).

## Biztonság

A frontend **kizárólag** a publikus n8n webhookkal kommunikál. Nincs benne:
OpenRouter API key, n8n credential, Postgres credential, admin API key,
Supabase service key, Gmail credential, vagy bármilyen más secret. Az admin
API-hoz (foglalások adminisztratív listázása/módosítása/lemondása) ez a
frontend **nem** kapcsolódik — az egy külön, kulcsalapú, tenant-izolált
csatorna, amit szándékosan nem érintettünk itt.
