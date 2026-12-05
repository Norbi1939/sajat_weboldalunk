# Képek helye

Ez a mappa jelenleg üres — a demóban **nincs jogtiszta valós fotó** a
Country Tanya Étteremről, ezért a weboldal CSS-alapú placeholder blokkokat
használ (`.img-placeholder` osztály, `css/styles.css`-ben és
`js/app.js`-ben).

## Éles bekötéshez

Amikor valódi, jogtiszta fotók rendelkezésre állnak:

1. Töltsd ide a képeket (javasolt: WebP formátum, optimalizált méret).
2. Az `index.html`-ben és a `js/app.js`-ben cseréld az
   `.img-placeholder` `<div>` elemeket `<img src="assets/images/....webp"
   alt="...">` tagekre.
3. Adj hozzá `loading="lazy"` attribútumot minden, a viewport-on kívül eső
   képhez (a hero kép kivételével).
4. Frissítsd az `index.html` `<head>`-jében az OpenGraph `og:image`
   metaadatot egy valódi borítóképre.

Javasolt képek:
- Hero háttérkép (étterem/hangulat, tájkép orientáció)
- "Rólunk" szekció kép (belső tér)
- 6× ételfotó (kiemelt ételek szekció)
- 6× galéria kép
