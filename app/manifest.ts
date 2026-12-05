import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Makkan Studios — Stories With Claws',
    short_name: 'Makkan Studios',
    description:
      'Ad films, movie poster designs, branding & digital marketing creatives in Thiruvananthapuram, Kerala.',
    start_url: '/',
    display: 'standalone',
    background_color: '#000000',
    theme_color: '#fbb604',
    icons: [
      { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
  };
}
