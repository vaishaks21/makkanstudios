import ExactDesktop from '@/components/home/ExactDesktop';
import MobileHome from '@/components/home/MobileHome';
import { FloatingWhatsAppButton } from '@/components/sections/StudioShowcase';

export default function Home() {
  return (
    <>
      <ExactDesktop />
      <MobileHome />
      <FloatingWhatsAppButton />
    </>
  );
}
