
    window.addEventListener('DOMContentLoaded', () => {
      // Initialize Lucide Icons & Year
      
      document.getElementById('year').textContent = new Date().getFullYear();

      
      const copy = document.querySelector('#copy-email-btn');
      const toast = document.querySelector('#copy-toast');
      copy.addEventListener('click', async () => {
        const email = copy.textContent.trim();
        try {
          await navigator.clipboard.writeText(email);
          toast.classList.remove('opacity-0','translate-y-3');
          setTimeout(() => toast.classList.add('opacity-0','translate-y-3'), 2400);
        } catch {
          location.href = 'mailto:' + email;
        }
      });
      if (!window.gsap || !window.ScrollTrigger || !window.Lenis ||
          matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      document.documentElement.classList.add('motion');
      gsap.registerPlugin(ScrollTrigger);

      // 1. LENIS SMOOTH SCROLL SETUP (Synced with GSAP Ticker)
      const lenis = new Lenis({
        duration: 1.15,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
      });

      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add((time) => {
        lenis.raf(time * 1000);
      });
      gsap.ticker.lagSmoothing(0);

      // Smooth Anchor Links with Lenis
      document.querySelectorAll('.nav-link').forEach((anchor) => {
        anchor.addEventListener('click', (e) => {
          const targetId = anchor.getAttribute('href');
          if (targetId && targetId.startsWith('#')) {
            e.preventDefault();
            lenis.scrollTo(targetId, { offset: -76 });
          }
        });
      });

      // 2. CUSTOM CURSOR & MAGNETIC ELEMENTS
      const cursorDot = document.getElementById('cursor-dot');
      const cursorRing = document.getElementById('cursor-ring');

      const xDot = gsap.quickTo(cursorDot, "x", { duration: 0.08, ease: "power3" });
      const yDot = gsap.quickTo(cursorDot, "y", { duration: 0.08, ease: "power3" });
      const xRing = gsap.quickTo(cursorRing, "x", { duration: 0.3, ease: "power3" });
      const yRing = gsap.quickTo(cursorRing, "y", { duration: 0.3, ease: "power3" });

      window.addEventListener("mousemove", (e) => {
        xDot(e.clientX);
        yDot(e.clientY);
        xRing(e.clientX);
        yRing(e.clientY);
      });

      // Magnetic Button Pull Effect
      document.querySelectorAll('[data-magnetic]').forEach((el) => {
        el.addEventListener('mousemove', (e) => {
          const rect = el.getBoundingClientRect();
          const relX = e.clientX - rect.left - rect.width / 2;
          const relY = e.clientY - rect.top - rect.height / 2;
          gsap.to(el, {
            x: relX * 0.28,
            y: relY * 0.28,
            duration: 0.3,
            ease: "power2.out"
          });
          cursorRing.classList.add('w-14', 'h-14', 'border-sky-300/70');
        });

        el.addEventListener('mouseleave', () => {
          gsap.to(el, { x: 0, y: 0, duration: 0.6, ease: "elastic.out(1, 0.4)" });
          cursorRing.classList.remove('w-14', 'h-14', 'border-sky-300/70');
        });
      });

      // 3. HERO ENTRY ANIMATION
      const heroTl = gsap.timeline({ defaults: { ease: "power4.out" } });
      heroTl
        .to(".line-inner", {
          y: "0%",
          duration: 1.15,
          stagger: 0.12,
          delay: 0.1
        })
        .to(".hero-fade", {
          opacity: 1,
          y: 0,
          duration: 0.85,
          stagger: 0.1
        }, "-=0.7");

      // 4. SCROLL VELOCITY SKEW & MARQUEE ACCELERATION
      const skewCards = gsap.utils.toArray('.velocity-skew');
      const velReadout = document.getElementById('scroll-velocity-readout');
      let marqueePos = 0;
      let marqueeDir = -1;

      lenis.on('scroll', ({ velocity, progress }) => {
        // Top Scroll Progress Bar
        gsap.set("#scroll-progress", { scaleX: progress });

        // Live Telemetry Readout
        if (velReadout) {
          velReadout.textContent = `VEL: ${Math.abs(velocity).toFixed(2)} px/f`;
        }

        // Dynamic Skew on Project Cards based on scroll speed
        const clampedSkew = gsap.utils.clamp(-3.2, 3.2, velocity * 0.07);
        gsap.to(skewCards, {
          skewY: clampedSkew,
          duration: 0.4,
          ease: "power3.out",
          overwrite: "auto"
        });

        // Reverse marquee direction based on scroll direction
        if (velocity > 0.1) marqueeDir = -1;
        if (velocity < -0.1) marqueeDir = 1;
      });

      // Infinite Marquee Loop
      gsap.ticker.add(() => {
        const speed = 0.05 + Math.min(Math.abs(lenis.velocity || 0) * 0.008, 0.55);
        marqueePos += speed * marqueeDir;
        if (marqueePos <= -50) marqueePos = 0;
        if (marqueePos > 0) marqueePos = -50;
        gsap.set("#marquee-track", { xPercent: marqueePos });
      });

      // 5. SCROLL-SCRUBBED WORD REVEAL (PHILOSOPHY SECTION)
      const paragraph = document.getElementById('scrub-paragraph');
      if (paragraph) {
        const words = paragraph.textContent.trim().split(/\s+/);
        paragraph.innerHTML = words.map(w => `<span class="scrub-word">${w}</span>`).join(' ');

        gsap.to(".scrub-word", {
          opacity: 1,
          stagger: 0.05,
          ease: "none",
          scrollTrigger: {
            trigger: paragraph,
            start: "top 82%",
            end: "bottom 48%",
            scrub: true
          }
        });
      }

      // 6. BENTO CARDS: STAGGERED SCROLL REVEAL + 3D TILT + SPOTLIGHT
      gsap.from(".reveal-card", {
        y: 45,
        opacity: 0,
        duration: 0.85,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: "#architecture",
          start: "top 78%"
        }
      });

      document.querySelectorAll('.bento-card').forEach((card) => {
        card.addEventListener('mousemove', (e) => {
          const rect = card.getBoundingClientRect();
          const x = e.clientX - rect.left;
          const y = e.clientY - rect.top;

          // Update CSS variables for radial spotlight
          card.style.setProperty('--mouse-x', `${x}px`);
          card.style.setProperty('--mouse-y', `${y}px`);

          // Compute subtle 3D tilt
          const rotateY = ((x / rect.width) - 0.5) * 6;
          const rotateX = ((y / rect.height) - 0.5) * -6;

          gsap.to(card, {
            rotateX,
            rotateY,
            transformPerspective: 900,
            duration: 0.4,
            ease: "power2.out"
          });
        });

        card.addEventListener('mouseleave', () => {
          gsap.to(card, {
            rotateX: 0,
            rotateY: 0,
            duration: 0.7,
            ease: "elastic.out(1, 0.5)"
          });
        });
      });

      // 7. PROJECT INNER PARALLAX WINDOWS
      gsap.utils.toArray('.parallax-inner').forEach((layer) => {
        gsap.fromTo(layer, 
          { yPercent: -6 },
          {
            yPercent: 6,
            ease: "none",
            scrollTrigger: {
              trigger: layer.parentElement,
              start: "top bottom",
              end: "bottom top",
              scrub: true
            }
          }
        );
      });

      // 7B. SCROLL-DRIVEN 3D SCALING STACK (SELECTED ENGINEERING)
      const stackSlots = gsap.utils.toArray('.stack-card-slot');
      const totalCards = stackSlots.length;

      stackSlots.forEach((slot, index) => {
        const depthEl = slot.querySelector('.stack-card-depth');
        const arriveEl = slot.querySelector('.stack-card-arrive');
        const veilEl = slot.querySelector('.stack-card-veil');
        const rimEl = slot.querySelector('.stack-card-rim');

        // Subtle 3D arrival pitch & rim illumination as each card rises into focus
        if (index > 0 && arriveEl) {
          gsap.fromTo(arriveEl,
            { scale: 0.965, rotateX: 3.5 },
            {
              scale: 1,
              rotateX: 0,
              ease: "none",
              scrollTrigger: {
                trigger: slot,
                start: "top 95%",
                end: "top 24%",
                scrub: true
              }
            }
          );

          if (rimEl) {
            gsap.fromTo(rimEl,
              { opacity: 0.2 },
              {
                opacity: 1,
                ease: "none",
                scrollTrigger: {
                  trigger: slot,
                  start: "top 85%",
                  end: "top 22%",
                  scrub: true
                }
              }
            );
          }
        }

        // Receding 3D stack compression as subsequent cards glide over this card
        if (index < totalCards - 1 && depthEl && getComputedStyle(slot).position === 'sticky') {
          const cardsAbove = totalCards - 1 - index;
          const targetScale = 1 - cardsAbove * 0.048;   // e.g. 0.904 for card 0, 0.952 for card 1
          const targetRotateX = -cardsAbove * 2.1;      // gentle backward 3D tilt into the deck
          const targetY = -cardsAbove * 10;             // tightens the peeking deck lip
          const targetVeil = Math.min(cardsAbove * 0.24, 0.5);

          const stackTl = gsap.timeline({
            scrollTrigger: {
              trigger: stackSlots[index + 1],
              start: "top 92%",
              endTrigger: stackSlots[totalCards - 1],
              end: "top 20%",
              scrub: true
            }
          });

          stackTl.to(depthEl, {
            scale: targetScale,
            rotateX: targetRotateX,
            y: targetY,
            ease: "none"
          }, 0);

          if (veilEl) {
            stackTl.to(veilEl, {
              opacity: targetVeil,
              ease: "none"
            }, 0);
          }

          if (rimEl) {
            stackTl.to(rimEl, {
              opacity: 0.15,
              ease: "none"
            }, 0);
          }
        }
      });

      // 8. TIMELINE SPINE DRAW ON SCROLL
      gsap.to("#timeline-spine", {
        height: "100%",
        ease: "none",
        scrollTrigger: {
          trigger: "#timeline-container",
          start: "top 75%",
          end: "bottom 60%",
          scrub: true
        }
      });

      gsap.utils.toArray('.timeline-step').forEach((step) => {
        gsap.from(step, {
          opacity: 0.2,
          x: -16,
          duration: 0.6,
          scrollTrigger: {
            trigger: step,
            start: "top 80%",
            toggleActions: "play none none reverse"
          }
        });
      });
    });
  