"use client";
import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';

const MOTION_SELECTOR = [
  '.motion-reveal',
  '.heading-reveal',
  '.line-reveal',
  '.mobile-site .design-heading',
  '.mobile-site .hero-copy',
  '.mobile-site .poster',
  '.mobile-site .service',
  '.mobile-site .contact-links',
  '.eyes-wide-grid > button',
  '.gallery-grid > button',
].join(', ');

/**
 * Studio Motion & Interaction Engine:
 * - Choreographed clip-path & 3D perspective scroll entrances
 * - Scroll-triggered count-up metrics ([data-count-to])
 * - Continuous rAF-throttled scroll parallax & marquee velocity boost
 * - Interactive 3D poster tilt + specular glare tracking
 * - Magnetic CTA pull & hero cursor spotlight
 * - Full prefers-reduced-motion compliance
 */
export default function MotionEffects() {
  const pathname = usePathname();
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    const animations = new Set<Animation>();
    let observer: IntersectionObserver | undefined;
    let countObserver: IntersectionObserver | undefined;
    let scrollFrame = 0;

    const parallaxItems = Array.from(
      document.querySelectorAll<HTMLElement>('[data-parallax]')
    );
    const marquees = Array.from(
      document.querySelectorAll<HTMLElement>('.marquee-track')
    );

    let lastScrollY = window.scrollY;
    let velocitySkew = 0;

    const updateScrollEffects = () => {
      scrollFrame = 0;
      const scrollY = window.scrollY;
      const vh = window.innerHeight || 1;
      const distance = document.documentElement.scrollHeight - vh;
      const fraction = distance > 0 ? Math.min(1, Math.max(0, scrollY / distance)) : 0;

      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${fraction})`;
      }

      if (preference.matches) return;

      const delta = scrollY - lastScrollY;
      lastScrollY = scrollY;
      velocitySkew = Math.max(-6, Math.min(6, delta * 0.12));
      marquees.forEach((track) => {
        track.style.setProperty('--marquee-skew', `${velocitySkew.toFixed(2)}deg`);
      });

      parallaxItems.forEach((el) => {
        const speed = Number(el.dataset.parallax) || 0;
        if (!speed) return;
        const rect = el.getBoundingClientRect();
        if (rect.bottom < -200 || rect.top > vh + 200) return;
        const centerOffset = (rect.top + rect.height * 0.5 - vh * 0.5) / vh;
        const shift = -centerOffset * speed * 90;
        el.style.setProperty('--parallax-y', `${shift.toFixed(1)}px`);
      });
    };

    const scheduleScroll = () => {
      if (!scrollFrame) scrollFrame = requestAnimationFrame(updateScrollEffects);
    };

    const targets = Array.from(document.querySelectorAll<HTMLElement>(MOTION_SELECTOR));
    const countTargets = Array.from(document.querySelectorAll<HTMLElement>('[data-count-to]'));
    const seen = new WeakSet<HTMLElement>();
    const counted = new WeakSet<HTMLElement>();

    const animateCount = (el: HTMLElement) => {
      const target = Number(el.dataset.countTo) || 0;
      if (!target) return;
      const start = performance.now();
      const duration = 1200;
      const step = (now: number) => {
        const progress = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = String(Math.round(target * eased));
        if (progress < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };

    const animateEntrance = (element: HTMLElement) => {
      if (typeof element.animate !== 'function') return;

      const isLine = element.classList.contains('line-reveal');
      const isHeading =
        element.classList.contains('heading-reveal') ||
        element.matches('.mobile-site .design-heading');
      const isHero =
        element.dataset.motionGroup === 'hero' ||
        element.matches('.mobile-site .hero-copy');
      const isGridCard = element.matches(
        '.eyes-wide-grid > button, .gallery-grid > button, .poster, .poster-motion, .original-card'
      );

      const siblings = element.parentElement ? Array.from(element.parentElement.children) : [];
      let delay = 0;
      if (element.dataset.motionDelay !== undefined) {
        delay = Number(element.dataset.motionDelay) || 0;
      } else if (isGridCard) {
        delay = (siblings.indexOf(element) % 3) * 90;
      } else if (element.matches('.mobile-site .service')) {
        delay = siblings.indexOf(element) * 95;
      }

      const keyframes: Keyframe[] = isLine
        ? [
            { opacity: 0, transform: 'scaleX(0)', transformOrigin: 'left center' },
            { opacity: 1, transform: 'scaleX(1)', transformOrigin: 'left center' },
          ]
        : isHeading
          ? [
              {
                opacity: 0,
                clipPath: 'inset(0 0 100% 0)',
                transform: 'translate3d(0, 34px, 0) scale(0.985)',
              },
              {
                opacity: 1,
                clipPath: 'inset(0 0 0% 0)',
                transform: 'translate3d(0, 0, 0) scale(1)',
              },
            ]
          : isGridCard
            ? [
                {
                  opacity: 0,
                  transform:
                    'perspective(1100px) translate3d(0, 42px, 0) rotateX(7deg) scale(0.94)',
                },
                {
                  opacity: 1,
                  transform: 'perspective(1100px) translate3d(0, 0, 0) rotateX(0deg) scale(1)',
                },
              ]
            : isHero
              ? [
                  { opacity: 0.05, transform: 'translate3d(0, 22px, 0) scale(0.98)' },
                  { opacity: 1, transform: 'translate3d(0, 0, 0) scale(1)' },
                ]
              : [
                  { opacity: 0, transform: 'translate3d(0, 28px, 0)' },
                  { opacity: 1, transform: 'translate3d(0, 0, 0)' },
                ];

      const animation = element.animate(keyframes, {
        duration: isLine ? 900 : isHeading ? 860 : isGridCard ? 820 : isHero ? 700 : 760,
        delay,
        easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
        fill: 'backwards',
      });
      animations.add(animation);
      animation.onfinish = () => animations.delete(animation);
    };

    const configureMotion = () => {
      observer?.disconnect();
      countObserver?.disconnect();
      animations.forEach((animation) => animation.cancel());
      animations.clear();
      document.documentElement.classList.toggle('motion-enabled', !preference.matches);
      document.querySelectorAll<HTMLVideoElement>('.hero-cat-video').forEach((video) => {
        if (preference.matches) {
          video.pause();
        } else {
          video.play().catch(() => {});
        }
      });
      if (preference.matches || !('IntersectionObserver' in window)) return;

      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            const element = entry.target as HTMLElement;
            element.classList.toggle('in-view', entry.isIntersecting);
            if (!entry.isIntersecting || seen.has(element)) return;
            seen.add(element);
            animateEntrance(element);
          });
        },
        { threshold: 0.06, rootMargin: '0px 0px -4% 0px' }
      );

      targets.forEach((target) => observer?.observe(target));

      countObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            const el = entry.target as HTMLElement;
            if (!entry.isIntersecting || counted.has(el)) return;
            counted.add(el);
            animateCount(el);
          });
        },
        { threshold: 0.25 }
      );

      countTargets.forEach((el) => countObserver?.observe(el));
    };

    // Interactive 3D tilt, magnetic buttons & hero spotlight
    let activeTiltCard: HTMLElement | null = null;
    let activeMagnet: HTMLElement | null = null;

    const heroContainers = Array.from(
      document.querySelectorAll<HTMLElement>('.exact-desktop-band-hero, .mobile-site .hero')
    );

    const resetCardTilt = (card: HTMLElement | null) => {
      if (!card) return;
      card.style.setProperty('--tilt-rx', '0deg');
      card.style.setProperty('--tilt-ry', '0deg');
      card.style.setProperty('--glare-opacity', '0');
    };

    const resetMagnet = (btn: HTMLElement | null) => {
      if (!btn) return;
      btn.style.setProperty('--mag-x', '0px');
      btn.style.setProperty('--mag-y', '0px');
    };

    const onPointerMove = (e: PointerEvent) => {
      if (preference.matches || !finePointer.matches) return;
      const mouseX = e.clientX;
      const mouseY = e.clientY;

      const vw = window.innerWidth || 1;
      const vh = window.innerHeight || 1;
      if (window.scrollY < vh * 1.2) {
        const nx = (mouseX / vw - 0.5) * 2;
        const ny = (mouseY / vh - 0.5) * 2;
        heroContainers.forEach((c) => {
          c.style.setProperty('--hero-mx', `${(nx * 18).toFixed(1)}px`);
          c.style.setProperty('--hero-my', `${(ny * 12).toFixed(1)}px`);
          c.style.setProperty('--spot-x', `${((mouseX / vw) * 100).toFixed(1)}%`);
          c.style.setProperty('--spot-y', `${((mouseY / vh) * 100).toFixed(1)}%`);
        });
      }

      const target = e.target as HTMLElement | null;

      const tiltCard =
        target?.closest<HTMLElement>(
          '.poster-motion, .eyes-wide-grid > button, .gallery-grid > button, .mobile-site .poster, .original-card-media'
        ) ?? null;

      if (activeTiltCard && activeTiltCard !== tiltCard) {
        resetCardTilt(activeTiltCard);
      }
      activeTiltCard = tiltCard;

      if (tiltCard) {
        const rect = tiltCard.getBoundingClientRect();
        const px = (mouseX - rect.left) / Math.max(rect.width, 1);
        const py = (mouseY - rect.top) / Math.max(rect.height, 1);
        const rx = (0.5 - py) * 10;
        const ry = (px - 0.5) * 10;
        tiltCard.style.setProperty('--tilt-rx', `${rx.toFixed(2)}deg`);
        tiltCard.style.setProperty('--tilt-ry', `${ry.toFixed(2)}deg`);
        tiltCard.style.setProperty('--glare-x', `${(px * 100).toFixed(1)}%`);
        tiltCard.style.setProperty('--glare-y', `${(py * 100).toFixed(1)}%`);
        tiltCard.style.setProperty('--glare-opacity', '1');
      }

      const magnet =
        target?.closest<HTMLElement>(
          '.button-motion, .reel-button, .hero-contact, .contact-pill, .outline-button, .dock-cta, .agency-gold-cta, .floating-brief-fab'
        ) ?? null;

      if (activeMagnet && activeMagnet !== magnet) {
        resetMagnet(activeMagnet);
      }
      activeMagnet = magnet;

      if (magnet) {
        const rect = magnet.getBoundingClientRect();
        const dx = (mouseX - (rect.left + rect.width * 0.5)) * 0.2;
        const dy = (mouseY - (rect.top + rect.height * 0.5)) * 0.24;
        magnet.style.setProperty('--mag-x', `${dx.toFixed(1)}px`);
        magnet.style.setProperty('--mag-y', `${dy.toFixed(1)}px`);
      }
    };

    const onPointerLeaveWindow = () => {
      resetCardTilt(activeTiltCard);
      resetMagnet(activeMagnet);
      activeTiltCard = null;
      activeMagnet = null;
    };

    configureMotion();
    updateScrollEffects();

    window.addEventListener('scroll', scheduleScroll, { passive: true });
    window.addEventListener('resize', scheduleScroll, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('mouseleave', onPointerLeaveWindow);
    preference.addEventListener('change', configureMotion);

    const resize =
      typeof ResizeObserver !== 'undefined' ? new ResizeObserver(scheduleScroll) : undefined;
    resize?.observe(document.body);

    return () => {
      observer?.disconnect();
      countObserver?.disconnect();
      resize?.disconnect();
      animations.forEach((animation) => animation.cancel());
      cancelAnimationFrame(scrollFrame);
      resetCardTilt(activeTiltCard);
      resetMagnet(activeMagnet);
      window.removeEventListener('scroll', scheduleScroll);
      window.removeEventListener('resize', scheduleScroll);
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('mouseleave', onPointerLeaveWindow);
      preference.removeEventListener('change', configureMotion);
      targets.forEach((target) => target.classList.remove('in-view'));
      document.documentElement.classList.remove('motion-enabled');
    };
  }, [pathname]);

  return (
    <>
      <div className="reading-progress" ref={progressRef} aria-hidden="true" />
      <div className="film-grain" aria-hidden="true" />
    </>
  );
}
