(() => {
    const initMenuMotion = () => {
        const menuSection = document.getElementById('menu');
        if (!menuSection || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

        const menuObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                entry.target.classList.toggle('is-menu-visible', entry.isIntersecting);
            });
        }, {
            threshold: 0.01,
            rootMargin: '0px 0px 12% 0px'
        });

        const observeMenuContent = () => {
            menuSection.querySelectorAll('.menu-reveal:not([data-menu-reveal-ready])').forEach((el) => {
                el.setAttribute('data-menu-reveal-ready', '');
                menuObserver.observe(el);
            });
        };

        observeMenuContent();
        new MutationObserver(observeMenuContent).observe(menuSection, {
            childList: true,
            subtree: true
        });
    };

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initMenuMotion, { once: true });
    } else {
        initMenuMotion();
    }

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) return;

    document.documentElement.classList.add('western-motion-ready');

    const addReveal = (el, type = 'dust', delay = 0) => {
        if (!el || el.hasAttribute('data-western-reveal')) return;
        el.setAttribute('data-western-reveal', type);
        el.style.setProperty('--western-delay', `${delay}ms`);
    };

    /* ================================
       HERO
    ================================= */
    addReveal(
        document.querySelector('.hero-content'),
        'saloon-left',
        40
    );

    /* ================================
       FEJEZETCÍMEK + RÓLUNK
    ================================= */
    document.querySelectorAll('.section-header').forEach((el) => {
        if (el.closest('#menu')) return;
        addReveal(el, 'dust', 0);
    });

    addReveal(
        document.querySelector('.about-image'),
        'saloon-left',
        0
    );

    addReveal(
        document.querySelector('.about-text'),
        'poster-right',
        70
    );

    /* ================================
       MIÉRT MINKET?
    ================================= */
    document.querySelectorAll('.why-card').forEach((el, i) => {
        addReveal(
            el,
            i % 2 ? 'poster-right' : 'poster-left',
            Math.min(i * 75, 300)
        );
    });

    /* ================================
       GALÉRIA
       Saloon ajtó jellegű mozgás — egyetlen
       reveal a teljes carousel-blokkra (a
       végtelenített loop miatt a slide-ok
       klónozva/újrahasznosítva vannak, így
       elemenkénti reveal nem értelmezhető).
    ================================= */
    addReveal(
        document.querySelector('.gallery-carousel'),
        'saloon-left',
        0
    );

    /* ================================
       FOGLALÁS
    ================================= */
    addReveal(
        document.querySelector('.booking-text'),
        'poster-left',
        0
    );

    addReveal(
        document.querySelector('.booking-visual'),
        'badge',
        90
    );

    /* ================================
       KAPCSOLAT
    ================================= */
    addReveal(
        document.querySelector('.hours-table'),
        'poster-left',
        0
    );

    addReveal(
        document.querySelector('.map-embed'),
        'saloon-right',
        80
    );

    /* ================================
       FOOTER
    ================================= */
    document.querySelectorAll('.footer-grid > *').forEach((el, i) => {
        addReveal(
            el,
            i % 2 ? 'poster-right' : 'poster-left',
            i * 70
        );
    });

    /* ================================
       SCROLL FIGYELÉS

       Nem csak egyszer fut le.
       Ha az elem kimegy a képernyőről,
       visszaáll.

       Így visszagörgetéskor is
       újra animálódik.
    ================================= */
    const observed = [
        ...document.querySelectorAll('[data-western-reveal]')
    ];

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {

            if (entry.isIntersecting) {
                entry.target.classList.add(
                    'is-western-visible'
                );
            } else {
                entry.target.classList.remove(
                    'is-western-visible'
                );
            }

        });
    }, {
        threshold: 0.16,
        rootMargin: '-5% 0px -8% 0px'
    });

    observed.forEach((el) => {
        observer.observe(el);
    });

    /* ================================
       DINAMIKUS ELEMEK

       Az home.js által generált étlap
       és galéria elemeket is figyeli.
    ================================= */
    const dynamicRoots = [
        document.getElementById('galleryGrid')
    ].filter(Boolean);

    const rebindDynamic = () => {
        /* Galéria — egyetlen carousel-blokk, nem
           soronkénti elemek (lásd fenti megjegyzés). */
        const galleryCarouselDynamic = document.querySelector(
            '.gallery-carousel:not([data-western-reveal])'
        );
        if (galleryCarouselDynamic) {
            addReveal(galleryCarouselDynamic, 'saloon-left', 0);
            observer.observe(galleryCarouselDynamic);
        }
    };

    if (dynamicRoots.length) {

        const mo = new MutationObserver(
            rebindDynamic
        );

        dynamicRoots.forEach((root) => {
            mo.observe(root, {
                childList: true
            });
        });

        rebindDynamic();
    }

})();
