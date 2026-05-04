// 1. Cursor Customizado (Otimizado)
const cursor = document.getElementById('cursor');
let mouseX = window.innerWidth / 2;
let mouseY = window.innerHeight / 2;
let isCursorUpdating = false;

document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    if (!isCursorUpdating) {
        requestAnimationFrame(updateCursor);
        isCursorUpdating = true;
    }
}, { passive: true });

function updateCursor() {
    cursor.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate3d(-50%, -50%, 0)`;
    
    // Update Parallax Hover Cards
    document.querySelectorAll('.floating-card').forEach(function(move){
        let moving_value = 15;
        let x = (mouseX * moving_value) / 250;
        let y = (mouseY * moving_value) / 250;
        
        if (move.classList.contains('is-hovering')) {
            move.style.transform = `translate3d(${x}px, ${y - 10}px, 0) scale(1.05) rotate(-1deg)`;
        } else {
            move.style.transform = `translate3d(${x}px, ${y}px, 0) scale(1) rotate(-1deg)`;
        }
    });

    isCursorUpdating = false;
}

document.querySelectorAll('.cursor-hover').forEach(el => {
    el.addEventListener('mouseenter', () => cursor.classList.add('hovered'), { passive: true });
    el.addEventListener('mouseleave', () => cursor.classList.remove('hovered'), { passive: true });
});

document.querySelectorAll('.floating-card').forEach(card => {
    card.addEventListener('mouseenter', () => card.classList.add('is-hovering'));
    card.addEventListener('mouseleave', () => card.classList.remove('is-hovering'));
});

// 2. Parallax Leve foi movido para updateCursor() acima para melhor performance.

// 3. Flashlight nos cards com glassmorphism
document.querySelectorAll('.flashlight-card').forEach(card => {
    let isFlashlightUpdating = false;
    card.addEventListener('mousemove', e => {
        if (!isFlashlightUpdating) {
            requestAnimationFrame(() => {
                const rect = card.getBoundingClientRect();
                card.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
                card.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
                isFlashlightUpdating = false;
            });
            isFlashlightUpdating = true;
        }
    }, { passive: true });
});

// 4. Lenis Smooth Scroll
const lenis = new Lenis({
    duration: 0.8,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smooth: true,
});

// Lenis loop is handled by GSAP ticker on line 1080 for perfect sync

// 6. Configuração GSAP e Loader
gsap.registerPlugin(ScrollTrigger);

function animateSplitText() {
    document.querySelectorAll('.split-target').forEach(el => {
        const text = el.innerText;
        const words = text.split(' ');
        el.innerHTML = '';
        words.forEach(word => {
            const spanWrap = document.createElement('span');
            spanWrap.className = 'word-wrap';
            spanWrap.innerHTML = `<span class="word-inner">${word}&nbsp;</span>`;
            el.appendChild(spanWrap);
        });
    });

    return gsap.to('.word-inner', {
        y: "0%",
        duration: 1.2,
        ease: "power4.out",
        stagger: 0.1
    });
}

// Foolproof Initialization to guarantee GSAP timeline execution regardless of browser parsing speeds
function initApp() {
    try {
        // Lock Scroll during Preloader
        if (typeof lenis !== 'undefined') lenis.stop();
        document.body.style.overflow = 'hidden';

    const tl = gsap.timeline({
        onComplete: () => {
            // Unlock Scroll
            lenis.start();
            document.body.style.overflow = '';
        }
    });
    
    // Local object for progress tweening instead of 'this' binding for maximum safety
    const progress = { val: 0 };
    const percentEl = document.getElementById('preloader-percent');

    // Phase 3: Preloader Timeline
    tl.to('.preloader-content', { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out', delay: 0.2 })
      // Animate fake progress 0 to 100%
      .to(progress, { 
          val: 100, 
          duration: 2.5, 
          ease: 'power3.inOut',
          onUpdate: () => {
              if(percentEl) percentEl.innerText = Math.round(progress.val) + '%';
          }
      }, "-=0.2")
      // Grow Bar Width sync
      .to('#preloader-bar', { width: '100%', duration: 2.5, ease: 'power3.inOut' }, "<")
      // Fade out Preloader Content
      .to('.preloader-content', { opacity: 0, y: -20, duration: 0.6, ease: 'power2.in' })
      // Open Dual Curtains
      .to('.preloader-curtain-top', { yPercent: -100, duration: 1.2, ease: 'power4.inOut' }, "+=0.1")
      .to('.preloader-curtain-bottom', { yPercent: 100, duration: 1.2, ease: 'power4.inOut' }, "<")
      // Hide entire preloader container from DOM layout
      .set('#preloader', { display: 'none' })
      // Make sure Body opacity is 1 (fallback safety)
      .set("body", { opacity: 1 })
      
      // Enter Navbar
      .to('#main-header', { opacity: 1, y: 0, duration: 1, ease: 'power3.out' }, "-=0.8")
      
      // Enter Hero Animation sequence
      .from(".hero-badge", { opacity: 0, y: 20, duration: 0.6 }, "-=0.6")
      .add(animateSplitText(), "-=0.4") 
      .from(".hero-subtext", { opacity: 0, y: 30, duration: 0.8, ease: "power3.out" }, "-=0.8")
      .from(".hero-cta", { opacity: 0, scale: 0.95, duration: 0.6, ease: "back.out(1.5)" }, "-=0.4")
      .from(".hero-scroll-indicator", { opacity: 0, duration: 0.4 }, "-=0.2")
      .from(".hero-visual-card", { opacity: 0, x: 40, rotationY: 15, duration: 1, ease: "power3.out"}, "-=1.5");
      
    // Phase 3: Mobile Menu Hamburger Logic
    const hamburgerBtn = document.getElementById('hamburger-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileLinks = document.querySelectorAll('.mobile-link > *');
    let isMenuOpen = false;

    if (hamburgerBtn && mobileMenu) {
        hamburgerBtn.addEventListener('click', () => {
            isMenuOpen = !isMenuOpen;
            hamburgerBtn.classList.toggle('active', isMenuOpen);
            
            if (isMenuOpen) {
                // Open Menu
                gsap.to(mobileMenu, { autoAlpha: 1, duration: 0.4, ease: 'power2.out' });
                gsap.to(mobileLinks, { y: '0%', stagger: 0.05, duration: 0.6, ease: 'power3.out', delay: 0.1 });
                lenis.stop();
            } else {
                // Close Menu
                gsap.to(mobileLinks, { y: '100%', stagger: 0.05, duration: 0.4, ease: 'power2.in' });
                gsap.to(mobileMenu, { autoAlpha: 0, duration: 0.4, ease: 'power2.in', delay: 0.2 });
                lenis.start();
            }
        });

        // Close menu and navigate when clicking a link
        document.querySelectorAll('#mobile-menu a[href^="#"]').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = link.getAttribute('href');
                const targetEl = document.querySelector(targetId);
                if (isMenuOpen) {
                    // Close menu
                    isMenuOpen = false;
                    hamburgerBtn.classList.remove('active');
                    gsap.to(mobileLinks, { y: '100%', stagger: 0.05, duration: 0.4, ease: 'power2.in' });
                    gsap.to(mobileMenu, { autoAlpha: 0, duration: 0.4, ease: 'power2.in', delay: 0.2, onComplete: () => {
                        lenis.start();
                        // Scroll to section after menu closes
                        if (targetEl) {
                            lenis.scrollTo(targetEl, { offset: 0, duration: 1.2 });
                        }
                    }});
                }
            });
        });
        
        // Desktop navbar & general anchor links smooth scroll using Lenis
        document.querySelectorAll('a[href^="#"]:not(#mobile-menu a)').forEach(link => {
            link.addEventListener('click', (e) => {
                const targetId = link.getAttribute('href');
                if (targetId && targetId !== '#') {
                    e.preventDefault();
                    const targetEl = document.querySelector(targetId);
                    if (targetEl && typeof lenis !== 'undefined') {
                        lenis.scrollTo(targetEl, { offset: 0, duration: 1.2 });
                    }
                }
            });
        });
    }
    
    } catch (err) {
        console.error("Critical error in GSAP initialization:", err);
        // BRUTE-FORCE FALLBACK: If anything crashes, destroy preloader and unlock site instantly.
        const p = document.getElementById('preloader');
        if (p) p.style.display = 'none';
        document.body.style.overflow = '';
        document.body.style.opacity = '1';
        if (typeof lenis !== 'undefined') lenis.start();
    }
} // End initApp

// Execute reliably
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
} else {
    initApp();
}

// ABSOLUTE FAILSAFE: If after 8.5 seconds the preloader is still on screen (due to timeline freeze or heavy blocking), kill it.
setTimeout(() => {
    const p = document.getElementById('preloader');
    if (p && getComputedStyle(p).display !== 'none') {
        p.style.display = 'none';
        document.body.style.overflow = '';
        document.body.style.opacity = '1';
        if (typeof lenis !== 'undefined') lenis.start();
        console.warn("Failsafe engaged: Preloader was destroyed forcefully.");
    }
}, 8500);

// 1. Lenis + ScrollTrigger Sync
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((time) => lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);

    // 3. Navbar Scrollspy active state
    document.querySelectorAll('section[id]').forEach(section => {
        ScrollTrigger.create({
            trigger: section,
            start: 'top 50%', end: 'bottom 50%',
            onEnter: () => setActiveNav(section.id),
            onEnterBack: () => setActiveNav(section.id),
        });
    });
    function setActiveNav(id) {
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
            if(link.getAttribute('href') === '#' + id) {
                link.classList.add('active');
            }
        });
    }

    // 4. Global Scroll Reveals
    gsap.utils.toArray('.scroll-reveal').forEach(el => {
        gsap.from(el, {
            y: 50, opacity: 0, duration: 0.8, ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 80%' }
        });
    });

    // Parallax Blobs
    // Removed GSAP parallax for .liquid-blob because it conflicts with CSS float animation 
    // and massive backdrop-filters are too heavy for GPU on scroll frame repaints.

    // 5. Seção 2: Manifesto Scrub
    const manifestoWords = document.querySelectorAll('.manifesto-word');
    manifestoWords.forEach((word) => {
        word.style.willChange = 'opacity, transform';
        gsap.fromTo(word, 
            { opacity: 0.1, y: 15 },
            { opacity: 1, y: 0,
              scrollTrigger: { trigger: word, start: 'top 85%', end: 'top 40%', scrub: 1 }
            }
        );
    });

    // 6. Seção 3: O Problema (Layered Pinning Effect)
    gsap.utils.toArray('.sintoma-panel').forEach((panel, i) => {
        ScrollTrigger.create({
            trigger: panel,
            start: "top top", 
            pin: true, 
            pinSpacing: false 
        });
    });

    // 7. Seção 4: Processo Timeline
    const processCards = gsap.utils.toArray('.process-card');
    if (processCards.length > 0) {
        gsap.fromTo('.timeline-line', 
            { scaleY: 0 },
            { scaleY: 1, ease: 'none',
              scrollTrigger: { trigger: '.process-section', start: 'top 60%', end: 'bottom 80%', scrub: 1 }
            }
        );
        processCards.forEach((card, i) => {
            gsap.from(card, {
                x: i % 2 === 0 ? -80 : 80, opacity: 0, duration: 1,
                ease: 'power3.out',
                scrollTrigger: { trigger: card, start: 'top 75%' }
            });
        });
    }

    // 8. Seção 5: Pilares Click Toggle
    document.querySelectorAll('.pillar-card').forEach(card => {
        const desc = card.querySelector('.card-description');
        card.addEventListener('click', () => {
            const isOpen = card.classList.contains('is-open');
            // Close all other cards first
            document.querySelectorAll('.pillar-card.is-open').forEach(other => {
                if (other !== card) {
                    other.classList.remove('is-open');
                    gsap.to(other.querySelector('.card-description'), { maxHeight: '0px', opacity: 0, duration: 0.4, ease: 'power2.in' });
                }
            });
            if (isOpen) {
                card.classList.remove('is-open');
                gsap.to(desc, { maxHeight: '0px', opacity: 0, duration: 0.4, ease: 'power2.in' });
            } else {
                card.classList.add('is-open');
                gsap.to(desc, { maxHeight: '200px', opacity: 1, duration: 0.5, ease: 'power2.out' });
            }
        });
        // Keep hover for desktop
        card.addEventListener('mouseenter', () => {
            if (!card.classList.contains('is-open')) {
                gsap.to(desc, { maxHeight: '200px', opacity: 1, duration: 0.5, ease: 'power2.out' });
            }
        });
        card.addEventListener('mouseleave', () => {
            if (!card.classList.contains('is-open')) {
                gsap.to(desc, { maxHeight: '0px', opacity: 0, duration: 0.4, ease: 'power2.in' });
            }
        });
    });



    // 10. Seção 7: Archetypes Tags Float
    gsap.utils.toArray('.archetype-tag').forEach((tag, i) => {
        gsap.to(tag, {
            y: Math.random() * 20 - 10,
            duration: 2 + Math.random() * 2,
            ease: 'sine.inOut',
            yoyo: true, repeat: -1,
            delay: i * 0.2
        });
    });

    // 10b. Seção 7: Arquétipos Mobile Vertical Pin
    if (typeof ScrollTrigger !== 'undefined') {
        let mm = gsap.matchMedia();
        
        mm.add("(max-width: 767px)", () => {
            const pinSection = document.querySelector('.archetype-mobile-pin');
            const track = document.querySelector('.archetype-cards-stack');
            const cards = gsap.utils.toArray('.archetype-cards-stack .mobile-archetype-card-v2');
            const indicators = gsap.utils.toArray('.archetype-mobile-pin .indicator-item');
            const progressLine = document.querySelector('.archetype-mobile-pin .active-progress-line');

            if (!pinSection || !track || cards.length === 0) return;

            const initVerticalPin = () => {
                // Kill existing triggers
                ScrollTrigger.getAll().forEach(st => {
                    if (st.trigger === pinSection) st.kill();
                });

                const totalScroll = track.scrollHeight;

                // Initial indicator state
                gsap.set(indicators[0], { color: '#01859C', scale: 1.1, fontWeight: '700' });
                gsap.set(progressLine, { height: `${(1 / indicators.length) * 100}%` });

                // Pin the section with pinSpacing true
                ScrollTrigger.create({
                    trigger: pinSection,
                    name: "mobile-pin",
                    start: 'top top',
                    end: () => '+=' + totalScroll,
                    pin: true,
                    pinSpacing: true
                });

                // Move the track upward
                gsap.to(track, {
                    y: () => -(track.scrollHeight - window.innerHeight),
                    ease: 'none',
                    scrollTrigger: {
                        trigger: pinSection,
                        start: 'top top',
                        end: () => '+=' + totalScroll,
                        scrub: true,
                        onUpdate: (self) => {
                            const progress = self.progress;
                            // Map progress to card index more precisely
                            const idx = Math.min(Math.floor(progress * cards.length), cards.length - 1);

                            indicators.forEach((ind, i) => {
                                if (i === idx) {
                                    gsap.set(ind, { color: '#01859C', scale: 1.1, fontWeight: '700' });
                                } else {
                                    gsap.set(ind, { color: 'rgba(255,255,255,0.3)', scale: 1, fontWeight: '400' });
                                }
                            });
                            gsap.set(progressLine, { height: `${((idx + 1) / indicators.length) * 100}%` });
                        }
                    }
                });

                ScrollTrigger.refresh();
            };

            if (document.readyState === 'complete') {
                requestAnimationFrame(() => setTimeout(initVerticalPin, 100));
            } else {
                window.addEventListener('load', () => {
                    requestAnimationFrame(() => setTimeout(initVerticalPin, 100));
                });
            }
        });
    }

    // 11. Seção 8: Contato CTA Entry
    const ctaTl = gsap.timeline({ scrollTrigger: { trigger: '#contato', start: 'top 60%' } });
    ctaTl.from('.cta-heading-word', { y: 120, opacity: 0, stagger: 0.12, duration: 1.2, ease: 'power4.out' })
         .from('.cta-blob', { scale: 0, opacity: 0, duration: 2, ease: 'power2.out' }, '-=1')
         .from('.cta-subtext', { opacity: 0, y: 30, duration: 0.8 }, '-=0.6')
         .from('.cta-button', { opacity: 0, scale: 0.8, duration: 0.8, ease: 'back.out(2)' }, '-=0.4');

    // 12. Scroll-Triggered Word-Reveal Animations for H1/H2 headings
    document.querySelectorAll('.scroll-heading').forEach(heading => {
        // Split text into words
        const text = heading.textContent;
        const words = text.split(/\s+/).filter(w => w.length > 0);
        heading.innerHTML = '';
        words.forEach(word => {
            const wrapper = document.createElement('span');
            wrapper.style.display = 'inline-block';
            wrapper.style.overflow = 'hidden';
            wrapper.style.verticalAlign = 'top';
            wrapper.style.paddingBottom = '0.1em';
            const inner = document.createElement('span');
            inner.style.display = 'inline-block';
            inner.style.transform = 'translateY(110%)';
            inner.style.opacity = '0';
            inner.style.willChange = 'transform, opacity';
            inner.innerHTML = word + '&nbsp;';
            wrapper.appendChild(inner);
            heading.appendChild(wrapper);
        });

        // Animate with ScrollTrigger
        const innerSpans = heading.querySelectorAll('span > span');
        gsap.to(innerSpans, {
            y: '0%',
            opacity: 1,
            duration: 1.2,
            ease: 'power4.out',
            stagger: 0.08,
            scrollTrigger: {
                trigger: heading,
                start: 'top 80%',
                once: true
            }
        });
    });

/* Swiper.js Archetype Slider Init */
document.addEventListener('DOMContentLoaded', function() {
    const archetypeSwiper = new Swiper('.archetype-swiper', {
        slidesPerView: 1,
        spaceBetween: 20,
        centeredSlides: true,
        grabCursor: true,
        loop: true,
        speed: 500,
        navigation: {
            nextEl: '.archetype-swiper-next',
            prevEl: '.archetype-swiper-prev',
        },
        breakpoints: {
            768: {
                slidesPerView: 3,
                spaceBetween: 30,
            }
        }
    });
});
