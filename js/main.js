/* The GSAP & Lenis Engine Sync */

document.addEventListener("DOMContentLoaded", () => {

    // 1. Initialize Lenis (Physics-based momentum scrolling)
    const lenis = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
    });

    // 2. Sync Lenis Request Animation Frame with GSAP
    lenis.on('scroll', ScrollTrigger.update);

    gsap.ticker.add((time) => {
        lenis.raf(time * 1000);
    });

    gsap.ticker.lagSmoothing(0);

    // 3. Subtle High-Performance Micro-interactions (Preserving visual integrity)

    // Animate Data Cards on Scroll
    gsap.utils.toArray('.data-card').forEach((card, i) => {
        gsap.from(card, {
            scrollTrigger: {
                trigger: card,
                start: "top 90%",
                toggleActions: "play none none reverse"
            },
            y: 30,
            opacity: 0,
            duration: 0.8,
            ease: "power3.out",
            delay: i * 0.05
        });
    });

    // Animate TOC Items sequentially
    gsap.utils.toArray('.toc-item').forEach((item, i) => {
        gsap.from(item, {
            scrollTrigger: {
                trigger: '.toc-grid',
                start: "top 80%"
            },
            x: -20,
            opacity: 0,
            duration: 0.6,
            ease: "power2.out",
            delay: i * 0.1
        });
    });

    // Parallax effect on the large background cover letter
    gsap.to('.cover-bg-text', {
        yPercent: 30,
        ease: "none",
        scrollTrigger: {
            trigger: ".cover",
            start: "top top",
            end: "bottom top",
            scrub: true
        }
    });
});