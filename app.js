/* =========================================
   APP.JS - GLOBAL CONTROLLER
   Handles: Loader, Cursor, Scroll, Nav
   ========================================= */
document.addEventListener("DOMContentLoaded", () => {
    
    // --- 1. THE "RAY" LOADER ---
    const loader = document.querySelector('.loader-screen');
    if(loader) {
        // Wait 2.5s for the ray animation to complete
        setTimeout(() => {
            loader.classList.add('finished');
            document.body.classList.remove('loading');
        }, 2500);
    }

    // --- 2. SMOOTH SCROLL (LENIS) ---
    // WRAP THIS IN A CHECK to prevent crashing if the CDN fails
    if (typeof Lenis !== 'undefined') {
        const lenis = new Lenis({
            duration: 1.2,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            smooth: true,
            touchMultiplier: 2
        });

        function raf(time) {
            lenis.raf(time);
            requestAnimationFrame(raf);
        }
        requestAnimationFrame(raf);
    } else {
        console.warn("Lenis Scroll library not loaded. Smooth scroll disabled.");
    }

    // ... rest of your code (Cursor, Scroll Reveal, etc.)
});

    // --- 3. CUSTOM CURSOR (Optional Luxury Touch) ---
    // Only active on desktop
    if (window.matchMedia("(min-width: 992px)").matches) {
        const cursorDot = document.createElement('div');
        const cursorCircle = document.createElement('div');
        
        cursorDot.className = 'cursor-dot';
        cursorCircle.className = 'cursor-circle';
        
        // Add styles dynamically if not in CSS
        cursorDot.style.cssText = `position:fixed; top:0; left:0; width:6px; height:6px; background:var(--ray-gold); border-radius:50%; pointer-events:none; z-index:10000; transition: transform 0.1s;`;
        cursorCircle.style.cssText = `position:fixed; top:0; left:0; width:40px; height:40px; border:1px solid var(--earth-deep); border-radius:50%; pointer-events:none; z-index:10000; transition: transform 0.15s, width 0.3s, height 0.3s, background 0.3s; transform: translate(-50%, -50%);`;
        
        document.body.appendChild(cursorDot);
        document.body.appendChild(cursorCircle);

        window.addEventListener('mousemove', (e) => {
            const posX = e.clientX;
            const posY = e.clientY;

            // Dot follows instantly
            cursorDot.style.transform = `translate(${posX}px, ${posY}px)`;
            
            // Circle follows with lag (handled by CSS transition) and offset
            cursorCircle.style.left = `${posX}px`;
            cursorCircle.style.top = `${posY}px`;
        });

        // Hover Effects
        document.querySelectorAll('a, button, .bento-card, input').forEach(el => {
            el.addEventListener('mouseenter', () => {
                cursorCircle.style.width = '60px';
                cursorCircle.style.height = '60px';
                cursorCircle.style.background = 'rgba(212, 175, 55, 0.1)';
                cursorCircle.style.borderColor = 'var(--ray-gold)';
            });
            el.addEventListener('mouseleave', () => {
                cursorCircle.style.width = '40px';
                cursorCircle.style.height = '40px';
                cursorCircle.style.background = 'transparent';
                cursorCircle.style.borderColor = 'var(--earth-deep)';
            });
        });
    }

    // --- 4. SCROLL REVEAL OBSERVER ---
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if(entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.reveal-up').forEach(el => observer.observe(el));

    // --- 5. GLASS NAV BEHAVIOR ---
    const nav = document.querySelector('.nav-glass');
    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const current = window.scrollY;
        
        if(current > 50) nav.classList.add('scrolled');
        else nav.classList.remove('scrolled');
        
        // Smart Hide Logic
        if(current > lastScroll && current > 100) {
            nav.style.transform = 'translateX(-50%) translateY(-150%)';
        } else {
            nav.style.transform = 'translateX(-50%) translateY(0)';
        }
        lastScroll = current;
    });
});