/* =========================================================
   LASSZÓ RANCH — ÁLTALÁNOS OLDAL VISELKEDÉS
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
            image: "gulyas.webp",
            alt: { hu: "Gőzölgő gulyásleves kis bográcsban, kenyérrel", en: "Steaming goulash in a small cauldron with bread" },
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
            image: "rantott-sertesszelet.webp",
            alt: { hu: "Rántott sertésszelet petrezselymes burgonyával és citrommal", en: "Breaded pork cutlet with parsley potatoes and lemon" },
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
            image: "somloi-galuska.webp",
            alt: { hu: "Somlói galuska csokoládéöntettel, dióval és tejszínhabbal", en: "Somlói sponge cake with chocolate sauce, walnuts and whipped cream" },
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

    const GALLERY_ITEMS = [
        {
            image: "etterem-bejarat.webp",
            alt: { hu: "Az étterem lámpással megvilágított fa bejárata", en: "Lantern-lit wooden restaurant entrance" }
        },
        {
            image: "vendegter.webp",
            alt: { hu: "Hosszú terített asztal a szekérkerékcsillár alatt", en: "Long dining table under a wagon-wheel chandelier" }
        },
        {
            image: "esti-teritek.webp",
            alt: { hu: "Gyertyafényes teríték a gerendás vendégtérben", en: "Candlelit table beneath timber beams" }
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
                            <img src="${item.image}" alt="${item.alt[lang] || item.alt.hu}" loading="lazy">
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

    /* ---------- Galéria: végtelenített carousel ---------- */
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
                        <span class="gallery-item">
                            <span class="gallery-inner" style="display:block">
                                <img src="${item.image}" alt="${alt}" loading="lazy" decoding="async">
                            </span>
                        </span>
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
        const copyCount = hasLoop ? 3 : 1;
        track.innerHTML = Array.from({ length: copyCount }, () =>
            items.map(slideMarkup).join("")
        ).join("");

        track.querySelectorAll("[data-gallery-item]").forEach((btn, i) => {
            if (hasLoop && (i < items.length || i >= 2 * items.length)) {
                btn.tabIndex = -1;
                btn.closest(".gallery-slide").setAttribute("aria-hidden", "true");
            }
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
        const cycleLength = items.length;
        let targetPos = cycleLength;
        let animationFrame = 0;
        let resizeFrame = 0;
        let slideCenters = [];
        let centeredPositions = [];
        let cycleDistance = 0;
        let velocity = 0;
        let lastFrameTime = 0;
        let lastFrameLeft = 0;
        const originalSnapType = track.style.scrollSnapType;
        const originalScrollBehavior = track.style.scrollBehavior;

        function prefersReducedMotion() {
            return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        }

        function measureSlides() {
            const trackCenter = track.clientWidth / 2;
            slideCenters = slides.map(slide => slide.offsetLeft + slide.offsetWidth / 2);
            centeredPositions = slideCenters.map(center => center - trackCenter);
            cycleDistance = slideCenters[cycleLength * 2] - slideCenters[cycleLength];
        }

        function positionFor(pos) {
            return centeredPositions[pos] ?? null;
        }

        function cycleWidth() {
            return cycleDistance;
        }

        function restoreSnapType() {
            track.style.scrollSnapType = originalSnapType;
            track.style.scrollBehavior = originalScrollBehavior;
        }

        function setScrollLeftInstant(left) {
            const previousSnap = track.style.scrollSnapType;
            const previousBehavior = track.style.scrollBehavior;
            track.style.scrollSnapType = "none";
            track.style.scrollBehavior = "auto";
            track.scrollLeft = left;
            track.style.scrollSnapType = previousSnap;
            track.style.scrollBehavior = previousBehavior;
        }

        function finishProgrammaticScroll() {
            animationFrame = 0;
            velocity = 0;
            restoreSnapType();
            targetPos = nearestPos();
            if (targetPos < cycleLength) {
                shiftCopy(1);
            } else if (targetPos >= cycleLength * 2) {
                shiftCopy(-1);
            }
        }

        function shiftCopy(direction) {
            const distance = cycleWidth();
            if (!Number.isFinite(distance) || distance <= 0) return false;
            setScrollLeftInstant(track.scrollLeft + direction * distance);
            targetPos += direction * cycleLength;
            return true;
        }

        function keepTargetInMiddleCopy() {
            while (targetPos < cycleLength) {
                if (!shiftCopy(1)) return;
            }
            while (targetPos >= cycleLength * 2) {
                if (!shiftCopy(-1)) return;
            }
        }

        function scrollToPos(pos, animate) {
            const target = slides[pos];
            if (!target) return;
            if (animationFrame) cancelAnimationFrame(animationFrame);
            animationFrame = 0;
            targetPos = pos;
            keepTargetInMiddleCopy();
            const targetLeft = positionFor(targetPos);
            if (targetLeft === null) return;
            track.style.scrollSnapType = "none";
            track.style.scrollBehavior = "auto";

            if (!animate || prefersReducedMotion() || document.visibilityState === "hidden") {
                setScrollLeftInstant(targetLeft);
                finishProgrammaticScroll();
                return;
            }

            const startLeft = track.scrollLeft;
            const distance = targetLeft - startLeft;
            const startTime = performance.now();
            const duration = 250;
            const initialVelocity = velocity;
            const startTangent = distance
                ? Math.max(-0.7, Math.min(0.7, initialVelocity * duration / distance))
                : 0;
            lastFrameTime = startTime;
            lastFrameLeft = startLeft;
            const step = now => {
                const progress = Math.min((now - startTime) / duration, 1);
                const t2 = progress * progress;
                const t3 = t2 * progress;
                const position = (2 * t3 - 3 * t2 + 1) * startLeft
                    + (t3 - 2 * t2 + progress) * startTangent * distance
                    + (-2 * t3 + 3 * t2) * targetLeft;
                track.scrollLeft = position;
                const elapsed = now - lastFrameTime;
                if (elapsed > 0) velocity = (position - lastFrameLeft) / elapsed;
                lastFrameTime = now;
                lastFrameLeft = position;
                if (progress < 1) {
                    animationFrame = requestAnimationFrame(step);
                } else {
                    track.scrollLeft = targetLeft;
                    finishProgrammaticScroll();
                }
            };
            animationFrame = requestAnimationFrame(step);
        }

        document.addEventListener("visibilitychange", () => {
            if (document.visibilityState !== "hidden" || !animationFrame) return;
            cancelAnimationFrame(animationFrame);
            const targetLeft = positionFor(targetPos);
            if (targetLeft !== null) setScrollLeftInstant(targetLeft);
            finishProgrammaticScroll();
        });

        function nearestPos() {
            let closest = targetPos;
            let minDist = Infinity;
            slideCenters.forEach((center, i) => {
                const dist = Math.abs(center - track.scrollLeft - track.clientWidth / 2);
                if (dist < minDist) {
                    minDist = dist;
                    closest = i;
                }
            });
            return closest;
        }

        function settleSwipe() {
            if (animationFrame) return;
            velocity = 0;
            restoreSnapType();
            targetPos = nearestPos();
            if (targetPos < cycleLength) {
                shiftCopy(1);
            } else if (targetPos >= cycleLength * 2) {
                shiftCopy(-1);
            }
        }

        if ("onscrollend" in track) {
            track.addEventListener("scrollend", settleSwipe);
        } else {
            let scrollDebounce = null;
            track.addEventListener("scroll", () => {
                if (scrollDebounce) clearTimeout(scrollDebounce);
                scrollDebounce = setTimeout(settleSwipe, 180);
            }, { passive: true });
        }

        const syncTargetToSwipe = () => {
            if (animationFrame) cancelAnimationFrame(animationFrame);
            animationFrame = 0;
            velocity = 0;
            restoreSnapType();
            targetPos = nearestPos();
        };
        track.addEventListener("pointerdown", syncTargetToSwipe, { passive: true });
        track.addEventListener("wheel", syncTargetToSwipe, { passive: true });

        prevBtn?.addEventListener("click", () => scrollToPos(targetPos - 1, true));
        nextBtn?.addEventListener("click", () => scrollToPos(targetPos + 1, true));

        track.addEventListener("keydown", e => {
            if (e.key === "ArrowRight") {
                e.preventDefault();
                scrollToPos(targetPos + 1, true);
            } else if (e.key === "ArrowLeft") {
                e.preventDefault();
                scrollToPos(targetPos - 1, true);
            }
        });

        measureSlides();
        scrollToPos(targetPos, false);

        window.addEventListener("resize", () => {
            if (resizeFrame) cancelAnimationFrame(resizeFrame);
            resizeFrame = requestAnimationFrame(() => {
                resizeFrame = 0;
                if (animationFrame) cancelAnimationFrame(animationFrame);
                animationFrame = 0;
                velocity = 0;
                restoreSnapType();
                measureSlides();
                scrollToPos(targetPos, false);
            });
        });
    }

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

    let returnFocus;
    function openLightbox(index) {
        returnFocus = document.activeElement;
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
        returnFocus?.focus({preventScroll: true});
        document.removeEventListener("keydown", onLightboxKeydown);
    }

    function onLightboxKeydown(e) {
        if (e.key === "Tab") e.preventDefault();
        if (e.key === "Escape") closeLightbox();
    }


    document.addEventListener("DOMContentLoaded", () => {
        renderMenu();
        renderGallery();

        document.getElementById("lightboxClose")?.addEventListener("click", closeLightbox);
        document.getElementById("lightbox")?.addEventListener("click", e => {
            if (e.target.id === "lightbox") closeLightbox();
        });

        if (window.SiteLanguage) {
            window.SiteLanguage.subscribe(() => {
                renderMenu();

                updateGalleryLanguage();
            });
        }
    });
})();
