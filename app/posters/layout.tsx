import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Eyes Wide — Movie Poster Designs',
  description:
    'Theatrical and short-film poster designs crafted by Makkan Studios including How to Kill a Mosquito, Repleh Snatas, Oorvi, Beyond the Veil, and Mama Bear.',
  alternates: {
    canonical: '/posters',
  },
};

export default function PostersLayout({ children }: { children: React.ReactNode }) {
  return children;
}
