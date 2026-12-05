/* =========================================================
   COUNTRY TANYA ÉTTEREM — DEMO WEBOLDAL KONFIGURÁCIÓ
   =========================================================
   Ez a fájl tartalmaz minden étterem-specifikus adatot.
   Egy ÚJ étterem bekötéséhez elsősorban EZT a fájlt (és a
   branding/assets mappát) kell cserélni — a HTML/CSS/JS
   szerkezet változatlan maradhat.

   ⚠️ FONTOS — DEMO ÁLLAPOT:
   A name/address/phone/email/openingHours mezők ELLENŐRZÖTT,
   nyilvánosan elérhető Country Tanya Étterem adatok (forrás:
   countrytanyaetterem.hu nyilvános elérhetőségei).
   Az alább külön is "DEMO ÉRTÉK" jelöléssel ellátott mezők
   (mapEmbedUrl, social) NEM a valódi étterem tényleges adatai,
   hanem ésszerű alapértelmezések, amíg az étteremtől meg nem
   érkezik a pontos infó (lásd README.md "Éles bekötéshez
   szükséges adatok" szakasz).
========================================================= */

const RESTAURANT_CONFIG = {
    // n8n / adatbázis tenant azonosító — ez kerül a webhook
    // "restaurant_id" mezőjébe minden kérésnél.
    slug: "country-tanya-demo",

    name: "Country Tanya Étterem",

    // Publikusan elérhető, ellenőrzött adatok
    // (forrás: countrytanyaetterem.hu nyilvános elérhetőségei)
    address: {
        line1: "József Attila utca 2.",
        city: "Budakalász",
        postalCode: "2011",
        country: "Magyarország",
        full: "2011 Budakalász, József Attila utca 2."
    },

    phone: "+36 26 341 746",
    phoneDisplay: "(06 26) 341 746",

    email: "country@citromail.hu",

    // Nyitvatartás — megjelenítéshez. A TÉNYLEGES foglalási
    // ablakot az n8n/DB oldali restaurant_opening_hours vezérli,
    // ez a tömb csak a weboldal megjelenítését szolgálja.
    openingHours: [
        { day: "Hétfő", hours: "12:00 – 22:00" },
        { day: "Kedd", hours: "12:00 – 22:00" },
        { day: "Szerda", hours: "12:00 – 22:00" },
        { day: "Csütörtök", hours: "12:00 – 22:00" },
        { day: "Péntek", hours: "12:00 – 22:00" },
        { day: "Szombat", hours: "12:00 – 22:00" },
        { day: "Vasárnap", hours: "12:00 – 21:00" }
    ],

    // DEMO ÉRTÉK — cserélendő a valódi beágyazási linkre,
    // amint az étterem megadja a pontos Google Maps helyet.
    mapEmbedUrl:
        "https://www.google.com/maps?q=2011+Budakalász,+József+Attila+utca+2&output=embed",

    mapLinkUrl:
        "https://www.google.com/maps/search/?api=1&query=2011+Budakalász,+József+Attila+utca+2",

    social: {
        // DEMO ÉRTÉK — placeholder, nincs megerősített közösségi profil
        facebook: "#",
        instagram: "#"
    },

    branding: {
        primaryFont: "'Fraunces', Georgia, serif",
        secondaryFont:
            "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
    }
};

/* =========================================================
   AI CHATBOT / N8N WEBHOOK KONFIGURÁCIÓ
   =========================================================
   A webhook URL a MEGLÉVŐ, éles PROD n8n workflow-hoz tartozó,
   már működő endpoint — ugyanaz, amit a Valenne frontend
   (index-2-chatbot-kesz-FIXED.html) is használ. A workflow-t
   NEM módosítottuk, csak egy új "country-tanya-demo" tenantot
   vettünk fel hozzá az adatbázisban.
========================================================= */

const CHAT_CONFIG = {
    restaurantId: "country-tanya-demo",

    // Ugyanaz a PROD webhook, mint a Valenne integrációnál.
    // Ide MINDIG a folyószövegű (AI chat) üzenetek mennek — ezt a
    // manuális/online foglalás direct-booking ága NEM használja.
    webhookUrl: "https://n8n.mydrawings.hu/webhook/etterem-ai",

    // A determinisztikus (LLM NÉLKÜLI) manuális/online foglalás strukturált
    // JSON-t küld IDE — UGYANARRA a PROD webhookra, mint a fenti webhookUrl,
    // csak "message" mező NÉLKÜL, date/time/guests+strukturált mezőkkel. A
    // PROD n8n workflow ("Multi-Restaurant AI Foglalási Rendszer – PROD",
    // ErJPG13MXw79nTsO) a payload ALAKJA alapján ismeri fel és a "Manuális
    // foglalás?" ágon, az LLM-et megkerülve, a MEGLÉVŐ determinisztikus
    // booking-logikába (Adatok feldolgozása -> create_reservation RPC)
    // vezeti — TEST-en (2026-09-15) végigtesztelve, PROD-ba promotálva.
    directBookingWebhookUrl: "https://n8n.mydrawings.hu/webhook/etterem-ai",

    defaultLanguage: "hu",

    // Ugyanaz a request-timeout, mint a Valenne frontendben.
    requestTimeoutMs: 30000,

    // sessionStorage kulcsok — tenant-specifikusak, hogy egy
    // gépen több demo/étterem widget ne keveredjen össze.
    historyStorageKey: "countryTanyaChatHistory",
    sessionIdStorageKey: "countryTanyaChatSessionId",
    historyMaxMessages: 20
};

/* =========================================================
   CHAT WIDGET UI FELIRATOK (HU / EN)
   =========================================================
   Ezek KIZÁRÓLAG a widget saját kezelőfelületi feliratai —
   nem az AI válasza. Az AI válasza (reply/message) mindig a
   backend nyelv-logikája szerint érkezik (lásd korábbi HU/EN
   i18n javítás a PROD workflow-ban).
========================================================= */

const CHAT_UI_STRINGS = {
    hu: {
        headerTitle: "AI asztalfoglalás",
        inputLabel: "Üzenet",
        langToggleAria: "Nyelv választás",
        onlineStatus: "Online",
        closeButton: "Bezárás",
        openButton: "Asztalfoglalás",
        inputPlaceholder: "Írja meg kérését...",
        sendButton: "Küldés",
        quickBook: "Asztalt foglalok",
        quickModify: "Foglalás módosítása",
        quickCancel: "Foglalás lemondása",
        quickHours: "Nyitvatartás",
        privacyNotice:
            "A foglalás elküldésével elfogadja az ",
        privacyLinkText: "adatkezelési tájékoztatót",
        typingLabel: "Az asszisztens válaszol",
        welcomeMessage:
            "Üdvözöljük! Segítek asztalt foglalni, módosítani vagy lemondani — írja meg természetes nyelven, mit szeretne.",
        successBookTitle: "Foglalás sikeres ✓",
        successModifyTitle: "Módosítás sikeres ✓",
        successCancelTitle: "Foglalás lemondva ✓",
        bookingCodeLabel: "Foglalási kód",
        copyButton: "Másolás",
        copiedLabel: "Másolva!",
        guestsLabel: "fő",
        networkError:
            "Az asszisztens átmenetileg nem érhető el. Kérjük, próbálja újra.",
        timeoutError:
            "A válasz túl sokáig tart. Kérjük, próbálja újra.",
        notConfigured:
            "Az AI kapcsolat még nincs beállítva.",
        samplePrompt:
            "Szeretnék holnap este 7-re asztalt 4 főre.",
        sampleHint: "Magyarul és angolul is használható.",

        /* ---------- Foglalási mód-választó (AI = elsődleges, Online = másodlagos) ---------- */
        bookingChoiceAiEyebrow: "✨ Foglalás AI asszisztenssel",
        bookingChoiceAiSubtitle: "Írja meg egyszerűen, mikorra és hány főre szeretne asztalt.",
        bookingChoiceAiBtn: "✨ Foglalás AI-val",
        bookingChoiceManualPrompt: "Inkább hagyományosan foglalna?",
        bookingChoiceManualBtn: "Online foglalás",

        /* ---------- Manuális (online) foglalási űrlap ---------- */
        manualFormTitle: "Online foglalás",
        manualFormDate: "Dátum",
        manualFormTime: "Időpont",
        manualFormGuests: "Létszám",
        manualFormName: "Név",
        manualFormPhone: "Telefonszám",
        manualFormEmail: "E-mail",
        manualFormNotes: "Megjegyzés (opcionális)",
        manualFormNotesShort: "Megjegyzés",
        manualFormBack: "Vissza",
        manualFormSubmit: "Foglalás véglegesítése",
        manualFormSubmitting: "Küldés…",
        manualBookingIntro: "Asztalfoglalást szeretnék kérni a következő adatokkal:",
        errorRequired: "Ez a mező kötelező.",
        errorDateInvalid: "Adjon meg érvényes dátumot.",
        errorDatePast: "Adjon meg jövőbeli dátumot.",
        errorTimeInvalid: "Adjon meg érvényes időpontot.",
        errorGuestsInvalid: "Adjon meg érvényes létszámot (1–20 fő).",
        errorEmailInvalid: "Adjon meg érvényes e-mail címet.",
        errorPhoneInvalid: "Adjon meg érvényes telefonszámot."
    },
    en: {
        headerTitle: "AI table booking",
        inputLabel: "Message",
        langToggleAria: "Language selection",
        onlineStatus: "Online",
        closeButton: "Close",
        openButton: "Book a table",
        inputPlaceholder: "Type your request...",
        sendButton: "Send",
        quickBook: "Book a table",
        quickModify: "Modify reservation",
        quickCancel: "Cancel reservation",
        quickHours: "Opening hours",
        privacyNotice:
            "By sending a booking request you accept the ",
        privacyLinkText: "privacy notice",
        typingLabel: "Assistant is typing",
        welcomeMessage:
            "Welcome! I can help you book, modify or cancel a reservation. Just tell me what you'd like to do.",
        successBookTitle: "Booking successful ✓",
        successModifyTitle: "Modification successful ✓",
        successCancelTitle: "Reservation cancelled ✓",
        bookingCodeLabel: "Booking code",
        copyButton: "Copy",
        copiedLabel: "Copied!",
        guestsLabel: "guests",
        networkError:
            "The assistant is temporarily unavailable. Please try again.",
        timeoutError:
            "The response is taking too long. Please try again.",
        notConfigured:
            "The AI connection is not configured yet.",
        samplePrompt:
            "I'd like a table for 4 tomorrow at 7pm.",
        sampleHint: "Available in Hungarian and English.",

        /* ---------- Booking mode chooser (AI = primary, Online = secondary) ---------- */
        bookingChoiceAiEyebrow: "✨ Book with AI Assistant",
        bookingChoiceAiSubtitle: "Simply tell us when you'd like to come and for how many guests.",
        bookingChoiceAiBtn: "✨ Book with AI",
        bookingChoiceManualPrompt: "Prefer traditional booking?",
        bookingChoiceManualBtn: "Online booking",

        /* ---------- Manual (online) booking form ---------- */
        manualFormTitle: "Online booking",
        manualFormDate: "Date",
        manualFormTime: "Time",
        manualFormGuests: "Guests",
        manualFormName: "Name",
        manualFormPhone: "Phone",
        manualFormEmail: "Email",
        manualFormNotes: "Notes (optional)",
        manualFormNotesShort: "Notes",
        manualFormBack: "Back",
        manualFormSubmit: "Confirm booking",
        manualFormSubmitting: "Sending…",
        manualBookingIntro: "I would like to request a table booking with the following details:",
        errorRequired: "This field is required.",
        errorDateInvalid: "Please enter a valid date.",
        errorDatePast: "Please enter a future date.",
        errorTimeInvalid: "Please enter a valid time.",
        errorGuestsInvalid: "Please enter a valid number of guests (1–20).",
        errorEmailInvalid: "Please enter a valid email address.",
        errorPhoneInvalid: "Please enter a valid phone number."
    }
};
