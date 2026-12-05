import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Our Stuffs — Portfolio & Campaigns',
  description:
    'Selected film posters, digital marketing creatives, and brand campaigns crafted by Makkan Studios in Kerala.',
  alternates: {
    canonical: '/work',
  },
};

export default function WorkLayout({ children }: { children: React.ReactNode }) {
  return children;
}
