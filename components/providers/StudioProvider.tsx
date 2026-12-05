"use client";
import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';
import ProjectBriefModal from '@/components/dialogs/ProjectBriefModal';
import VideoModal, { type ActiveVideo } from '@/components/dialogs/VideoModal';

interface StudioContextValue {
  openBrief: (defaultService?: string) => void;
  openShowreel: () => void;
  openYouTube: (videoId: string, title: string, subtitle?: string) => void;
}

const StudioContext = createContext<StudioContextValue | null>(null);

export function useStudio() {
  const ctx = useContext(StudioContext);
  if (!ctx) {
    throw new Error('useStudio must be used inside StudioProvider');
  }
  return ctx;
}

export default function StudioProvider({ children }: { children: ReactNode }) {
  const [briefOpen, setBriefOpen] = useState(false);
  const [briefService, setBriefService] = useState<string>('Ad Films');
  const [briefKey, setBriefKey] = useState(0);
  const [activeVideo, setActiveVideo] = useState<ActiveVideo | null>(null);

  const openBrief = useCallback((defaultService?: string) => {
    if (defaultService) {
      setBriefService(defaultService);
      setBriefKey((k) => k + 1);
    }
    setBriefOpen(true);
  }, []);

  const openShowreel = useCallback(() => {
    setActiveVideo({
      kind: 'local',
      title: 'Makkan Studios — Scratch Marks Showreel',
      src: '/assets/showreel_full.mp4',
      poster: '/assets/showreel_poster.jpg',
    });
  }, []);

  const openYouTube = useCallback((videoId: string, title: string, subtitle?: string) => {
    setActiveVideo({
      kind: 'youtube',
      videoId,
      title,
      subtitle,
    });
  }, []);

  const value = useMemo(
    () => ({ openBrief, openShowreel, openYouTube }),
    [openBrief, openShowreel, openYouTube]
  );

  return (
    <StudioContext.Provider value={value}>
      {children}
      <ProjectBriefModal
        key={briefKey}
        open={briefOpen}
        onOpenChange={setBriefOpen}
        initialService={briefService}
      />
      <VideoModal
        video={activeVideo}
        onClose={() => setActiveVideo(null)}
      />
    </StudioContext.Provider>
  );
}
