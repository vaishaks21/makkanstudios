"use client";
import { useState } from 'react';
import Link from 'next/link';
import LightboxViewer from '@/components/gallery/LightboxViewer';
import { FloatingWhatsAppButton, StudioFooter } from '@/components/sections/StudioShowcase';
import { EYES_WIDE_POSTERS } from '@/data/site-content';

export default function Posters() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  return (
    <>
      <main className="eyes-wide-page">
        <header className="gallery-header eyes-wide-topbar">
          <Link href="/" aria-label="Makkan Studios home">
            <img className="logo" src="/assets/Logo Yellow.webp" alt="Makkan Studios" />
          </Link>
          <span className="gallery-pill-tag">EYES WIDE · {EYES_WIDE_POSTERS.length} POSTERS</span>
          <div className="gallery-header-actions">
            <Link className="gallery-nav-link" href="/work">
              OUR STUFFS
            </Link>
            <Link className="gallery-nav-link" href="/">
              BACK TO HOME
            </Link>
          </div>
        </header>

        <h1 className="sr-only">Eyes Wide — Makkan Studios movie posters</h1>

        <div className="eyes-wide-grid">
          {EYES_WIDE_POSTERS.map((poster, i) => (
            <button
              key={poster.file}
              onClick={() => setSelectedIndex(i)}
              aria-label={`Enlarge ${poster.title}`}
              data-cursor="ENLARGE ↗"
            >
              <img
                src={'/assets/' + poster.file}
                alt={poster.title + ' movie poster'}
                loading={i < 3 ? 'eager' : 'lazy'}
              />
              <span className="poster-glare" aria-hidden="true" />
              <span className="gallery-card-caption" aria-hidden="true">
                <span>{poster.title}</span>
                <span>↗</span>
              </span>
            </button>
          ))}
        </div>

        <Link className="eyes-wide-back" href="/">
          BACK TO HOME
        </Link>

        <LightboxViewer
          items={EYES_WIDE_POSTERS}
          index={selectedIndex}
          onIndexChange={setSelectedIndex}
          onClose={() => setSelectedIndex(null)}
        />
      </main>
      <StudioFooter topHref="#top" filmsHref="/#desktop-originals" />
      <FloatingWhatsAppButton />
    </>
  );
}
