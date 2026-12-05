"use client";
import { useState } from 'react';
import Link from 'next/link';
import LightboxViewer from '@/components/gallery/LightboxViewer';
import { FloatingWhatsAppButton, StudioFooter } from '@/components/sections/StudioShowcase';
import { CAMPAIGN_CREATIVES, WORK_FILMS, type PosterItem } from '@/data/site-content';

type FilterTab = 'all' | 'films' | 'campaigns';

export default function Work() {
  const [viewer, setViewer] = useState<{ list: PosterItem[]; index: number } | null>(null);
  const [filter, setFilter] = useState<FilterTab>('all');

  return (
    <>
      <main className="gallery-page">
        <header className="gallery-header">
          <Link href="/" aria-label="Makkan Studios home">
            <img className="logo" src="/assets/Logo Yellow.webp" alt="Makkan Studios" />
          </Link>
          <div className="gallery-filter-tabs" role="tablist" aria-label="Filter portfolio work">
            <button
              type="button"
              role="tab"
              aria-selected={filter === 'all'}
              className={`filter-tab ${filter === 'all' ? 'is-active' : ''}`}
              onClick={() => setFilter('all')}
            >
              ALL ({WORK_FILMS.length + CAMPAIGN_CREATIVES.length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={filter === 'films'}
              className={`filter-tab ${filter === 'films' ? 'is-active' : ''}`}
              onClick={() => setFilter('films')}
            >
              MOVIE POSTERS ({WORK_FILMS.length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={filter === 'campaigns'}
              className={`filter-tab ${filter === 'campaigns' ? 'is-active' : ''}`}
              onClick={() => setFilter('campaigns')}
            >
              CAMPAIGNS ({CAMPAIGN_CREATIVES.length})
            </button>
          </div>
          <div className="gallery-header-actions">
            <Link className="gallery-nav-link" href="/posters">
              EYES WIDE
            </Link>
            <Link className="gallery-nav-link" href="/">
              BACK TO HOME
            </Link>
          </div>
        </header>

        <h1 className="sr-only">Our movie posters and campaigns</h1>

        {filter !== 'campaigns' && (
          <div className="gallery-grid">
            {WORK_FILMS.map((item, index) => (
              <button
                key={item.file}
                onClick={() => setViewer({ list: WORK_FILMS, index })}
                aria-label={'View ' + item.title}
                data-cursor="VIEW ↗"
              >
                <img
                  src={'/assets/' + item.file}
                  alt={item.title}
                  loading={index < 3 ? 'eager' : 'lazy'}
                />
                <span className="poster-glare" aria-hidden="true" />
                <span className="gallery-card-caption" aria-hidden="true">
                  <span>{item.title}</span>
                  <span>↗</span>
                </span>
              </button>
            ))}
          </div>
        )}

        {filter !== 'films' && (
          <section id="campaigns">
            <h2 className={filter === 'campaigns' ? 'mt-0!' : undefined}>
              LOOK WHAT WE DRAGGED IN
            </h2>
            <div className="gallery-grid">
              {CAMPAIGN_CREATIVES.map((item, index) => (
                <button
                  key={item.file}
                  onClick={() => setViewer({ list: CAMPAIGN_CREATIVES, index })}
                  aria-label={'View ' + item.title}
                  data-cursor="CAMPAIGN ↗"
                >
                  <img src={'/assets/' + item.file} alt={item.title} loading="lazy" />
                  <span className="poster-glare" aria-hidden="true" />
                  <span className="gallery-card-caption" aria-hidden="true">
                    <span>{item.title}</span>
                    <span>↗</span>
                  </span>
                </button>
              ))}
            </div>
          </section>
        )}

        <div className="gallery-footer-nav">
          <Link className="gallery-back" href="/">
            BACK TO HOME
          </Link>
        </div>

        <LightboxViewer
          items={viewer?.list ?? []}
          index={viewer?.index ?? null}
          onIndexChange={(next) =>
            setViewer((curr) => (curr ? { ...curr, index: next } : null))
          }
          onClose={() => setViewer(null)}
        />
      </main>
      <StudioFooter topHref="#top" filmsHref="/#desktop-originals" />
      <FloatingWhatsAppButton />
    </>
  );
}
