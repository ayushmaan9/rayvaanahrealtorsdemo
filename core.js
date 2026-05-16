/* /public/js/core.js */
document.addEventListener("DOMContentLoaded", () => {
    // 1. SUNLIGHT LOADER
    const loader = document.querySelector('.loader-screen');
    const ray = document.querySelector('.the-ray');
    if (loader && ray) {
        const minTimePromise = new Promise(resolve => setTimeout(resolve, CONFIG.SETTINGS.LOADER_MIN_TIME));
        const animationPromise = new Promise(resolve => {
            ray.addEventListener('animationend', resolve, { once: true });
        });
        Promise.all([minTimePromise, animationPromise]).then(() => {
            loader.classList.add('finished');
            setTimeout(window.triggerReveals, 300); 
        });
    } else { window.triggerReveals(); }

    // 2. SCROLL ENGINE
    window.triggerReveals = function() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                    observer.unobserve(entry.target); 
                }
            });
        }, { threshold: 0.1, rootMargin: "0px 0px -50px 0px" });
        document.querySelectorAll('.reveal-up').forEach(el => observer.observe(el));
    };

    // 3. NAV SCROLL
    const nav = document.querySelector('.nav-glass');
    let ticking = false;
    if (nav) {
        window.addEventListener('scroll', () => {
            if (!ticking) {
                window.requestAnimationFrame(() => {
                    nav.classList.toggle('scrolled', window.scrollY > 50);
                    ticking = false;
                });
                ticking = true;
            }
        });
    }

    // 4. MODALS
    window.openModal = function(id) { const m = document.getElementById(id); if(m) { m.classList.add('active'); document.body.style.overflow = 'hidden'; } };
    window.closeModal = function() { document.querySelectorAll('.modal-overlay').forEach(m => m.classList.remove('active')); document.body.style.overflow = ''; };
    document.querySelectorAll('.close-modal, .modal-overlay').forEach(el => el.addEventListener('click', (e) => { if (e.target === el) window.closeModal(); }));
    document.querySelectorAll('.trigger-query').forEach(btn => btn.addEventListener('click', (e) => { e.preventDefault(); const target = btn.dataset.modalTarget || 'query-modal'; window.openModal(target); }));

    // 5. LEAD CAPTURE
    if (!sessionStorage.getItem('ray_welcome')) {
        setTimeout(() => { if(!document.querySelector('.modal-overlay.active')) { window.openModal('welcome-modal'); sessionStorage.setItem('ray_welcome', 'true'); } }, CONFIG.SETTINGS.WELCOME_POPUP_DELAY);
    }
    if (window.innerWidth > 992 && CONFIG.SETTINGS.EXIT_INTENT_ENABLED) {
        let exitIntentShown = false;
        document.addEventListener('mouseleave', (e) => {
            if (e.clientY < 20 && !exitIntentShown && !sessionStorage.getItem('ray_exit')) {
                if(!document.querySelector('.modal-overlay.active')) {
                    const m = document.getElementById('query-modal');
                    if(m) { window.openModal('query-modal'); sessionStorage.setItem('ray_exit', 'true'); exitIntentShown = true; }
                }
            }
        });
    }
    const yr = document.getElementById('year'); if(yr) yr.innerText = new Date().getFullYear();
});