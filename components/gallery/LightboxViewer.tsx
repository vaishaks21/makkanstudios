"use client";
import { useRef } from 'react';
import { Award, ChevronLeft, ChevronRight, MessageCircle, Play } from 'lucide-react';
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog';
import { useStudio } from '@/components/providers/StudioProvider';
import type { PosterItem } from '@/data/site-content';

export default function LightboxViewer({
  items,
  index,
  onIndexChange,
  onClose,
}: {
  items: PosterItem[];
  index: number | null;
  onIndexChange: (next: number) => void;
  onClose: () => void;
}) {
  const touchStartX = useRef<number | null>(null);
  const { openYouTube, openBrief } = useStudio();

  const selected = index !== null ? items[index] : null;
  const step = (direction: number) => {
    if (index === null || items.length === 0) return;
    onIndexChange((index + direction + items.length) % items.length);
  };

  return (
    <Dialog
      open={selected !== null}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <DialogContent
        aria-describedby={undefined}
        className="poster-dialog poster-viewer"
        onKeyDown={(event) => {
          if (event.key === 'ArrowRight') {
            event.preventDefault();
            step(1);
          } else if (event.key === 'ArrowLeft') {
            event.preventDefault();
            step(-1);
          }
        }}
        onTouchStart={(event) => {
          touchStartX.current = event.changedTouches[0]?.clientX ?? null;
        }}
        onTouchEnd={(event) => {
          if (touchStartX.current === null) return;
          const deltaX =
            (event.changedTouches[0]?.clientX ?? touchStartX.current) - touchStartX.current;
          touchStartX.current = null;
          if (Math.abs(deltaX) > 45) step(deltaX < 0 ? 1 : -1);
        }}
      >
        <div className="viewer-head">
          <div>
            <DialogTitle>{selected?.title}</DialogTitle>
            {selected && (
              <p className="viewer-meta">
                <span>{selected.role}</span>
                {selected.director && <span> · Dir. {selected.director}</span>}
                {selected.client && <span> · {selected.client}</span>}
                {selected.year && <span> · {selected.year}</span>}
              </p>
            )}
          </div>
          {selected?.award && (
            <span className="viewer-award-pill">
              <Award size={12} aria-hidden="true" />
              {selected.award}
            </span>
          )}
        </div>

        {selected && (
          <img
            key={selected.file}
            className="viewer-image"
            src={'/assets/' + selected.file}
            alt={selected.title}
          />
        )}

        {selected?.tagline && <p className="viewer-tagline">{selected.tagline}</p>}

        {selected && (
          <div className="viewer-cta-row">
            {selected.youtubeId && (
              <button
                type="button"
                className="viewer-watch-btn"
                onClick={() => {
                  onClose();
                  openYouTube(
                    selected.youtubeId!,
                    selected.title,
                    selected.director ? `Directed by ${selected.director}` : undefined
                  );
                }}
              >
                <Play size={14} fill="currentColor" aria-hidden="true" />
                Watch Short Film
              </button>
            )}
            <button
              type="button"
              className="viewer-inquire-btn"
              onClick={() => {
                onClose();
                openBrief(selected.category === 'film' ? 'Movie Posters' : 'Social & Marketing');
              }}
            >
              <MessageCircle size={14} aria-hidden="true" />
              Inquire About Similar Work
            </button>
          </div>
        )}

        {index !== null && (
          <div className="viewer-navigation">
            <button onClick={() => step(-1)} aria-label="Previous item">
              <ChevronLeft size={16} aria-hidden="true" />
              Previous
            </button>
            <div className="viewer-counter-group">
              <span aria-live="polite">
                {index + 1} / {items.length}
              </span>
              <span className="viewer-hint" aria-hidden="true">
                ← / → keys
              </span>
            </div>
            <button onClick={() => step(1)} aria-label="Next item">
              Next
              <ChevronRight size={16} aria-hidden="true" />
            </button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
