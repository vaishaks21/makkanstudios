"use client";
import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';

/** Progressive enhancement: content stays visible when motion APIs are unavailable. */
export default function MotionEffects() {
  const pathname = usePathname();
  const progress = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const animations = new Set<Animation>();
    let observer: IntersectionObserver | undefined;
    let frame = 0;
    const updateProgress = () => {
      frame = 0;
      const distance = document.documentElement.scrollHeight - window.innerHeight;
      const fraction = distance > 0 ? Math.min(1, Math.max(0, window.scrollY / distance)) : 0;
      if (progress.current) progress.current.style.transform = `scaleX(${fraction})`;
    };
    const scheduleProgress = () => { if (!frame) frame = requestAnimationFrame(updateProgress); };
    const targets = Array.from(document.querySelectorAll<HTMLElement>(
      '.motion-reveal, .mobile-site .design-heading, .mobile-site .hero-copy, .mobile-site .poster, .mobile-site .service, .mobile-site .contact-links, .eyes-wide-grid > button, .gallery-grid > button'
    ));
    const seen = new WeakSet<HTMLElement>();
    const configureMotion = () => {
      observer?.disconnect();
      animations.forEach(animation => animation.cancel());
      animations.clear();
      document.documentElement.classList.toggle('motion-enabled', !preference.matches);
      if (preference.matches || !('IntersectionObserver' in window)) return;
      observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          const element = entry.target as HTMLElement;
          element.classList.toggle('in-view', entry.isIntersecting);
          if (!entry.isIntersecting || seen.has(element) || typeof element.animate !== 'function') return;
          seen.add(element);
          const siblings = element.parentElement ? Array.from(element.parentElement.children) : [];
          const stagger = element.matches('.eyes-wide-grid > button, .gallery-grid > button, .poster') ? siblings.indexOf(element) % 3 * 70 : 0;
          const animation = element.animate([
            { opacity: 0, transform: 'translate3d(0, 22px, 0)' },
            { opacity: 1, transform: 'translate3d(0, 0, 0)' }
          ], { duration: 700, delay: stagger, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'backwards' });
          animations.add(animation);
          animation.onfinish = () => animations.delete(animation);
        });
      }, { threshold: .08 });
      targets.forEach(target => observer?.observe(target));
    };
    configureMotion();
    updateProgress();
    window.addEventListener('scroll', scheduleProgress, { passive: true });
    window.addEventListener('resize', scheduleProgress, { passive: true });
    preference.addEventListener('change', configureMotion);
    const resize = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(scheduleProgress) : undefined;
    resize?.observe(document.body);
    return () => {
      observer?.disconnect(); resize?.disconnect();
      animations.forEach(animation => animation.cancel());
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', scheduleProgress);
      window.removeEventListener('resize', scheduleProgress);
      preference.removeEventListener('change', configureMotion);
      targets.forEach(target => target.classList.remove('in-view'));
      document.documentElement.classList.remove('motion-enabled');
    };
  }, [pathname]);
  return <div className="reading-progress" ref={progress} aria-hidden="true" />;
}
