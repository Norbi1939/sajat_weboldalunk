/* =========================================================
   COUNTRY TANYA ÉTTEREM — EGYSÉGES HU/EN NYELVI STATE (i18n)
   =========================================================
   Ez a fájl EGYETLEN, közös nyelvi állapotot (SiteLanguage) ad
   a teljes frontendnek: a statikus weboldal-szövegeknek ÉS a
   chat widgetnek is. A chat widget saját, MEGLÉVŐ HU/EN
   fordítási logikáját (js/chatbot.js: setLanguage(), t(),
   CHAT_UI_STRINGS) ez a fájl NEM építi újra — csak feliratkozik
   rá a közös állapotra, hogy szinkronban maradjanak.

   Betöltési sorrend (index.html): config.js → i18n.js → app.js
   → chatbot.js. Az i18n.js nem függ app.js/chatbot.js-től, azok
   viszont felhasználják a window.SiteLanguage globális objektumot.
========================================================= */

(function () {
    "use strict";

    const STORAGE_KEY = "countryTanyaLanguage";
    const DEFAULT_LANG = "hu";

    /* ---------- Statikus weboldal-szövegek (HU/EN) ----------
       Kizárólag a felhasználó számára látható, statikus UI-
       szövegek. A tényszerű éttermi adatok (cím, telefon, email,
       nyitvatartási időpontok, árak) NEM itt vannak — azok a
       js/config.js-ben maradnak, változatlanul, nyelvfüggetlenül.
    */
    const SITE_UI_STRINGS = {
        hu: {
            pageTitle: "Country Tanya Étterem — Hagyományos ízek, vidéki vendégszeretet",
            skipLink: "Ugrás a tartalomhoz",

            mainNavAria: "Fő navigáció",
            hamburgerAria: "Menü megnyitása",
            navHome: "Kezdőlap",
            navAbout: "Rólunk",
            navMenu: "Étlap",
            navGallery: "Galéria",
            navContact: "Kapcsolat",
            navBookCta: "Asztalfoglalás",

            heroEyebrow: "Budakalász · Hagyományos magyar konyha",
            heroTitle: "Hagyományos ízek, vidéki vendégszeretet",
            heroLead:
                "Otthonos, vidéki hangulatú étterem Budakalászon — ahol a hagyományos magyar konyha ízei találkoznak a családias vendéglátással. Ez egy bemutató weboldal, amely megmutatja, milyen lehetne egy modern, AI-alapú asztalfoglalással kiegészített megjelenés.",
            heroBookBtn: "Asztalt foglalok",
            heroMenuBtn: "Étlap megtekintése",
            heroScrollCue: "Görgessen",

            aboutTag: "Rólunk",
            aboutTitle: "Egy hely, ahol otthon érezheti magát",
            aboutImageAlt: "Country Tanya Étterem belső tere",
            aboutParagraph1:
                "A Country Tanya Étteremben a hagyományos magyar vendéglátás szellemében fogadjuk vendégeinket: egyszerű, őszinte ízekkel, meleg hangulattal és személyes odafigyeléssel. Legyen szó egy családi ebédről vagy egy nagyobb baráti összejövetelről, célunk, hogy mindenki jól érezze magát nálunk.",
            aboutParagraph2:
                "Ez a bekezdés demó szöveg — a végleges, valós bemutatkozó szöveget az étteremtől kérjük be, és könnyen cserélhető ezen a helyen.",
            aboutPlaceholderNote:
                "📝 Demó szöveg — az étterem tényleges története/bemutatkozása később kerül ide.",

            menuTag: "Étlap",
            menuTitle: "Kiemelt ételeink",
            menuLead:
                "Néhány kedvelt tétel ízelítőül — a teljes, mindig friss étlapért keressen minket telefonon vagy helyben.",
            menuDisclaimer:
                "* Az itt látható ételek és árak demó / minta adatok, nem a Country Tanya Étterem tényleges, aktuális étlapja. A valós étlapot az étteremtől kell bekérni.",

            whyTag: "Miért minket?",
            whyTitle: "Amiért visszatérnek hozzánk vendégeink",
            whyCard1Title: "Hagyományos ízek",
            whyCard1Text: "Klasszikus magyar konyha, ismerős, otthonos fogásokkal.",
            whyCard2Title: "Friss alapanyagok",
            whyCard2Text: "Gondosan válogatott, friss hozzávalókból készülő ételek.",
            whyCard3Title: "Családias környezet",
            whyCard3Text: "Meleg, vendégszerető hangulat minden korosztálynak.",
            whyCard4Title: "Könnyű asztalfoglalás",
            whyCard4Text: "Foglaljon pár mondatban, AI-asszisztensünk segítségével — HU/EN nyelven is.",

            galleryTag: "Galéria",
            galleryTitle: "Hangulat és ízek",
            galleryLead: "Ízelítő az étterem hangulatából — a végleges verzióban valódi fotókkal.",
            galleryPrevAria: "Előző kép",
            galleryNextAria: "Következő kép",
            galleryTrackAria: "Galéria — képek görgetése balra/jobbra nyíllal vagy húzással",
            galleryOpenSuffix: " — megnyitás nagyobb méretben",
            lightboxAria: "Kép megtekintése",
            closeAria: "Bezárás",

            bookingTag: "Asztalfoglalás",
            bookingTitle: "Asztalfoglalás egyszerűen",
            bookingText:
                "A foglaláshoz írja meg természetes nyelven, mikorra és hány főre szeretne asztalt — AI-asszisztensünk intézi a többit.",
            bookingSamplePrompt: "„Szeretnék holnap este 7-re asztalt 4 főre.”",
            bookingHint: "Magyarul és angolul is használható.",
            bookingStartBtn: "Foglalás indítása",
            bookingMockHeader: "AI asztalfoglalás",
            bookingMockUser1: "Szeretnék holnap este 7-re asztalt 4 főre.",
            bookingMockAi1: "Természetesen! Kérem a nevét, telefonszámát és email címét a foglaláshoz.",
            bookingMockUser2: "Kovács Anna, 06301234567, anna@example.com",
            bookingMockAi2: "Foglalás rögzítve — foglalási kód: CTD-XXXXXX ✓",

            contactTag: "Nyitvatartás & Kapcsolat",
            contactTitle: "Látogasson el hozzánk",
            hoursHeading: "Nyitvatartás",
            mapTitle: "Country Tanya Étterem — térkép",

            footerNavHeading: "Navigáció",
            footerCopyright: "Country Tanya Étterem. Ez egy demó weboldal.",
            footerPrivacyLink: "Adatkezelési tájékoztató",
            footerImpressumLink: "Impresszum",

            days: {
                mon: "Hétfő", tue: "Kedd", wed: "Szerda", thu: "Csütörtök",
                fri: "Péntek", sat: "Szombat", sun: "Vasárnap"
            }
        },
        en: {
            pageTitle: "Country Tanya Restaurant — Traditional Flavors, Countryside Hospitality",
            skipLink: "Skip to content",

            mainNavAria: "Main navigation",
            hamburgerAria: "Open menu",
            navHome: "Home",
            navAbout: "About",
            navMenu: "Menu",
            navGallery: "Gallery",
            navContact: "Contact",
            navBookCta: "Book a Table",

            heroEyebrow: "Budakalász · Traditional Hungarian Cuisine",
            heroTitle: "Traditional Flavors, Countryside Hospitality",
            heroLead:
                "A cozy, countryside-style restaurant in Budakalász — where the flavors of traditional Hungarian cuisine meet warm, family-style hospitality. This is a demo website showcasing what a modern presence enhanced with AI-powered table booking could look like.",
            heroBookBtn: "Book a Table",
            heroMenuBtn: "View Menu",
            heroScrollCue: "Scroll",

            aboutTag: "About Us",
            aboutTitle: "A Place Where You Can Feel at Home",
            aboutImageAlt: "Interior of Country Tanya Restaurant",
            aboutParagraph1:
                "At Country Tanya Restaurant, we welcome our guests in the spirit of traditional Hungarian hospitality: honest, simple flavors, a warm atmosphere and personal attention. Whether it's a family lunch or a larger gathering with friends, our goal is for everyone to feel right at home with us.",
            aboutParagraph2:
                "This paragraph is placeholder text — the final, real introduction will be provided by the restaurant and can easily be swapped in here.",
            aboutPlaceholderNote:
                "📝 Demo text — the restaurant's actual history/introduction will be added here later.",

            menuTag: "Menu",
            menuTitle: "Our Featured Dishes",
            menuLead:
                "A few popular items to whet your appetite — for the full, always-fresh menu, please call us or visit in person.",
            menuDisclaimer:
                "* The dishes and prices shown here are demo/sample data, not the actual, current menu of Country Tanya Restaurant. Please contact the restaurant for the real menu.",

            whyTag: "Why Choose Us?",
            whyTitle: "Why Our Guests Keep Coming Back",
            whyCard1Title: "Traditional Flavors",
            whyCard1Text: "Classic Hungarian cuisine with familiar, homestyle dishes.",
            whyCard2Title: "Fresh Ingredients",
            whyCard2Text: "Dishes made from carefully selected, fresh ingredients.",
            whyCard3Title: "Family-Friendly Atmosphere",
            whyCard3Text: "A warm, welcoming atmosphere for every generation.",
            whyCard4Title: "Easy Table Booking",
            whyCard4Text: "Book in just a few sentences with the help of our AI assistant — available in Hungarian and English.",

            galleryTag: "Gallery",
            galleryTitle: "Atmosphere & Flavors",
            galleryLead: "A glimpse into the restaurant's atmosphere — with real photos in the final version.",
            galleryPrevAria: "Previous image",
            galleryNextAria: "Next image",
            galleryTrackAria: "Gallery — scroll images left/right using the arrows or by swiping",
            galleryOpenSuffix: " — view larger",
            lightboxAria: "View image",
            closeAria: "Close",

            bookingTag: "Table Booking",
            bookingTitle: "Booking Made Easy",
            bookingText:
                "To book a table, just tell us in your own words when and for how many people you'd like a table — our AI assistant takes care of the rest.",
            bookingSamplePrompt: "“I'd like a table for 4 tomorrow at 7pm.”",
            bookingHint: "Available in Hungarian and English.",
            bookingStartBtn: "Start Booking",
            bookingMockHeader: "AI Table Booking",
            bookingMockUser1: "I'd like a table for 4 tomorrow at 7pm.",
            bookingMockAi1: "Of course! Please provide your name, phone number and email address to complete the booking.",
            bookingMockUser2: "Anna Kovács, 06301234567, anna@example.com",
            bookingMockAi2: "Booking confirmed — booking code: CTD-XXXXXX ✓",

            contactTag: "Hours & Contact",
            contactTitle: "Come Visit Us",
            hoursHeading: "Opening Hours",
            mapTitle: "Country Tanya Restaurant — Map",

            footerNavHeading: "Navigation",
            footerCopyright: "Country Tanya Étterem. This is a demo website.",
            footerPrivacyLink: "Privacy Notice",
            footerImpressumLink: "Imprint",

            days: {
                mon: "Monday", tue: "Tuesday", wed: "Wednesday", thu: "Thursday",
                fri: "Friday", sat: "Saturday", sun: "Sunday"
            }
        }
    };

    // A config.js-ben (RESTAURANT_CONFIG.openingHours) szereplő, VALÓS
    // magyar napnevek → nyelvfüggetlen kulcs. Ez NEM módosítja a
    // config.js-t — csak lefordítja a megjelenítéshez a benne lévő,
    // változatlan napneveket, ha éppen EN nézet aktív.
    const HU_DAY_NAME_TO_KEY = {
        "Hétfő": "mon", "Kedd": "tue", "Szerda": "wed", "Csütörtök": "thu",
        "Péntek": "fri", "Szombat": "sat", "Vasárnap": "sun"
    };

    /* ---------- Állapot: localStorage-alapú, egyetlen forrás ----------
       Szándékosan localStorage (NEM sessionStorage): a látogató
       nyelvválasztása böngészőfül-bezárás és későbbi újralátogatás után
       is megmaradjon, ugyanabban a böngészőben. Ez KIZÁRÓLAG az adott
       látogató saját böngészőjére vonatkozó, kliensoldali beállítás —
       nem kerül adatbázisba, nem globális éttermi beállítás (a
       RESTAURANT_CONFIG-ot és a backendet nem érinti).
    */

    function readStoredLang() {
        try {
            const stored = localStorage.getItem(STORAGE_KEY);
            return stored === "en" || stored === "hu" ? stored : null;
        } catch (e) {
            return null;
        }
    }

    function writeStoredLang(lang) {
        try {
            localStorage.setItem(STORAGE_KEY, lang);
        } catch (e) {
            /* privát böngészés / letiltott storage — nem kritikus, a state akkor is működik memóriában */
        }
    }

    let currentLang = readStoredLang() || DEFAULT_LANG;
    const listeners = [];

    const SiteLanguage = {
        get() {
            return currentLang;
        },

        // Beállítja a KÖZÖS nyelvi állapotot, és azonnal (szinkron)
        // értesíti az ÖSSZES feliratkozót — így a weboldal statikus
        // szövegei ÉS a chat widget (ha épp nyitva van) egyszerre,
        // ugyanabban a pillanatban váltanak nyelvet.
        set(lang) {
            currentLang = lang === "en" ? "en" : "hu";
            writeStoredLang(currentLang);
            listeners.forEach(fn => {
                try {
                    fn(currentLang);
                } catch (e) {
                    /* egy feliratkozó hibája ne akassza meg a többit */
                }
            });
        },

        subscribe(fn) {
            if (typeof fn === "function") listeners.push(fn);
        },

        t(key) {
            const dict = SITE_UI_STRINGS[currentLang] || SITE_UI_STRINGS.hu;
            if (dict[key] !== undefined) return dict[key];
            return (SITE_UI_STRINGS.hu[key] !== undefined) ? SITE_UI_STRINGS.hu[key] : "";
        },

        // A config.js-ben tárolt, VALÓDI (magyar) napnév lefordított
        // megjelenítési alakja az aktuális nyelven.
        dayLabel(huDayName) {
            const key = HU_DAY_NAME_TO_KEY[huDayName];
            if (!key) return huDayName;
            const dict = SITE_UI_STRINGS[currentLang] || SITE_UI_STRINGS.hu;
            return (dict.days && dict.days[key]) || huDayName;
        }
    };

    window.SiteLanguage = SiteLanguage;

    /* ---------- Statikus DOM-fordítás ----------
       Generikus, attribútum-vezérelt fordítási mechanizmus:
         data-i18n="kulcs"             → el.textContent
         data-i18n-aria-label="kulcs"  → aria-label attribútum
         data-i18n-alt="kulcs"         → alt attribútum
         data-i18n-placeholder="kulcs" → placeholder attribútum
         data-i18n-title="kulcs"       → title attribútum
    */
    function applyStaticTranslations() {
        document.querySelectorAll("[data-i18n]").forEach(el => {
            el.textContent = SiteLanguage.t(el.dataset.i18n);
        });
        document.querySelectorAll("[data-i18n-aria-label]").forEach(el => {
            el.setAttribute("aria-label", SiteLanguage.t(el.dataset.i18nAriaLabel));
        });
        document.querySelectorAll("[data-i18n-alt]").forEach(el => {
            el.setAttribute("alt", SiteLanguage.t(el.dataset.i18nAlt));
        });
        document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
            el.setAttribute("placeholder", SiteLanguage.t(el.dataset.i18nPlaceholder));
        });
        document.querySelectorAll("[data-i18n-title]").forEach(el => {
            el.setAttribute("title", SiteLanguage.t(el.dataset.i18nTitle));
        });

        document.documentElement.lang = SiteLanguage.get();
        document.title = SiteLanguage.t("pageTitle");

        // Footer jogi linkek — a szöveg mellett a cél fájl is a
        // kiválasztott nyelvhez igazodik (privacy.html / privacy-en.html
        // stb.), hogy a főoldalról megnyitott jogi oldal megtartsa a
        // kiválasztott nyelvet. A jogi TARTALOM maga nem itt, hanem a
        // privacy.html / privacy-en.html / impressum.html /
        // impressum-en.html fájlokban van, változatlanul.
        const isEn = SiteLanguage.get() === "en";
        const privacyLink = document.getElementById("footerPrivacyLink");
        if (privacyLink) privacyLink.href = isEn ? "privacy-en.html" : "privacy.html";
        const impressumLink = document.getElementById("footerImpressumLink");
        if (impressumLink) impressumLink.href = isEn ? "impressum-en.html" : "impressum.html";
    }

    function updateSiteLangToggleUI() {
        document.querySelectorAll("#siteLangToggle button").forEach(btn => {
            const active = btn.dataset.siteLang === SiteLanguage.get();
            btn.classList.toggle("active", active);
            btn.setAttribute("aria-pressed", String(active));
        });
    }

    document.addEventListener("DOMContentLoaded", () => {
        applyStaticTranslations();
        updateSiteLangToggleUI();

        document.querySelectorAll("#siteLangToggle button").forEach(btn => {
            btn.addEventListener("click", () => SiteLanguage.set(btn.dataset.siteLang));
        });

        SiteLanguage.subscribe(() => {
            applyStaticTranslations();
            updateSiteLangToggleUI();
        });
    });
})();
