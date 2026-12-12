(() => {
    const header = document.getElementById('site-header');
    const navToggle = document.getElementById('nav-toggle');
    const mainNav = document.getElementById('main-nav');
    const navLinks = Array.from(document.querySelectorAll('.main-nav__link'));

    // Sticky header elevation state
    const updateHeaderState = () => {
        if (!header) return;
        header.classList.toggle('is-scrolled', window.scrollY > 40);
    };
    window.addEventListener('scroll', updateHeaderState, { passive: true });
    updateHeaderState();

    // Mobile drawer toggle
    if (navToggle && mainNav) {
        const closeMenu = () => {
            mainNav.classList.remove('is-open');
            navToggle.classList.remove('is-open');
            navToggle.setAttribute('aria-expanded', 'false');
        };

        navToggle.addEventListener('click', () => {
            const isOpen = mainNav.classList.toggle('is-open');
            navToggle.classList.toggle('is-open', isOpen);
            navToggle.setAttribute('aria-expanded', String(isOpen));
        });

        navLinks.forEach((link) => {
            link.addEventListener('click', closeMenu);
        });

        document.addEventListener('keydown', (event) => {
            if (event.key === 'Escape') closeMenu();
        });
    }

    // Active section highlight while scrolling
    const trackedSections = navLinks
        .map((link) => {
            const id = link.getAttribute('href');
            const section = id && id.startsWith('#') ? document.querySelector(id) : null;
            return section ? { link, section } : null;
        })
        .filter(Boolean);

    if ('IntersectionObserver' in window && trackedSections.length > 0) {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (!entry.isIntersecting) return;
                    const match = trackedSections.find((item) => item.section === entry.target);
                    if (!match) return;
                    navLinks.forEach((link) => link.classList.remove('is-active'));
                    match.link.classList.add('is-active');
                });
            },
            { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
        );

        trackedSections.forEach(({ section }) => observer.observe(section));
    }

    // Tabs for Trayectoria / Prensa y Medios
    const tabButtons = Array.from(document.querySelectorAll('.tabs__btn'));
    const tabPanels = Array.from(document.querySelectorAll('.tabs__panel'));

    tabButtons.forEach((btn) => {
        btn.addEventListener('click', () => {
            const targetId = btn.getAttribute('aria-controls');

            tabButtons.forEach((b) => {
                const active = b === btn;
                b.classList.toggle('is-active', active);
                b.setAttribute('aria-selected', String(active));
            });

            tabPanels.forEach((panel) => {
                const active = panel.id === targetId;
                panel.classList.toggle('is-active', active);
                panel.hidden = !active;
            });
        });
    });
    // Lite YouTube click-to-play facade (saves ~900 KB on initial mobile load)
    document.querySelectorAll('.video-facade[data-youtube-id]').forEach((btn) => {
        btn.addEventListener('click', () => {
            const videoId = btn.getAttribute('data-youtube-id');
            const title = btn.getAttribute('data-youtube-title') || 'YouTube Video';
            const iframe = document.createElement('iframe');
            iframe.src = `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`;
            iframe.title = title;
            iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
            iframe.referrerPolicy = 'strict-origin-when-cross-origin';
            iframe.allowFullscreen = true;
            btn.replaceWith(iframe);
        });
    });
})();
