"use client";
import { useEffect, useState, type CSSProperties } from 'react';
import Link from 'next/link';
import data from '@/app/design-data.json';
import { useStudio } from '@/components/providers/StudioProvider';
import {
  StudioFooter,
  StudioProcess,
  StudioProofAndFilms,
} from '@/components/sections/StudioShowcase';
import { MARQUEE_ITEMS, SERVICES } from '@/data/site-content';

const NAV_IDS = new Set([28, 38, 37, 39]);
const CONTACT_LINK_IDS = new Set([73, 74]);
const HERO_CAT_ID = 59;
const MASCOT_IDS = new Set([70, 71, 72]);
const FILM_POSTER_IDS = new Set([67, 68, 69]);
const WORK_POSTER_IDS = new Set([12, 13, 14]);
const BUTTON_IDS = new Set([15, 16, 17, 18]);
const LINE_IDS = new Set([61, 62]);
const HEADING_IDS = new Set([60, 19, 20, 21, 22, 126]);
const CHAPTER_IDS = new Set([32, 33, 34, 35]);
const SCROLL_CUE_IDS = new Set([31, 36, 165]);
const STATIC_LAYER_IDS = new Set([28, 37, 38, 39, 41, 61, 62, 31, 36, 48, 66]);

const HERO_DELAYS: Record<number, number> = {
  46: 0,
  45: 55,
  44: 110,
  60: 80,
  49: 160,
  18: 220,
  15: 270,
  59: 110,
};

const POSTER_DELAYS: Record<number, number> = {
  67: 0,
  68: 95,
  69: 190,
  12: 0,
  13: 95,
  14: 190,
};

const PARALLAX_SPEEDS: Record<number, number> = {
  71: 0.42,
  70: 0.38,
  72: 0.36,
  32: -0.15,
  33: -0.15,
  34: -0.15,
  35: -0.15,
};

const SERVICE_ROW_MAP: Record<number, number> = {
  24: 0, 51: 0, 52: 0,
  25: 1, 56: 1, 53: 1,
  26: 2, 57: 2, 54: 2,
  27: 3, 58: 3, 55: 3,
};

type RawLayer = (typeof data.layers)[number] & {
  src?: string;
  color?: string;
  href?: string;
  anchor?: string;
};

interface CanvasBand {
  id: string;
  yStart: number;
  yEnd: number;
  bg: string;
  className?: string;
}

const BAND_HERO_WORK: CanvasBand = {
  id: 'band-hero-work',
  yStart: 0,
  yEnd: 8275,
  bg: '#000',
  className: 'exact-desktop-band-hero',
};

const BAND_SERVICES: CanvasBand = {
  id: 'band-services',
  yStart: 8275,
  yEnd: 10514,
  bg: '#171815',
};

const BAND_CONTACT: CanvasBand = {
  id: 'band-contact',
  yStart: 10514,
  yEnd: 12720,
  bg: '#fbb604',
};

export default function ExactDesktop() {
  const { openShowreel, openBrief } = useStudio();
  const [hoveredServiceRow, setHoveredServiceRow] = useState<number | null>(null);
  const [showDock, setShowDock] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('top');

  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const y = window.scrollY;
        const vh = window.innerHeight || 800;
        setShowDock(y > vh * 0.55);

        const sections = ['desktop-contact', 'desktop-process', 'desktop-services', 'desktop-originals', 'desktop-work', 'desktop-films'];
        let current = 'top';
        for (const id of sections) {
          const el = document.getElementById(id);
          if (el && el.getBoundingClientRect().top <= vh * 0.42) {
            current = id;
            break;
          }
        }
        setActiveSection(current);
      });
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const renderBand = (band: CanvasBand) => {
    const bandHeight = band.yEnd - band.yStart;
    const layers = (data.layers as RawLayer[]).filter(
      (l) => l.id !== 48 && l.y >= band.yStart && l.y < band.yEnd
    );

    return (
      <div
        className={`exact-desktop-band ${band.className ?? ''}`}
        style={{
          aspectRatio: `${data.width}/${bandHeight}`,
          background: band.bg,
        }}
      >
        {band.id === 'band-hero-work' && (
          <div className="hero-ambient-spotlight" aria-hidden="true" />
        )}

        {layers.map((l) => {
          const isHeroCat = l.id === HERO_CAT_ID;

          const style: CSSProperties = isHeroCat
            ? {
                left: `${(1595 / data.width) * 100}%`,
                top: `${((186 - band.yStart) / bandHeight) * 100}%`,
                width: `${(2243 / data.width) * 100}%`,
                height: `${(1660 / bandHeight) * 100}%`,
              }
            : {
                left: `${(l.x / data.width) * 100}%`,
                top: `${((l.y - band.yStart) / bandHeight) * 100}%`,
                width: `${(l.w / data.width) * 100}%`,
                height: `${(Math.max(l.h, 1) / bandHeight) * 100}%`,
                background: l.color,
              };

          // Layer 47: kinetic marquee band
          if (l.id === 47) {
            return (
              <div
                key={l.id}
                className="exact-layer studio-marquee-band"
                style={style}
                aria-label="MORE MEOWS. LESS BLAH"
              >
                <div className="marquee-track">
                  {[0, 1].map((copy) => (
                    <div
                      className="marquee-group"
                      key={copy}
                      aria-hidden={copy === 1 ? true : undefined}
                    >
                      {MARQUEE_ITEMS.map((item) => (
                        <span className="marquee-item" key={`${copy}-${item}`}>
                          <span>{item}</span>
                          <span className="marquee-star" aria-hidden="true">
                            ✦
                          </span>
                        </span>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            );
          }

          const isFilmPoster = FILM_POSTER_IDS.has(l.id);
          const isWorkPoster = WORK_POSTER_IDS.has(l.id);
          const isPoster = isFilmPoster || isWorkPoster;
          const isMascot = MASCOT_IDS.has(l.id);
          const isHeading = HEADING_IDS.has(l.id);
          const isChapter = CHAPTER_IDS.has(l.id);
          const isButton = BUTTON_IDS.has(l.id);
          const serviceRow = SERVICE_ROW_MAP[l.id];
          const isHeroLayer = l.id in HERO_DELAYS;
          const parallaxSpeed = PARALLAX_SPEEDS[l.id];

          const classes = ['exact-layer'];
          if (l.src && !CHAPTER_IDS.has(l.id) && l.id !== 66 && !isHeroCat) {
            classes.push('exact-content-layer');
          }
          if (l.href) classes.push('exact-link');
          if (NAV_IDS.has(l.id)) classes.push('exact-nav-link');
          if (CONTACT_LINK_IDS.has(l.id)) classes.push('exact-contact-link');
          if (LINE_IDS.has(l.id)) classes.push('line-reveal');
          else if (isHeading) classes.push('heading-reveal');
          else if (l.src && !STATIC_LAYER_IDS.has(l.id)) classes.push('motion-reveal');
          if (isHeroCat) classes.push('hero-video-layer');
          if (isMascot) classes.push('mascot-motion');
          if (isChapter) classes.push('chapter-marker');
          if (isPoster) classes.push('poster-motion');
          if (isButton) classes.push('button-motion');
          if (l.id === 17) classes.push('button-pill');
          if (l.id === 66) classes.push('scroll-arrow-motion');
          if (SCROLL_CUE_IDS.has(l.id)) classes.push('scroll-cue-link');
          if ([46, 45, 44].includes(l.id)) classes.push('specialty-tag-layer');
          if (serviceRow !== undefined) {
            classes.push('service-layer');
            if ([24, 25, 26, 27].includes(l.id)) classes.push('service-number-layer');
            if ([51, 56, 57, 58].includes(l.id)) classes.push('service-heading-layer');
            if (hoveredServiceRow === serviceRow) classes.push('is-row-hovered');
          }

          const content = isHeroCat ? (
            <span className="layer-stage hero-video-stage">
              <video
                className="hero-cat-video"
                src="/assets/hero-cat.mp4"
                poster="/assets/hero-cat-poster.jpg"
                autoPlay
                loop
                muted
                playsInline
                preload="auto"
                disablePictureInPicture
                aria-label="Our curious black cat swinging on a rope"
              />
              <span className="hero-video-vignette" aria-hidden="true" />
              {l.src && (
                <img
                  className="hero-cat-fallback"
                  src={l.src}
                  alt={l.text}
                  draggable={false}
                />
              )}
            </span>
          ) : l.src ? (
            <span className="layer-stage">
              <img
                src={l.src}
                alt={l.text}
                draggable={false}
                loading={l.y > 2500 ? 'lazy' : 'eager'}
              />
              {isPoster && (
                <>
                  <span className="poster-glare" aria-hidden="true" />
                  <span className="poster-frame-border" aria-hidden="true" />
                  <span className="poster-hover-badge" aria-hidden="true">
                    {isFilmPoster ? 'View poster ↗' : 'Explore campaign ↗'}
                  </span>
                </>
              )}
              {isButton && <span className="button-shimmer" aria-hidden="true" />}
            </span>
          ) : null;

          const extraProps: Record<string, string | number | undefined> = {};
          if (isHeroLayer) {
            extraProps['data-motion-group'] = 'hero';
            extraProps['data-motion-delay'] = HERO_DELAYS[l.id];
          } else if (l.id in POSTER_DELAYS) {
            extraProps['data-motion-delay'] = POSTER_DELAYS[l.id];
          } else if (serviceRow !== undefined) {
            extraProps['data-motion-delay'] = serviceRow * 90;
          }

          if (parallaxSpeed !== undefined) {
            extraProps['data-parallax'] = parallaxSpeed;
          }

          if (l.href === 'showreel') {
            extraProps['data-cursor'] = 'PLAY REEL';
          } else if (isFilmPoster) {
            extraProps['data-cursor'] = 'POSTERS ↗';
          } else if (isWorkPoster) {
            extraProps['data-cursor'] = 'CAMPAIGN ↗';
          } else if (l.id === 16) {
            extraProps['data-cursor'] = 'EYES WIDE';
          } else if (l.id === 17) {
            extraProps['data-cursor'] = 'SEND BRIEF';
          } else if (serviceRow !== undefined) {
            extraProps['data-cursor'] = 'INQUIRE ↗';
          }

          const serviceProps =
            serviceRow !== undefined
              ? {
                  onMouseEnter: () => setHoveredServiceRow(serviceRow),
                  onMouseLeave: () =>
                    setHoveredServiceRow((curr) => (curr === serviceRow ? null : curr)),
                  onClick: () => openBrief(SERVICES[serviceRow]?.shortLabel),
                }
              : {};

          const common = {
            className: classes.join(' '),
            style,
            id: l.anchor ? `desktop-${l.anchor}` : undefined,
            ...extraProps,
            ...serviceProps,
          };

          if (l.href === 'showreel') {
            return (
              <button
                key={l.id}
                {...common}
                onClick={openShowreel}
                aria-label="Scratch Marks — watch showreel"
              >
                {content}
              </button>
            );
          }

          // Layer 17 ("Tell us what you're plotting"): open interactive Project Brief Modal
          if (l.id === 17) {
            return (
              <button
                key={l.id}
                {...common}
                type="button"
                onClick={() => openBrief('Full Campaign')}
                aria-label="Tell us what you're plotting — open project brief"
              >
                {content}
              </button>
            );
          }

          if (l.href) {
            const href = l.href.startsWith('#') ? `#desktop-${l.href.slice(1)}` : l.href;
            return (
              <Link key={l.id} {...common} href={href}>
                {content}
              </Link>
            );
          }

          if (l.id === 60) {
            return (
              <h1 key={l.id} {...common}>
                {content}
              </h1>
            );
          }

          if ([19, 20, 21, 22, 126].includes(l.id)) {
            return (
              <h2 key={l.id} {...common}>
                {content}
              </h2>
            );
          }

          return (
            <div key={l.id} {...common} aria-hidden={l.color ? true : undefined}>
              {content}
            </div>
          );
        })}
      </div>
    );
  };

  return (
    <div className="exact-desktop" id="desktop-top">
      {/* Floating Studio Glass Nav Dock on scroll */}
      <nav
        className={`studio-floating-dock ${showDock ? 'is-visible' : ''}`}
        aria-label="Quick section navigation"
      >
        <a href="#desktop-top" className="dock-brand" aria-label="Back to top">
          <img src="/assets/Logo Yellow.webp" alt="" />
        </a>
        <div className="dock-links">
          <Link href="/posters" className="dock-link">
            POSTERS
          </Link>
          <a
            href="#desktop-work"
            className={`dock-link ${activeSection === 'desktop-work' ? 'is-active' : ''}`}
          >
            STUFFS
          </a>
          <a
            href="#desktop-originals"
            className={`dock-link ${activeSection === 'desktop-originals' ? 'is-active' : ''}`}
          >
            FILMS
          </a>
          <a
            href="#desktop-services"
            className={`dock-link ${activeSection === 'desktop-services' ? 'is-active' : ''}`}
          >
            CLAWS
          </a>
          <a
            href="#desktop-contact"
            className={`dock-link ${activeSection === 'desktop-contact' ? 'is-active' : ''}`}
          >
            SAY MEOW
          </a>
        </div>
        <button
          type="button"
          className="dock-cta"
          onClick={openShowreel}
          data-cursor="PLAY REEL"
        >
          <span className="dock-cta-dot" aria-hidden="true" />
          SHOWREEL
        </button>
      </nav>

      <main aria-label="Makkan Studios">
        {renderBand(BAND_HERO_WORK)}
        <StudioProofAndFilms sectionId="desktop-originals" />
        {renderBand(BAND_SERVICES)}
        <StudioProcess sectionId="desktop-process" />
        {renderBand(BAND_CONTACT)}
        <StudioFooter topHref="#desktop-top" filmsHref="#desktop-originals" />
      </main>
    </div>
  );
}
