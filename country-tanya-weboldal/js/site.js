const RESTAURANT_CONFIG = {
    openingHours: [
        { day: "Hétfő", hours: "12:00 – 22:00" },
        { day: "Kedd", hours: "12:00 – 22:00" },
        { day: "Szerda", hours: "12:00 – 22:00" },
        { day: "Csütörtök", hours: "12:00 – 22:00" },
        { day: "Péntek", hours: "12:00 – 22:00" },
        { day: "Szombat", hours: "12:00 – 22:00" },
        { day: "Vasárnap", hours: "12:00 – 21:00" }
    ],

};

const CHAT_UI_STRINGS = {
    hu: {
        headerTitle: "Lasszó Ranch · Foglalás",
        inputLabel: "Üzenet",
        langToggleAria: "Nyelv választás",
        onlineStatus: "Demo",
        closeButton: "Bezárás",
        openButton: "Chat",
        inputPlaceholder: "Csak mintaadatot írjon…",
        sendButton: "Küldés",
        quickBook: "Asztalt foglalok",
        quickModify: "Foglalás módosítása",
        quickCancel: "Foglalás lemondása",
        quickHours: "Nyitvatartás",
        errorRequired: "Ez a mező kötelező.",
        errorDateInvalid: "Adjon meg érvényes dátumot.",
        errorDatePast: "Adjon meg jövőbeli dátumot.",
        errorTimeInvalid: "Adjon meg érvényes időpontot.",
        errorGuestsInvalid: "Adjon meg érvényes létszámot (1–20 fő).",
        errorEmailInvalid: "Adjon meg érvényes e-mail címet.",
        errorPhoneInvalid: "Adjon meg érvényes telefonszámot."
    },
    en: {
        headerTitle: "Lasszó Ranch · Booking",
        inputLabel: "Message",
        langToggleAria: "Language selection",
        onlineStatus: "Demo",
        closeButton: "Close",
        openButton: "Chat",
        inputPlaceholder: "Use sample data only…",
        sendButton: "Send",
        quickBook: "Book a table",
        quickModify: "Modify reservation",
        quickCancel: "Cancel reservation",
        quickHours: "Opening hours",
        errorRequired: "This field is required.",
        errorDateInvalid: "Please enter a valid date.",
        errorDatePast: "Please enter a future date.",
        errorTimeInvalid: "Please enter a valid time.",
        errorGuestsInvalid: "Please enter a valid number of guests (1–20).",
        errorEmailInvalid: "Please enter a valid email address.",
        errorPhoneInvalid: "Please enter a valid phone number."
    }
};

(function () {
    "use strict";

    const STORAGE_KEY = "lasszoLanguage";
    const DEFAULT_LANG = "hu";

    const SITE_UI_STRINGS = {
        hu: {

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
                "A hagyományos magyar konyha ismerős ízei és a vidéki vendégszeretet várja Budakalászon. Látogasson el hozzánk egy közös ebédre vagy kellemes vacsorára.",
            heroBookBtn: "Asztalt foglalok",
            heroMenuBtn: "Étlap megtekintése",
            heroScrollCue: "Görgessen",

            aboutTag: "Rólunk",
            aboutTitle: "Egy hely, ahol otthon érezheti magát",
            aboutImageAlt: "Bordó szalvétákkal és mezei virágokkal terített asztal az ablaknál",
            aboutParagraph1:
                "A Lasszó Ranchen a hagyományos magyar konyha ismerős ízei és a vidéki vendégszeretet hangulata találkozik. Szeretettel várjuk egy családi ebédre, baráti találkozóra vagy egy kellemes közös étkezésre.",

            menuTag: "Étlap",
            menuTitle: "Étlapunk",
            menuLead:
                "Hagyományos kedvencek és házias fogások — áttekinthetően, kategóriák szerint.",
            menuDisclaimer: "Az ételek és az árak a demó részei.",

            whyTag: "Miért minket?",
            whyTitle: "A vidéki vendéglátás apró örömei",
            whyCard1Title: "Hagyományos ízek",
            whyCard1Text: "Klasszikus magyar konyha, ismerős, otthonos fogásokkal.",
            whyCard2Title: "Vidéki hangulat",
            whyCard2Text: "Otthonos környezet egy kellemes közös étkezéshez.",
            whyCard3Title: "Családias környezet",
            whyCard3Text: "Meleg, vendégszerető hangulat minden korosztálynak.",
            whyCard4Title: "Könnyű asztalfoglalás",
            whyCard4Text: "Próbálja ki az online foglalást magyarul vagy angolul.",

            galleryTag: "Galéria",
            galleryTitle: "Hangulat és ízek",
            galleryLead: "Pillantson be a Lasszó Ranch otthonos, vidéki hangulatába.",
            galleryPrevAria: "Előző kép",
            galleryNextAria: "Következő kép",
            galleryTrackAria: "Galéria — képek görgetése balra/jobbra nyíllal vagy húzással",
            galleryOpenSuffix: " — megnyitás nagyobb méretben",
            lightboxAria: "Kép megtekintése",
            closeAria: "Bezárás",

            bookingTag: "Asztalfoglalás",
            bookingTitle: "Asztalfoglalás egyszerűen",
            bookingText: "Próbálja ki az űrlapot kitalált adatokkal. A chatben a módosítást és a lemondást is kipróbálhatja.",
            bookingSamplePrompt: "„Szeretnék holnap este 7-re asztalt 4 főre.”",
            bookingHint: "Magyarul és angolul is használható.",
            bookingStartBtn: "Foglalás indítása",
            bookingMockHeader: "Demóchat",
            bookingMockUser1: "Szeretnék holnap este 7-re asztalt 4 főre.",
            bookingMockAi1: "A foglalási oldalon mintaadatokkal próbálhatja ki az űrlapot.",
            bookingMockUser2: "Kapok visszaigazolást?",
            bookingMockAi2: "A képernyőn láthatja a mintát. Valódi foglalás nem történik.",

            contactTag: "Mintaadatok",
            contactTitle: "A demóétterem nyitvatartása",
            mapTitle: "Lasszó Ranch térkép – OpenStreetMap",
            barAlt: "Réz sörcsapok és fröccs az étterem pultján",
            hoursHeading: "Nyitvatartás",

            footerNavHeading: "Navigáció",
            footerCopyright: "Lasszó Ranch.",
            footerPrivacyLink: "Adatkezelési tájékoztató",
            footerImpressumLink: "Impresszum",

            days: {
                mon: "Hétfő", tue: "Kedd", wed: "Szerda", thu: "Csütörtök",
                fri: "Péntek", sat: "Szombat", sun: "Vasárnap"
            }
        },
        en: {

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
                "Familiar flavors of traditional Hungarian cuisine and warm countryside hospitality await in Budakalász. Join us for a relaxed lunch or a pleasant dinner.",
            heroBookBtn: "Book a Table",
            heroMenuBtn: "View Menu",
            heroScrollCue: "Scroll",

            aboutTag: "About Us",
            aboutTitle: "A Place Where You Can Feel at Home",
            aboutImageAlt: "Window table with burgundy napkins and wildflowers",
            aboutParagraph1:
                "At Lasszó Ranch, familiar flavors of traditional Hungarian cuisine meet the warmth of countryside hospitality. Join us for a family lunch, a get-together with friends or a relaxed meal.",

            menuTag: "Menu",
            menuTitle: "Our Menu",
            menuLead:
                "Traditional favorites and homestyle dishes, thoughtfully arranged by category.",
            menuDisclaimer: "All dishes and prices are examples.",

            whyTag: "Why Choose Us?",
            whyTitle: "The simple pleasures of countryside dining",
            whyCard1Title: "Traditional Flavors",
            whyCard1Text: "Classic Hungarian cuisine with familiar, homestyle dishes.",
            whyCard2Title: "Countryside Atmosphere",
            whyCard2Text: "A welcoming setting for sharing a relaxed meal.",
            whyCard3Title: "Family-Friendly Atmosphere",
            whyCard3Text: "A warm, welcoming atmosphere for every generation.",
            whyCard4Title: "Easy Table Booking",
            whyCard4Text: "Try the booking form in Hungarian or English.",

            galleryTag: "Gallery",
            galleryTitle: "Atmosphere & Flavors",
            galleryLead: "Take a look inside the warm, countryside atmosphere of Lasszó Ranch.",
            galleryPrevAria: "Previous image",
            galleryNextAria: "Next image",
            galleryTrackAria: "Gallery — scroll images left/right using the arrows or by swiping",
            galleryOpenSuffix: " — view larger",
            lightboxAria: "View image",
            closeAria: "Close",

            bookingTag: "Table Booking",
            bookingTitle: "Booking Made Easy",
            bookingText: "Try the form with fictional details. You can also try changes and cancellation in the demo chat.",
            bookingSamplePrompt: "“I'd like a table for 4 tomorrow at 7pm.”",
            bookingHint: "Available in Hungarian and English.",
            bookingStartBtn: "Start Booking",
            bookingMockHeader: "Demo chat",
            bookingMockUser1: "I'd like a table for 4 tomorrow at 7pm.",
            bookingMockAi1: "Use sample data to try the booking form.",
            bookingMockUser2: "Will I get a confirmation?",
            bookingMockAi2: "A preview appears on screen. No real booking is made.",

            contactTag: "Sample information",
            contactTitle: "Demo restaurant hours",
            mapTitle: "Lasszó Ranch map – OpenStreetMap",
            barAlt: "Brass taps and a wine spritzer on the restaurant bar",
            hoursHeading: "Opening Hours",

            footerNavHeading: "Navigation",
            footerCopyright: "Lasszó Ranch.",
            footerPrivacyLink: "Privacy Notice",
            footerImpressumLink: "Imprint",

            days: {
                mon: "Monday", tue: "Tuesday", wed: "Wednesday", thu: "Thursday",
                fri: "Friday", sat: "Saturday", sun: "Sunday"
            }
        }
    };

    const HU_DAY_NAME_TO_KEY = {
        "Hétfő": "mon", "Kedd": "tue", "Szerda": "wed", "Csütörtök": "thu",
        "Péntek": "fri", "Szombat": "sat", "Vasárnap": "sun"
    };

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

        }
    }

    const requested = new URLSearchParams(location.search).get("lang");
    let currentLang = ["en", "hu"].includes(requested) ? requested : readStoredLang() || DEFAULT_LANG;
    if (requested === currentLang) writeStoredLang(currentLang);
    const listeners = [];

    const SiteLanguage = {
        get() {
            return currentLang;
        },

        set(lang) {
            currentLang = lang === "en" ? "en" : "hu";
            writeStoredLang(currentLang);
            if (location.search && location.protocol !== "file:") {
                const url = new URL(location.href);
                url.searchParams.set("lang", currentLang);
                history.replaceState(null, "", url);
            }
            listeners.forEach(fn => fn(currentLang));
        },

        subscribe(fn) {
            if (typeof fn === "function") listeners.push(fn);
        },

        t(key) {
            const dict = SITE_UI_STRINGS[currentLang] || SITE_UI_STRINGS.hu;
            if (dict[key] !== undefined) return dict[key];
            return (SITE_UI_STRINGS.hu[key] !== undefined) ? SITE_UI_STRINGS.hu[key] : "";
        },

        dayLabel(huDayName) {
            const key = HU_DAY_NAME_TO_KEY[huDayName];
            if (!key) return huDayName;
            const dict = SITE_UI_STRINGS[currentLang] || SITE_UI_STRINGS.hu;
            return (dict.days && dict.days[key]) || huDayName;
        }
    };

    window.SiteLanguage = SiteLanguage;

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

        const en = SiteLanguage.get() === "en";
        document.querySelectorAll("[data-copy-en]").forEach(el => {
            el.dataset.copyHu ??= el.textContent;
            el.textContent = en ? el.dataset.copyEn : el.dataset.copyHu;
        });
        document.querySelectorAll("[data-language]").forEach(el => {
            el.hidden = el.dataset.language !== SiteLanguage.get();
        });
        const title = document.querySelector("title");
        title.textContent = en ? title.dataset.en : title.dataset.hu;
        const description = document.querySelector('meta[name="description"]');
        description.content = en ? description.dataset.en : description.dataset.hu;
        document.querySelector('meta[property="og:title"]').content = document.title;
        document.querySelector('meta[property="og:description"]').content = description.content;
        document.querySelector('meta[property="og:locale"]').content = en ? "en_GB" : "hu_HU";
        document.querySelector('meta[property="og:image:alt"]').content = en ? "Lasszó Ranch – set dining tables" : "Lasszó Ranch – terített asztalok";
        document.querySelector("#dismissDemo").setAttribute("aria-label", en ? "Dismiss demo notice" : "Demójelzés bezárása");
        document.querySelectorAll('a[href^="privacy.html"], a[href^="impresszum.html"]').forEach(a => {
            a.href = a.getAttribute("href").split("?")[0] + (en ? "?lang=en" : "?lang=hu");
        });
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

(function () {
    function renderHoursAndContact() {
        const cfg = RESTAURANT_CONFIG;
        if (!cfg) return;

        function dayLabel(day) {
            return window.SiteLanguage ? window.SiteLanguage.dayLabel(day) : day;
        }

        const hoursTable = document.getElementById("hoursTable");
        if (hoursTable) {
            hoursTable.replaceChildren();
            for (const row of cfg.openingHours) {
                const tr = hoursTable.insertRow();
                tr.insertCell().textContent = dayLabel(row.day);
                tr.insertCell().textContent = row.hours;
            }
        }

        const yearEl = document.getElementById("year");
        if (yearEl) yearEl.textContent = new Date().getFullYear();
    }

    function initHamburger() {
        const btn = document.getElementById("hamburgerBtn");
        const links = document.getElementById("navLinks");
        if (!btn || !links) return;

        function setOpen(open) {
            btn.setAttribute("aria-expanded", String(open));
            links.classList.toggle("open", open);
            links.inert = !open && !desktopNavigation.matches;
            if (open) links.querySelector("a").focus({preventScroll: true});
        }

        const desktopNavigation = window.matchMedia("(min-width: 961px)");
        desktopNavigation.addEventListener("change", event => {
            setOpen(false);
        });

        setOpen(false);
        document.addEventListener("keydown", event => {
            if (event.key === "Escape" && links.classList.contains("open")) {
                setOpen(false);
                btn.focus();
            }
        });
        btn.addEventListener("click", () => {
            setOpen(!links.classList.contains("open"));
        });

        links.querySelectorAll("a").forEach(item => {
            item.addEventListener("click", () => setOpen(false));
        });
    }

    document.addEventListener("DOMContentLoaded", () => {
        renderHoursAndContact();
        initHamburger();
        SiteLanguage.subscribe(renderHoursAndContact);
    });
})();


(() => {
    const bar = document.getElementById("demoBar");
    const key = "lasszoDemoDismissed";
    function measure() {
        document.documentElement.style.setProperty("--demo-height", bar.offsetHeight + "px");
    }
    function restore() {
        try { bar.hidden = localStorage.getItem(key) === "1"; } catch {}
        measure();
    }
    restore();
    new ResizeObserver(measure).observe(bar);
    window.addEventListener("pageshow", restore);
    window.addEventListener("storage", restore);
    document.getElementById("dismissDemo").addEventListener("click", () => {
        bar.hidden = true;
        try { localStorage.setItem(key, "1"); } catch {}
        measure();
        document.querySelector(".brand").focus({preventScroll: true});
    });
})();

const demoBooking = (() => {
    const clock = new Intl.DateTimeFormat("sv-SE", {
        timeZone: "Europe/Budapest", year: "numeric", month: "2-digit",
        day: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23"
    });
    function availableTimes(day, date) {
        const [today, now] = clock.format(new Date()).split(" ");
        if (date) date.min = today;
        if (!day || day < today || (date && !date.validity.valid)) return [];
        const weekday = new Date(day + "T12:00:00Z").getUTCDay();
        const hours = RESTAURANT_CONFIG.openingHours[(weekday + 6) % 7].hours;
        const bounds = hours.match(/\d\d:\d\d/g);
        if (!bounds) return [];
        const minutes = value => Number(value.slice(0, 2)) * 60 + Number(value.slice(3));
        const values = [];
        for (let i = minutes(bounds[0]); i < minutes(bounds[1]); i += 30) {
            const value = String(Math.floor(i / 60)).padStart(2, "0") + (i % 60 ? ":30" : ":00");
            if (day > today || value > now) values.push(value);
        }
        return values;
    }

    const key = "lasszoBookings";
    const samples = ["LR-RANCH2", "LR-RANCH3"];
    const normalize = value => value.trim().toLowerCase();
    const canChange = record => record.status === "active" &&
        record.date + " " + record.time > clock.format(new Date());

    function load() {
        const raw = localStorage.getItem(key);
        if (raw !== null) return JSON.parse(raw);
        const records = samples.map((code, index) => ({
            code, date: clock.format(new Date(Date.now() + (7 + index) * 86400000)).split(" ")[0],
            time: "18:00", guests: String(index + 2), name: "Demo " + (index + 1),
            email: "demo@example.com", notes: "", status: "active", createdAt: new Date().toISOString()
        }));
        localStorage.setItem(key, JSON.stringify(records));
        return records;
    }
    function match(records, code, email) {
        return records.find(item => item.code === code.trim().toUpperCase() && normalize(item.email) === normalize(email));
    }

    function find(code, email) {
        return match(load(), code, email);
    }
    function save(values, action) {
        const records = load();
        let item;
        if (action === "create") {
            const alphabet = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
            let code;
            do {
                code = "LR-" + Array.from(crypto.getRandomValues(new Uint32Array(6)), n => alphabet[n % alphabet.length]).join("");
            } while (records.some(entry => entry.code === code));
            item = {code, name: values.name.trim(), email: values.email.trim(), status: "active", createdAt: new Date().toISOString()};
            records.push(item);
        } else {
            item = match(records, values.code, values.email);
            if (!item || !canChange(item)) return null;
        }
        if (action === "cancel") item.status = "cancelled";
        else {
            if (!availableTimes(values.date).includes(values.time) || !/^([1-9]|1\d|20)$/.test(values.guests)) return null;
            for (const field of ["date", "time", "guests", "notes"]) item[field] = values[field].trim();
        }
        localStorage.setItem(key, JSON.stringify(records));
        document.dispatchEvent(new CustomEvent("demo-change", {detail: item}));
        return item;
    }
    const t = (hu, en) => SiteLanguage.get() === "en" ? en : hu;
    const storageError = () => t("A helyi tárhely nem érhető el. Engedélyezze a böngészőben, majd próbálja újra.", "Local storage unavailable. Enable browser storage and try again.");
    function showCode(container, code) {
        container.className = "booking-code";
        const line = document.createElement("strong");
        line.textContent = code;
        const copy = document.createElement("button");
        copy.type = "button";
        copy.textContent = t("Kód másolása", "Copy code");
        copy.setAttribute("aria-live", "polite");
        copy.onclick = async () => {
            try {
                await navigator.clipboard.writeText(code);
            } catch {
                getSelection().selectAllChildren(line);
                if (!document.execCommand("copy")) {
                    copy.textContent = t("Másolja a kijelölt kódot", "Copy the selected code");
                    return;
                }
                getSelection().removeAllRanges();
            }
            copy.textContent = t("Másolva ✓", "Copied ✓");
        };
        const hint = document.createElement("small");
        hint.textContent = t("Őrizze meg ezt a kódot, ezzel tudja módosítani vagy lemondani foglalását.", "Keep this code to change or cancel your booking.");
        container.replaceChildren(line, copy, hint);
    }
    try { load(); } catch { /* Report blocked storage when a booking action is attempted. */ }
    return {clock, availableTimes, samples, find, canChange, showCode, storageError,
        create: data => save(data, "create"), update: data => save(data, "update"), cancel: data => save(data, "cancel")};
})();
