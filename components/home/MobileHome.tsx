"use client";
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import { useStudio } from '@/components/providers/StudioProvider';
import {
  StudioFooter,
  StudioProcess,
  StudioProofAndFilms,
} from '@/components/sections/StudioShowcase';
import { MARQUEE_ITEMS, SERVICES, SITE_CONFIG } from '@/data/site-content';

const A = '/assets/';

function Heading({ name, text }: { name: string; text: string }) {
  return (
    <h2 className={'design-heading ' + name}>
      <span className="sr-only">{text}</span>
      <img src={A + name + '.svg'} alt="" />
    </h2>
  );
}

export default function MobileHome() {
  const [menu, setMenu] = useState(false);
  const { openShowreel, openBrief } = useStudio();

  useEffect(() => {
    if (!menu) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenu(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menu]);

  return (
    <main id="top" className="mobile-site">
      <header className="site-header">
        <a href="#top" aria-label="Makkan Studios home">
          <img className="logo" src={A + 'Logo Yellow.webp'} alt="Makkan Studios" />
        </a>
        <button
          className="menu-toggle"
          aria-label={menu ? 'Close menu' : 'Open menu'}
          aria-expanded={menu}
          aria-controls="navigation"
          onClick={() => setMenu((open) => !open)}
        >
          {menu ? <X /> : <Menu />}
        </button>
        <nav id="navigation" className={menu ? 'open' : ''} onClick={() => setMenu(false)}>
          <Link href="/posters">MOVIE POSTERS</Link>
          <a href="#work">OUR STUFFS</a>
          <a href="#mobile-originals">WATCH FILMS</a>
          <a href="#services">BEHIND THE CLAWS</a>
          <a href="#contact">SAY MEOW</a>
        </nav>
        <span className="location">THIRUVANANTHAPURAM, KERALA</span>
      </header>

      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-ambient-spotlight" aria-hidden="true" />
        <div className="hero-copy">
          <div className="specialties">
            <span>AD FILMS</span>
            <span>DESIGN</span>
            <span>MARKETING</span>
          </div>
          <h1 id="hero-title">
            <span className="sr-only">Stories with claws</span>
            <img src={A + 'hero-title.svg'} alt="" />
          </h1>
          <p>
            We turn a little curiosity into a big impression.
            <br />
            Welcome to <strong>Makkan Studios</strong>
          </p>
          <div className="hero-actions">
            <button className="reel-button" onClick={openShowreel}>
              SCRATCH MARKS
            </button>
            <button
              type="button"
              className="hero-contact"
              onClick={() => openBrief('Full Campaign')}
            >
              SAY MEOW
            </button>
          </div>
        </div>
        <div
          className="hero-cat hero-video-mobile motion-reveal"
          data-motion-group="hero"
          data-motion-delay="120"
        >
          <video
            className="hero-cat-video"
            src={A + 'hero-cat.mp4'}
            poster={A + 'hero-cat-poster.jpg'}
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            disablePictureInPicture
            aria-label="Our curious black cat swinging from a rope"
          />
          <span className="hero-video-vignette" aria-hidden="true" />
          <img
            className="hero-cat-fallback"
            src={A + 'cat.webp'}
            alt="Our curious black cat swinging from a rope"
          />
        </div>
        <a className="purr-link" href="#films">
          MY PURR-FOLIO <span>↓</span>
        </a>
        <a className="scroll-label" href="#films">
          SCROLL. I’VE GOT A STORY FOR YOU
        </a>
      </section>

      <div className="ticker ticker-marquee" aria-label="MORE MEOWS. LESS BLAH">
        <div className="marquee-track">
          {[0, 1].map((copy) => (
            <div className="marquee-group" key={copy} aria-hidden={copy === 1 ? true : undefined}>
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

      <section className="films section" id="films">
        <Heading name="film-title" text="Before film, the first feelings" />
        <div className="poster-row">
          {[
            ['F1.webp', 'How to Kill a Mosquito'],
            ['RP main.webp', 'Repleh Snatas'],
            ['8.webp', 'Oorvi'],
          ].map(([src, title]) => (
            <Link className="poster" href="/posters" key={src}>
              <img src={A + src} alt={title + ' movie poster'} loading="lazy" />
              <span className="poster-glare" aria-hidden="true" />
              <span className="sr-only">{title}</span>
            </Link>
          ))}
        </div>
        <Link className="outline-button" href="/posters">
          EYES WIDE
        </Link>
      </section>

      <section className="work section" id="work">
        <div className="work-top">
          <Heading name="work-title" text="Look what we dragged in" />
          <img
            className="work-cat motion-reveal mascot-mobile"
            data-parallax="0.25"
            src={A + 'upscale_into_4K_2K_20260929093008.webp'}
            alt="Our cat caught with a tuna tin"
            loading="lazy"
          />
        </div>
        <div className="poster-row">
          {[
            ['p3.webp', 'Ruchi campaign'],
            ['P1.webp', 'Ruchi product creative'],
            ['p1_1.webp', '3D custom printing campaign'],
          ].map(([src, title]) => (
            <Link className="poster" href="/work#campaigns" key={src}>
              <img src={A + src} alt={title} loading="lazy" />
              <span className="poster-glare" aria-hidden="true" />
              <span className="sr-only">{title}</span>
            </Link>
          ))}
        </div>
      </section>

      <StudioProofAndFilms sectionId="mobile-originals" />

      <section className="services section" id="services">
        <div className="services-copy">
          <Heading name="services-title" text="How an idea gets its claws." />
          <div className="service-list">
            {SERVICES.map((service) => (
              <article
                className="service"
                key={service.id}
                onClick={() => openBrief(service.shortLabel)}
              >
                <span className="service-number">{service.number}</span>
                <div>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
        <img
          className="services-cat motion-reveal mascot-mobile"
          data-parallax="0.24"
          src={A + 'upscale_into_4K_2K_20260929092943.webp'}
          alt="Our black cat creative director wearing sunglasses"
          loading="lazy"
        />
      </section>

      <StudioProcess sectionId="mobile-process" />

      <section className="contact section" id="contact">
        <div className="contact-copy">
          <Heading name="contact-title" text="Your idea. Our hoomans. My approval." />
          <p>
            Got a launch, a film, or a beautifully weird brief?
            <br />
            Come on. Let’s make a good story.
          </p>
          <button
            type="button"
            className="contact-pill"
            onClick={() => openBrief('Full Campaign')}
          >
            Tell us what you’re plotting
          </button>
          <div className="contact-links">
            <a href={`mailto:${SITE_CONFIG.email}`}>{SITE_CONFIG.email}</a>
            <a href={`tel:${SITE_CONFIG.phoneHref}`}>{SITE_CONFIG.phoneHref}</a>
          </div>
        </div>
        <img
          className="contact-cat motion-reveal mascot-mobile"
          data-parallax="0.22"
          src={A + 'Close_eyes_change_pomgrante_coconut_202607182116.webp'}
          alt="Our approving cat in a red traditional outfit"
          loading="lazy"
        />
      </section>

      <StudioFooter topHref="#top" filmsHref="#mobile-originals" />
    </main>
  );
}
