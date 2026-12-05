/* =========================================================
   COUNTRY TANYA ÉTTEREM — ÁLTALÁNOS OLDAL VISELKEDÉS
   (navigáció, galéria, dinamikus tartalom a configból)
========================================================= */

(function () {
    "use strict";

    /* ---------- DEMO MENÜ ADATOK ---------- */
    const MENU_CATEGORIES = [
        { id: "soups", name: { hu: "Levesek", en: "Soups" } },
        { id: "starters", name: { hu: "Előételek és falatok", en: "Starters & bites" } },
        { id: "mains", name: { hu: "Tanyasi főételek", en: "Country-style mains" } },
        { id: "pasta", name: { hu: "Tészták és egytálételek", en: "Pasta & hearty dishes" } },
        { id: "salads", name: { hu: "Friss saláták", en: "Fresh salads" } },
        { id: "desserts", name: { hu: "Desszertek", en: "Desserts" } }
    ];

    const DEMO_MENU_ITEMS = [
        {
            category: "soups",
            name: { hu: "Házi gulyásleves", en: "Homemade goulash soup" },
            description: {
                hu: "Marhahúsból, friss zöldségekkel, kézzel vágott csipetkével.",
                en: "Made with beef, fresh vegetables and hand-cut csipetke pasta."
            },
            price: "2 400 Ft",
            image: "assets/images/menu/gulyasleves.jpg",
            featured: true
        },
        {
            category: "soups",
            name: { hu: "Újházi tyúkhúsleves", en: "Újházi-style chicken soup" },
            description: {
                hu: "Gazdagon zöldségezve, finom cérnametélttel és omlós csirkehússal.",
                en: "A generous chicken broth with vegetables, fine noodles and tender chicken."
            },
            price: "2 200 Ft"
        },
        {
            category: "soups",
            name: { hu: "Pirított gombakrémleves", en: "Roasted mushroom cream soup" },
            description: {
                hu: "Erdei gombákkal, tejszínesen, ropogós kenyérkockákkal.",
                en: "Creamy woodland mushrooms topped with crunchy croutons."
            },
            price: "1 950 Ft"
        },
        {
            category: "soups",
            name: { hu: "Házi gyümölcsleves", en: "Homemade fruit soup" },
            description: {
                hu: "Szezonális gyümölcsökből, könnyed fűszerezéssel, hidegen kínálva.",
                en: "Seasonal fruit with gentle spices, served chilled."
            },
            price: "1 750 Ft"
        },
        {
            category: "starters",
            name: { hu: "Körözöttes házi kenyér", en: "Homemade bread with körözött" },
            description: {
                hu: "Frissen sült kenyér fűszeres túrókrémmel és ropogós lilahagymával.",
                en: "Freshly baked bread with paprika-spiced cottage cheese and crisp red onion."
            },
            price: "1 490 Ft"
        },
        {
            category: "starters",
            name: { hu: "Fokhagymás-tejfölös lángos", en: "Garlic and sour cream lángos" },
            description: {
                hu: "Frissen sütve, fokhagymás olajjal, tejföllel és reszelt sajttal.",
                en: "Freshly fried and topped with garlic oil, sour cream and grated cheese."
            },
            price: "1 790 Ft"
        },
        {
            category: "starters",
            name: { hu: "Rántott camembert áfonyával", en: "Breaded camembert with cranberry" },
            description: {
                hu: "Aranybarnára sütve, házi áfonyamártással és friss salátával.",
                en: "Golden-fried with homemade cranberry sauce and a fresh side salad."
            },
            price: "2 590 Ft"
        },
        {
            category: "starters",
            name: { hu: "Tanyasi hidegtál", en: "Country cold platter" },
            description: {
                hu: "Válogatás házi sonkából, kolbászból, sajtból és friss zöldségekből.",
                en: "A selection of house ham, sausage, cheese and fresh vegetables."
            },
            price: "2 990 Ft"
        },
        {
            category: "mains",
            name: { hu: "Rántott sertésszelet", en: "Breaded pork cutlet" },
            description: {
                hu: "Petrezselymes burgonyával és savanyúsággal.",
                en: "Served with parsley potatoes and pickles."
            },
            price: "3 200 Ft",
            image: "assets/images/menu/rantott-sertesszelet.jpg",
            featured: true
        },
        {
            category: "mains",
            name: { hu: "Csirkepaprikás nokedlivel", en: "Chicken paprikash with dumplings" },
            description: {
                hu: "Krémes paprikás szósz, friss nokedli.",
                en: "Creamy paprika sauce with freshly made dumplings."
            },
            price: "3 100 Ft"
        },
        {
            category: "mains",
            name: { hu: "Töltött káposzta", en: "Stuffed cabbage" },
            description: {
                hu: "Hagyományos recept, tejfölös tálalással.",
                en: "Traditional recipe, served with sour cream."
            },
            price: "3 000 Ft"
        },
        {
            category: "mains",
            name: { hu: "Sertéspörkölt házi galuskával", en: "Pork stew with homemade dumplings" },
            description: {
                hu: "Lassan főtt, paprikás szafttal és frissen szaggatott galuskával.",
                en: "Slow-cooked in paprika gravy and served with freshly made dumplings."
            },
            price: "3 690 Ft"
        },
        {
            category: "mains",
            name: { hu: "Marhapörkölt házi galuskával", en: "Beef stew with homemade dumplings" },
            description: {
                hu: "Omlós marhahús gazdag, hagymás szaftban, házi galuskával.",
                en: "Tender beef in a rich onion gravy, served with homemade dumplings."
            },
            price: "4 490 Ft"
        },
        {
            category: "mains",
            name: { hu: "Roston sült csirkemell", en: "Grilled chicken breast" },
            description: {
                hu: "Fűszeres csirkemell szezonális körettel és friss salátával.",
                en: "Herb-seasoned chicken breast with seasonal sides and fresh salad."
            },
            price: "3 690 Ft"
        },
        {
            category: "mains",
            name: { hu: "Baconbe göngyölt csirkemell", en: "Bacon-wrapped chicken breast" },
            description: {
                hu: "Szaftos csirkemell ropogós baconben, burgonyapürével tálalva.",
                en: "Juicy chicken wrapped in crisp bacon, served with mashed potatoes."
            },
            price: "4 290 Ft"
        },
        {
            category: "mains",
            name: { hu: "Sült kacsacomb párolt káposztával", en: "Roast duck leg with braised cabbage" },
            description: {
                hu: "Puhára sült kacsacomb, párolt lilakáposztával és burgonyával.",
                en: "Slow-roasted duck leg with braised red cabbage and potatoes."
            },
            price: "5 290 Ft"
        },
        {
            category: "pasta",
            name: { hu: "Házi túrós csusza", en: "Homemade cottage cheese pasta" },
            description: {
                hu: "Tepertővel és tejföllel.",
                en: "With crispy pork cracklings and sour cream."
            },
            price: "2 600 Ft"
        },
        {
            category: "pasta",
            name: { hu: "Juhtúrós sztrapacska", en: "Sheep cheese bryndza dumplings" },
            description: {
                hu: "Puha burgonyás galuska juhtúróval, tejföllel és pirított szalonnával.",
                en: "Soft potato dumplings with sheep cheese, sour cream and crisp bacon."
            },
            price: "3 290 Ft"
        },
        {
            category: "pasta",
            name: { hu: "Lecsós-csirkés penne", en: "Penne with chicken and lecsó" },
            description: {
                hu: "Szaftos csirkefalatok magyaros paprikás-paradicsomos lecsóval.",
                en: "Tender chicken with a Hungarian-style pepper and tomato lecsó sauce."
            },
            price: "3 190 Ft"
        },
        {
            category: "pasta",
            name: { hu: "Gombás-tejszínes tagliatelle", en: "Tagliatelle with creamy mushrooms" },
            description: {
                hu: "Selymes tejszínes mártás erdei gombával és friss petrezselyemmel.",
                en: "Silky cream sauce with woodland mushrooms and fresh parsley."
            },
            price: "3 490 Ft"
        },
        {
            category: "pasta",
            name: { hu: "Házi káposztás tészta", en: "Homemade cabbage pasta" },
            description: {
                hu: "Aranybarnára pirított káposztával, frissen őrölt borssal.",
                en: "Tossed with golden-browned cabbage and freshly ground pepper."
            },
            price: "2 590 Ft"
        },
        {
            category: "salads",
            name: { hu: "Tanyasi vegyes saláta", en: "Country garden salad" },
            description: {
                hu: "Ropogós salátalevelek, paradicsom, uborka és házi öntet.",
                en: "Crisp greens, tomato, cucumber and house dressing."
            },
            price: "1 890 Ft"
        },
        {
            category: "salads",
            name: { hu: "Cézársaláta grillezett csirkével", en: "Caesar salad with grilled chicken" },
            description: {
                hu: "Grillezett csirkemell, parmezán, kruton és klasszikus Cézár-öntet.",
                en: "Grilled chicken, parmesan, croutons and classic Caesar dressing."
            },
            price: "3 290 Ft"
        },
        {
            category: "salads",
            name: { hu: "Grillezett kecskesajtos saláta", en: "Salad with grilled goat cheese" },
            description: {
                hu: "Meleg kecskesajt friss leveleken, dióval és mézes öntettel.",
                en: "Warm goat cheese on fresh greens with walnuts and honey dressing."
            },
            price: "3 490 Ft"
        },
        {
            category: "salads",
            name: { hu: "Rántott csirkés saláta", en: "Salad with breaded chicken" },
            description: {
                hu: "Ropogós csirkecsíkok, friss zöldségek és könnyű joghurtos öntet.",
                en: "Crispy chicken strips, fresh vegetables and a light yogurt dressing."
            },
            price: "3 190 Ft"
        },
        {
            category: "desserts",
            name: { hu: "Somlói galuska", en: "Somlói sponge cake" },
            description: {
                hu: "Klasszikus házi süteményünk.",
                en: "Our classic homemade dessert."
            },
            price: "1 800 Ft",
            image: "assets/images/menu/somloi-galuska.jpg",
            featured: true
        },
        {
            category: "desserts",
            name: { hu: "Házi almás-fahéjas rétes", en: "Homemade apple and cinnamon strudel" },
            description: {
                hu: "Vékonyra húzott tésztában sült almás töltelék, porcukorral.",
                en: "Apple filling wrapped in delicate pastry and finished with icing sugar."
            },
            price: "1 450 Ft"
        },
        {
            category: "desserts",
            name: { hu: "Túrógombóc tejfölhabbal", en: "Cottage cheese dumplings with sour cream" },
            description: {
                hu: "Puha túrógombóc pirított morzsában, könnyű tejfölhabbal.",
                en: "Tender cottage cheese dumplings in toasted crumbs with whipped sour cream."
            },
            price: "1 890 Ft"
        },
        {
            category: "desserts",
            name: { hu: "Házi baracklekváros palacsinta", en: "Pancakes with homemade apricot jam" },
            description: {
                hu: "Frissen sütött, vékony palacsinta házi baracklekvárral.",
                en: "Freshly made thin pancakes filled with homemade apricot jam."
            },
            price: "1 350 Ft"
        },
        {
            category: "desserts",
            name: { hu: "Csokoládés brownie vaníliafagyival", en: "Chocolate brownie with vanilla ice cream" },
            description: {
                hu: "Gazdag, puha brownie egy gombóc krémes vaníliafagylalttal.",
                en: "Rich, soft brownie served with a scoop of creamy vanilla ice cream."
            },
            price: "1 990 Ft"
        }
    ];

    // Valódi, ellenőrzött, jobb minőségű Country Tanya fotók (2026-09-15-i
    // csere). A galéria egy végtelenített (infinite-loop) carousel-ben
    // jelenik meg — a sorrend egyben a lapozás sorrendje.
    // Megjegyzés: a "country_tanya_2_interior_bar.png" szándékosan KI VAN
    // HAGYVA — vizuálisan nem illik a többi, rusztikus Country Tanya
    // képhez (más stílusú, elegáns bár/bisztró belső), ezt korábban már
    // azonosítottuk és a felhasználó megerősítette a kihagyását.
    // Az alt szöveg HU/EN kulcsos (accessibility — nyelvfüggő leírás).
    const GALLERY_ITEMS = [
        {
            image: "assets/images/gallery/country_tanya_4_exterior.png",
            alt: { hu: "Country Tanya Étterem külső homlokzata", en: "Exterior facade of Country Tanya Restaurant" }
        },
        {
            image: "assets/images/gallery/country_tanya_3_interior_wide.png",
            alt: { hu: "Country Tanya Étterem vendégtere", en: "Dining area of Country Tanya Restaurant" }
        },
        {
            image: "assets/images/gallery/country_tanya_5_interior_rustic.png",
            alt: { hu: "Country Tanya Étterem rusztikus belső tere", en: "Rustic interior of Country Tanya Restaurant" }
        }
    ];

    function currentLang() {
        return window.SiteLanguage ? window.SiteLanguage.get() : "hu";
    }

    function siteT(key) {
        return window.SiteLanguage ? window.SiteLanguage.t(key) : "";
    }

    function renderMenu() {
        const grid = document.getElementById("menuGrid");
        if (!grid) return;
        const lang = currentLang();

        const featuredItems = DEMO_MENU_ITEMS.filter(item => item.featured);
        const featuredMarkup = featuredItems.length ? `
            <section class="menu-featured menu-reveal" aria-label="${lang === "en" ? "Chef's recommendations" : "Séfünk ajánlatai"}">
                <div class="menu-featured-heading">
                    <span>${lang === "en" ? "A taste of the house" : "Ízelítő a ház kedvenceiből"}</span>
                    <i aria-hidden="true"></i>
                </div>
                <div class="menu-featured-grid">
                    ${featuredItems.slice(0, 3).map(item => `
                        <article class="menu-feature">
                            <img src="${item.image}" alt="${item.name[lang] || item.name.hu}" loading="lazy">
                            <div class="menu-feature-copy">
                                <span>${MENU_CATEGORIES.find(category => category.id === item.category).name[lang] || MENU_CATEGORIES.find(category => category.id === item.category).name.hu}</span>
                                <div class="menu-feature-title">
                                    <h3>${item.name[lang] || item.name.hu}</h3>
                                    <strong>${item.price}</strong>
                                </div>
                                <p>${item.description[lang] || item.description.hu}</p>
                            </div>
                        </article>
                    `).join("")}
                </div>
            </section>
        ` : "";

        const categoryLinks = `
            <nav class="menu-category-nav" aria-label="${lang === "en" ? "Menu categories" : "Étlap kategóriái"}">
                ${MENU_CATEGORIES.map(category => `
                    <a href="#menu-category-${category.id}">${category.name[lang] || category.name.hu}</a>
                `).join("")}
            </nav>
        `;

        grid.innerHTML = `${featuredMarkup}${categoryLinks}${MENU_CATEGORIES.map(category => {
            const items = DEMO_MENU_ITEMS.filter(item => item.category === category.id);
            const groups = [];
            for (let i = 0; i < items.length; i += 4) {
                groups.push(items.slice(i, i + 4));
            }
            return `
                <section class="menu-category" id="menu-category-${category.id}" aria-labelledby="menu-heading-${category.id}">
                    <div class="menu-category-heading menu-reveal">
                        <span class="menu-category-kicker">${String(MENU_CATEGORIES.indexOf(category) + 1).padStart(2, "0")}</span>
                        <h3 id="menu-heading-${category.id}">${category.name[lang] || category.name.hu}</h3>
                        <span class="menu-category-count">${items.length} ${lang === "en" ? "items" : "tétel"}</span>
                    </div>
                    ${groups.map(group => `
                        <div class="menu-list-group menu-reveal">
                            ${group.map(item => `
                                <article class="menu-item">
                                    <div class="menu-item-heading">
                                        <h4>${item.name[lang] || item.name.hu}</h4>
                                        <span>${item.price}</span>
                                    </div>
                                    <p>${item.description[lang] || item.description.hu}</p>
                                </article>
                            `).join("")}
                        </div>
                    `).join("")}
                </section>
            `;
        }).join("")}`;
    }

    /* ---------- Galéria: végtelenített (infinite-loop) carousel ----------
       Technika: natív vízszintes scroll-snap track + a track elejére/végére
       befűzött 1-1 "klón" slide (utolsó kép klónja legelöl, első kép klónja
       leghátul). Amikor a görgetés egy klónon áll meg, egy animáció
       nélküli ("instant") scrollIntoView ugrással a track a megfelelő
       valódi slide-ra vált — mivel a klón és a valódi slide képe azonos,
       ez a nézőnek villanás/ugrás nélküli, végtelen körbejárásnak tűnik.
       A natív scroll-snap adja ingyen a mobil swipe-ot (momentum, stb.).
    */
    function renderGallery() {
        const track = document.getElementById("galleryGrid");
        const prevBtn = document.getElementById("galleryPrev");
        const nextBtn = document.getElementById("galleryNext");
        if (!track) return;

        const items = GALLERY_ITEMS;
        const lang = currentLang();

        function slideMarkup(item, realIndex) {
            const alt = item.alt[lang] || item.alt.hu;
            const openLabel = `${alt}${siteT("galleryOpenSuffix")}`;
            return `
                <div class="gallery-slide" data-real-index="${realIndex}">
                    <button type="button" data-gallery-item="${realIndex}" aria-label="${openLabel}">
                        <div class="gallery-item">
                            <img src="${item.image}" alt="${alt}" loading="lazy">
                        </div>
                    </button>
                </div>
            `;
        }

        if (!items.length) {
            track.innerHTML = "";
            if (prevBtn) prevBtn.hidden = true;
            if (nextBtn) nextBtn.hidden = true;
            return;
        }

        const hasLoop = items.length > 1;

        // [klón(utolsó), ...valódi képek, klón(első)] — ez teszi lehetővé
        // a villanásmentes végtelen lapozást mindkét irányban.
        track.innerHTML = hasLoop
            ? [
                  slideMarkup(items[items.length - 1], items.length - 1),
                  ...items.map(slideMarkup),
                  slideMarkup(items[0], 0)
              ].join("")
            : items.map(slideMarkup).join("");

        track.querySelectorAll("[data-gallery-item]").forEach(btn => {
            btn.addEventListener("click", () => openLightbox(btn.dataset.galleryItem));
        });

        if (!hasLoop) {
            if (prevBtn) prevBtn.hidden = true;
            if (nextBtn) nextBtn.hidden = true;
            return;
        }

        if (prevBtn) prevBtn.hidden = false;
        if (nextBtn) nextBtn.hidden = false;

        const slides = Array.from(track.children);
        const firstRealPos = 1;
        const lastRealPos = slides.length - 2;
        const lastPos = slides.length - 1;
        let currentPos = firstRealPos;

        function prefersReducedMotion() {
            return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        }

        function scrollToPos(pos, animate) {
            const target = slides[pos];
            if (!target) return;
            currentPos = pos;
            const behavior = animate && !prefersReducedMotion() ? "smooth" : "instant";
            target.scrollIntoView({ behavior, inline: "center", block: "nearest" });
        }

        // A track közepéhez legközelebb eső slide indexe — a viewport
        // koordinátáiból számolva, hogy padding/gap/box-model-től
        // függetlenül mindig megbízható legyen.
        function nearestPos() {
            const trackRect = track.getBoundingClientRect();
            const trackCenter = trackRect.left + trackRect.width / 2;
            let closest = firstRealPos;
            let minDist = Infinity;
            slides.forEach((slide, i) => {
                const r = slide.getBoundingClientRect();
                const dist = Math.abs((r.left + r.width / 2) - trackCenter);
                if (dist < minDist) {
                    minDist = dist;
                    closest = i;
                }
            });
            return closest;
        }

        // Ha a görgetés egy klón-pozíción állt meg, animáció nélkül
        // átugrunk a neki megfelelő valódi slide-ra — ez a végtelen
        // hurok "varrata", ami a néző számára láthatatlan.
        function settleLoop() {
            const pos = nearestPos();
            if (pos === 0) {
                scrollToPos(lastRealPos, false);
            } else if (pos === lastPos) {
                scrollToPos(firstRealPos, false);
            } else {
                currentPos = pos;
            }
        }

        let scrollDebounce = null;
        track.addEventListener("scroll", () => {
            if (scrollDebounce) clearTimeout(scrollDebounce);
            scrollDebounce = setTimeout(settleLoop, 120);
        }, { passive: true });

        // Modern böngészőkben a "scrollend" pontosabb/gyorsabb jelzés a
        // fenti debounce-olt "scroll" tartalék mellett.
        track.addEventListener("scrollend", () => {
            if (scrollDebounce) clearTimeout(scrollDebounce);
            settleLoop();
        });

        prevBtn?.addEventListener("click", () => scrollToPos(nearestPos() - 1, true));
        nextBtn?.addEventListener("click", () => scrollToPos(nearestPos() + 1, true));

        track.addEventListener("keydown", e => {
            if (e.key === "ArrowRight") {
                e.preventDefault();
                scrollToPos(nearestPos() + 1, true);
            } else if (e.key === "ArrowLeft") {
                e.preventDefault();
                scrollToPos(nearestPos() - 1, true);
            }
        });

        // Kezdő pozíció: az első valódi kép, animáció nélkül (nincs
        // villanás/ugrás betöltéskor).
        scrollToPos(firstRealPos, false);

        let resizeDebounce = null;
        window.addEventListener("resize", () => {
            if (resizeDebounce) clearTimeout(resizeDebounce);
            resizeDebounce = setTimeout(() => scrollToPos(currentPos, false), 150);
        });
    }

    // Nyelvváltáskor NEM építjük újra a carouselt (az elrontaná a jelenlegi
    // görgetési pozíciót és eldobná a bekötött event listenereket — lásd
    // "NE módosítsd... infinite gallery carousel" követelmény). Ehelyett
    // csak a már meglévő slide-ok alt/aria-label szövegét frissítjük
    // helyben, az aktuális nyelven.
    function updateGalleryLanguage() {
        const track = document.getElementById("galleryGrid");
        if (!track) return;
        const lang = currentLang();

        track.querySelectorAll(".gallery-slide").forEach(slide => {
            const item = GALLERY_ITEMS[Number(slide.dataset.realIndex)];
            if (!item) return;
            const alt = item.alt[lang] || item.alt.hu;
            const img = slide.querySelector("img");
            if (img) img.alt = alt;
            const btn = slide.querySelector("[data-gallery-item]");
            if (btn) btn.setAttribute("aria-label", `${alt}${siteT("galleryOpenSuffix")}`);
        });
    }

    function openLightbox(index) {
        const lightbox = document.getElementById("lightbox");
        const img = document.getElementById("lightboxImage");
        const item = GALLERY_ITEMS[Number(index)];
        if (!lightbox || !img || !item) return;

        const lang = currentLang();
        img.src = item.image;
        img.alt = item.alt[lang] || item.alt.hu;
        lightbox.hidden = false;
        document.getElementById("lightboxClose")?.focus();
        document.addEventListener("keydown", onLightboxKeydown);
    }

    function closeLightbox() {
        const lightbox = document.getElementById("lightbox");
        if (!lightbox) return;
        lightbox.hidden = true;
        document.removeEventListener("keydown", onLightboxKeydown);
    }

    function onLightboxKeydown(e) {
        if (e.key === "Escape") closeLightbox();
    }

    function renderHoursAndContact() {
        const cfg = RESTAURANT_CONFIG;
        if (!cfg) return;

        // A napnév fordítása (Hétfő→Monday stb.) — a config.js-ben tárolt,
        // VALÓDI napnév és a nyitvatartási időpontok (órák) NEM változnak,
        // csak a megjelenített napnév-CÍMKE nyelve.
        function dayLabel(day) {
            return window.SiteLanguage ? window.SiteLanguage.dayLabel(day) : day;
        }

        const hoursTable = document.getElementById("hoursTable");
        if (hoursTable) {
            hoursTable.innerHTML = cfg.openingHours.map(row => `
                <tr><td>${dayLabel(row.day)}</td><td>${row.hours}</td></tr>
            `).join("");
        }

        const footerHours = document.getElementById("footerHours");
        if (footerHours) {
            footerHours.innerHTML = cfg.openingHours.map(row => `
                <li>${dayLabel(row.day)}: ${row.hours}</li>
            `).join("");
        }

        const addressEl = document.getElementById("contactAddress");
        if (addressEl) addressEl.textContent = cfg.address.full;

        const phoneEl = document.getElementById("contactPhone");
        if (phoneEl) {
            phoneEl.textContent = cfg.phoneDisplay || cfg.phone;
            phoneEl.href = `tel:${cfg.phone.replace(/\s+/g, "")}`;
        }

        const emailEl = document.getElementById("contactEmail");
        if (emailEl) {
            emailEl.textContent = cfg.email;
            emailEl.href = `mailto:${cfg.email}`;
        }

        const footerAddress = document.getElementById("footerAddress");
        if (footerAddress) footerAddress.textContent = cfg.address.full;

        const footerPhone = document.getElementById("footerPhone");
        if (footerPhone) {
            footerPhone.textContent = cfg.phoneDisplay || cfg.phone;
            footerPhone.href = `tel:${cfg.phone.replace(/\s+/g, "")}`;
        }

        const mapIframe = document.getElementById("mapIframe");
        if (mapIframe && cfg.mapEmbedUrl) mapIframe.src = cfg.mapEmbedUrl;

        const yearEl = document.getElementById("year");
        if (yearEl) yearEl.textContent = new Date().getFullYear();
    }

    /* ---------- Sticky header ---------- */
    function initStickyHeader() {
        const header = document.getElementById("siteHeader");
        if (!header) return;

        function onScroll() {
            if (window.scrollY > 40) {
                header.classList.add("solid");
            } else {
                header.classList.remove("solid");
            }
        }

        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
    }

    /* ---------- Hamburger menu ---------- */
    function initHamburger() {
        const btn = document.getElementById("hamburgerBtn");
        const links = document.getElementById("navLinks");
        if (!btn || !links) return;

        function setOpen(open) {
            btn.setAttribute("aria-expanded", String(open));
            links.classList.toggle("open", open);
        }

        btn.addEventListener("click", () => {
            setOpen(!links.classList.contains("open"));
        });

        links.querySelectorAll("a").forEach(a => {
            a.addEventListener("click", () => setOpen(false));
        });
    }

    document.addEventListener("DOMContentLoaded", () => {
        renderMenu();
        renderGallery();
        renderHoursAndContact();
        initStickyHeader();
        initHamburger();

        document.getElementById("lightboxClose")?.addEventListener("click", closeLightbox);
        document.getElementById("lightbox")?.addEventListener("click", e => {
            if (e.target.id === "lightbox") closeLightbox();
        });

        // Nyelvváltáskor a menüt és a nyitvatartást újrarendereljük
        // (nincs bennük megőrzendő interaktív állapot), a galériát viszont
        // CSAK helyben frissítjük (lásd updateGalleryLanguage fenti
        // megjegyzését — a carousel görgetési pozíciója/listenerei nem
        // sérülhetnek nyelvváltás miatt).
        if (window.SiteLanguage) {
            window.SiteLanguage.subscribe(() => {
                renderMenu();
                renderHoursAndContact();
                updateGalleryLanguage();
            });
        }
    });
})();
