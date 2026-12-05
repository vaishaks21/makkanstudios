"use client";
import { ExternalLink } from 'lucide-react';
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog';

export type ActiveVideo =
  | {
      kind: 'local';
      title: string;
      src: string;
      poster?: string;
    }
  | {
      kind: 'youtube';
      videoId: string;
      title: string;
      subtitle?: string;
    };

export default function VideoModal({
  video,
  onClose,
}: {
  video: ActiveVideo | null;
  onClose: () => void;
}) {
  return (
    <Dialog
      open={video !== null}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <DialogContent aria-describedby={undefined} className="media-dialog">
        <div className="media-dialog-head">
          <div>
            <DialogTitle className="media-dialog-title">
              {video?.title ?? 'Makkan Studios Showreel'}
            </DialogTitle>
            {video?.kind === 'youtube' && video.subtitle && (
              <p className="media-dialog-sub">{video.subtitle}</p>
            )}
          </div>
          {video?.kind === 'youtube' && (
            <a
              href={`https://www.youtube.com/watch?v=${video.videoId}`}
              target="_blank"
              rel="noopener noreferrer"
              className="media-youtube-link"
            >
              Watch on YouTube
              <ExternalLink size={13} aria-hidden="true" />
            </a>
          )}
        </div>

        {video?.kind === 'local' && (
          <video
            src={video.src}
            poster={video.poster}
            controls
            autoPlay
            playsInline
            preload="metadata"
          />
        )}

        {video?.kind === 'youtube' && (
          <div className="youtube-embed-frame">
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${video.videoId}?autoplay=1&rel=0&modestbranding=1`}
              title={video.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
