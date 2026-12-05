"use client";
import Link from 'next/link';
import { ArrowUp, ArrowUpRight, Award, Film, Mail, MessageCircle, Play, Sparkles } from 'lucide-react';
import { useStudio } from '@/components/providers/StudioProvider';
import {
  COLLABORATORS,
  PROCESS_STEPS,
  SHORT_FILMS,
  SITE_CONFIG,
  STUDIO_METRICS,
} from '@/data/site-content';

function InstagramIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function YouTubeIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
      <path d="m10 15 5-3-5-3z" />
    </svg>
  );
}

export function StudioProofAndFilms({ sectionId = 'originals' }: { sectionId?: string }) {
  const { openYouTube, openBrief } = useStudio();

  return (
    <section className="agency-showcase" id={sectionId} aria-labelledby={`${sectionId}-heading`}>
      {/* Animated Impact & Credibility Bar */}
      <div className="agency-container">
        <div className="metrics-strip">
          {STUDIO_METRICS.map((metric, idx) => (
            <div
              key={metric.label}
              className="metric-card motion-reveal"
              data-motion-delay={idx * 80}
            >
              <div className="metric-value">
                {'prefix' in metric && metric.prefix ? <span>{metric.prefix}</span> : null}
                <span data-count-to={metric.value}>{metric.value}</span>
                <span className="metric-suffix">{metric.suffix}</span>
              </div>
              <p className="metric-label">{metric.label}</p>
            </div>
          ))}
        </div>

        {/* Collaborators / Proof Pills */}
        <div className="proof-bar motion-reveal">
          <span className="proof-eyebrow">SEEN WITH &amp; CRAFTED FOR</span>
          <div className="proof-pills">
            {COLLABORATORS.map((name) => (
              <span className="proof-pill" key={name}>
                {name}
              </span>
            ))}
          </div>
        </div>

        {/* Watch Our Short Films — Friday Sweep Originals */}
        <div className="films-reel-section">
          <div className="agency-section-head">
            <div>
              <span className="agency-eyebrow">
                <Film size={14} aria-hidden="true" />
                ORIGINALS ON YOUTUBE · FRIDAY SWEEP
              </span>
              <h2 id={`${sectionId}-heading`} className="agency-heading heading-reveal">
                STORIES YOU CAN <span>WATCH RIGHT NOW.</span>
              </h2>
              <p className="agency-lead">
                Our films live on our creative partner channel{' '}
                <strong>{SITE_CONFIG.socials.youtubeName}</strong>. Hit play to see the pacing,
                visual atmosphere, and craft we bring to every brand film and campaign.
              </p>
            </div>
            <a
              href={SITE_CONFIG.socials.youtube}
              target="_blank"
              rel="noopener noreferrer"
              className="agency-outline-cta"
              data-cursor="YOUTUBE ↗"
            >
              <YouTubeIcon size={16} />
              Friday Sweep Channel
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>

          <div className="originals-grid">
            {SHORT_FILMS.map((film, idx) => (
              <article
                key={film.id}
                className="original-card motion-reveal"
                data-motion-delay={idx * 95}
              >
                <button
                  type="button"
                  className="original-card-media"
                  onClick={() =>
                    openYouTube(
                      film.youtubeId,
                      `${film.title} (${film.year})`,
                      `${film.director} · ${SITE_CONFIG.socials.youtubeName}`
                    )
                  }
                  aria-label={`Play ${film.title} short film`}
                  data-cursor="PLAY FILM ▶"
                >
                  <img src={film.poster} alt={`${film.title} film poster`} loading="lazy" />
                  <span className="poster-glare" aria-hidden="true" />
                  <span className="original-play-overlay" aria-hidden="true">
                    <span className="original-play-btn">
                      <Play size={22} fill="currentColor" />
                    </span>
                  </span>
                  {film.badge && (
                    <span className="original-badge">
                      <Award size={12} aria-hidden="true" />
                      {film.badge}
                    </span>
                  )}
                  <span className="original-views">{film.viewsLabel}</span>
                </button>

                <div className="original-card-body">
                  <div className="original-meta">
                    <span>{film.year}</span>
                    <span>·</span>
                    <span>{film.director}</span>
                  </div>
                  <h3>{film.title}</h3>
                  <p>{film.logline}</p>
                  <div className="original-card-actions">
                    <button
                      type="button"
                      className="original-watch-btn"
                      onClick={() =>
                        openYouTube(
                          film.youtubeId,
                          `${film.title} (${film.year})`,
                          `${film.director} · ${SITE_CONFIG.socials.youtubeName}`
                        )
                      }
                    >
                      <Play size={13} fill="currentColor" aria-hidden="true" />
                      Watch Film
                    </button>
                    <button
                      type="button"
                      className="original-brief-btn"
                      onClick={() => openBrief('Ad Films')}
                    >
                      Make one for your brand →
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function StudioProcess({ sectionId = 'process' }: { sectionId?: string }) {
  const { openBrief } = useStudio();

  return (
    <section className="agency-process" id={sectionId} aria-labelledby={`${sectionId}-heading`}>
      <div className="agency-container">
        <div className="agency-section-head">
          <div>
            <span className="agency-eyebrow">
              <Sparkles size={14} aria-hidden="true" />
              FROM SPARK TO LAUNCH
            </span>
            <h2 id={`${sectionId}-heading`} className="agency-heading heading-reveal">
              HOW WE <span>HUNT</span> AN IDEA.
            </h2>
            <p className="agency-lead">
              No bloated decks or endless rounds of safe mediocrity. Four razor-sharp stages built
              for brands and filmmakers who want work people actually remember.
            </p>
          </div>
          <button
            type="button"
            className="agency-gold-cta"
            onClick={() => openBrief('Full Campaign')}
            data-cursor="LET’S PLOT"
          >
            Start a Project Brief
            <ArrowUpRight size={16} aria-hidden="true" />
          </button>
        </div>

        <div className="process-grid">
          {PROCESS_STEPS.map((item, idx) => (
            <article
              key={item.step}
              className="process-card motion-reveal"
              data-motion-delay={idx * 90}
            >
              <div className="process-card-top">
                <span className="process-step-num">{item.step}</span>
                <span className="process-claw-line" aria-hidden="true" />
              </div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function StudioFooter({
  topHref = '#top',
  filmsHref = '/#originals',
}: {
  topHref?: string;
  filmsHref?: string;
}) {
  const { openBrief } = useStudio();

  return (
    <footer className="studio-footer" aria-label="Makkan Studios footer">
      <div className="agency-container">
        <h2 className="studio-footer-headline heading-reveal">FOLLOW MY WHISKERS.</h2>

        <div className="studio-footer-divider" aria-hidden="true" />

        <div className="studio-footer-grid">
          {/* Left Column: Brand & Copyright */}
          <div className="studio-footer-brand">
            <a href={topHref} className="studio-footer-logo" aria-label="Makkan Studios back to top">
              <img src="/assets/Logo white.webp" alt="Makkan Studios" />
            </a>
            <p className="studio-footer-tagline">MADE OF STORIES. AND A LITTLE CAT HAIR.</p>
            <span className="studio-footer-copy">© 2026 MAKKAN STUDIOS</span>
          </div>

          {/* Middle Column: Navigation */}
          <nav className="studio-footer-nav" aria-label="Footer navigation">
            <Link href="/posters">MOVIE POSTERS</Link>
            <Link href="/work">OUR STUFFS</Link>
            {filmsHref.startsWith('#') ? (
              <a href={filmsHref}>WATCH FILMS</a>
            ) : (
              <Link href={filmsHref}>WATCH FILMS</Link>
            )}
            <a href={topHref} className="studio-footer-top-link">
              BACK TO TOP
              <ArrowUp size={13} aria-hidden="true" />
            </a>
          </nav>

          {/* Right Column: Connect With The Pack Card */}
          <div className="studio-footer-pack-card">
            <span className="social-whiskers-eyebrow">CONNECT WITH THE PACK</span>
            <p className="social-whiskers-copy">
              Follow our latest posters, campaign drops &amp; original short films — or jump
              straight into a chat.
            </p>

            <div className="pack-pill-row">
              <a
                href={SITE_CONFIG.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="social-pill"
              >
                <InstagramIcon size={15} />
                <span>{SITE_CONFIG.socials.instagramHandle}</span>
                <ArrowUpRight size={13} aria-hidden="true" />
              </a>

              <a
                href={SITE_CONFIG.socials.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="social-pill"
              >
                <YouTubeIcon size={15} />
                <span>{SITE_CONFIG.socials.youtubeName}</span>
                <ArrowUpRight size={13} aria-hidden="true" />
              </a>
            </div>

            <div className="pack-pill-row">
              <a
                href={SITE_CONFIG.socials.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="social-pill social-pill-whatsapp"
              >
                <MessageCircle size={15} aria-hidden="true" />
                <span>WhatsApp Us</span>
              </a>

              <button
                type="button"
                className="social-pill social-pill-gold"
                onClick={() => openBrief('Full Campaign')}
              >
                <Mail size={15} aria-hidden="true" />
                <span>Send a Brief</span>
              </button>

              <button
                type="button"
                className="social-pill social-pill-plot"
                onClick={() => openBrief('Ad Films')}
              >
                <MessageCircle size={15} aria-hidden="true" />
                <span>PLOT WITH US</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export function FloatingWhatsAppButton() {
  const { openBrief } = useStudio();

  return (
    <button
      type="button"
      className="floating-brief-fab"
      onClick={() => openBrief()}
      aria-label="Start a project brief or chat on WhatsApp"
      data-cursor="SAY MEOW"
    >
      <MessageCircle size={18} aria-hidden="true" />
      <span>Plot With Us</span>
    </button>
  );
}
