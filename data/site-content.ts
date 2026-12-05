export interface PosterItem {
  file: string;
  title: string;
  category: 'film' | 'campaign';
  year?: string;
  role: string;
  director?: string;
  client?: string;
  award?: string;
  tagline?: string;
  youtubeId?: string;
}

export interface ShortFilmItem {
  id: string;
  title: string;
  year: string;
  youtubeId: string;
  poster: string;
  director: string;
  viewsLabel: string;
  badge?: string;
  logline: string;
}

export const SITE_CONFIG = {
  name: 'Makkan Studios',
  tagline: 'Stories With Claws',
  location: 'Thiruvananthapuram, Kerala, India',
  email: 'makkanstudios2026@gmail.com',
  phoneDisplay: '+91 62825 15231',
  phoneHref: '+916282515231',
  whatsappNumber: '916282515231',
  siteUrl:
    (typeof process !== 'undefined' && process.env.NEXT_PUBLIC_SITE_URL) ||
    'https://makkanstudios.com',
  socials: {
    instagram: 'https://www.instagram.com/makkan_studios?hvrq=MWZpa25jZDJidWNmeA==',
    instagramHandle: '@makkan_studios',
    youtube: 'https://youtube.com/@fridaysweeporiginals?si=e_mBkfXallJH4R8k',
    youtubeName: 'Friday Sweep Originals',
    whatsapp: 'https://wa.me/916282515231',
  },
} as const;

export const MARQUEE_ITEMS = [
  'MORE MEOWS. LESS BLAH',
  'AD FILMS & STORYTELLING',
  'MOVIE POSTER DESIGNS',
  'SOCIAL & MARKETING CREATIVES',
  'BRANDING & VISUAL THINKING',
  'STORIES WITH CLAWS',
];

export const SERVICES = [
  {
    number: '01',
    id: 'ad-films',
    title: 'AD FILMS & STORYTELLING',
    shortLabel: 'Ad Films',
    description: 'Ideas with a beginning, a feeling, and a reason to remember your brand',
  },
  {
    number: '02',
    id: 'movie-posters',
    title: 'MOVIE POSTER DESIGNS',
    shortLabel: 'Movie Posters',
    description: 'The atmosphere, tension, and soul of a film. All in one frame',
  },
  {
    number: '03',
    id: 'social-marketing',
    title: 'SOCIAL & MARKETING CREATIVES',
    shortLabel: 'Social & Marketing',
    description: 'Campaign concepts and Instagram visuals with something to say',
  },
  {
    number: '04',
    id: 'branding',
    title: 'BRANDING & VISUAL THINKING',
    shortLabel: 'Branding',
    description: 'A distinct point of view, from the first ideas to the final details',
  },
] as const;

export const STUDIO_METRICS = [
  { value: 180, suffix: 'K+', label: 'Organic Views Across Originals' },
  { value: 9, suffix: '+', label: 'Theatrical & Short Film Posters' },
  { value: 4, suffix: '', label: 'Core Creative Disciplines' },
  { value: 25, suffix: '’', prefix: 'PQFF ', label: 'Award-Winning Film Craft' },
] as const;

export const COLLABORATORS = [
  'Friday Sweep Originals',
  'PQFF ’25 Award Winner',
  'Ruchi',
  'Bowrchid Media',
  '3D Custom Printing',
  'Independent Cinema · Kerala',
] as const;

export const SHORT_FILMS: ShortFilmItem[] = [
  {
    id: 'mosquito',
    title: 'How to Kill a Mosquito',
    year: '2026',
    youtubeId: 'uci0avza2C0',
    poster: '/assets/F1.webp',
    director: 'Directed by Vaishak S',
    viewsLabel: '17K+ views',
    badge: '2026 Release',
    logline:
      'Official Malayalam horror short film crafted with Friday Sweep Originals — direction, editing, and full poster campaign by our team.',
  },
  {
    id: 'repleh-snatas',
    title: 'Repleh Snatas',
    year: '2025',
    youtubeId: 'npRxHf8lIf0',
    poster: '/assets/RP main.webp',
    director: 'Written & Directed by Manukrishna',
    viewsLabel: '4K+ views',
    badge: 'PQFF ’25 Winner',
    logline:
      'Winner of Second Best Short Film at the 14th Prathidhwani Qisa Film Festival — psychological horror folklore with atmospheric poster identity.',
  },
  {
    id: 'fourth-one',
    title: 'Fourth One',
    year: '2024',
    youtubeId: 'YWj8eIra9Lc',
    poster: '/assets/Fourthone.jpg',
    director: 'Written & Directed by Anandhan',
    viewsLabel: '25K+ views',
    badge: 'Fan Favorite',
    logline:
      'Starring Anishma Anilkumar — tense midnight thriller backed by bold key-art direction, editing, and social release creatives.',
  },
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Sniff the Brief',
    description:
      'We dig past surface trends to find the raw tension, audience hook, and unforgettable angle hiding inside your brand or film.',
  },
  {
    step: '02',
    title: 'Sharpen the Concept',
    description:
      'Scripts, moodboards, visual metaphors, and thumb-stopping key art—built to make people pause mid-scroll.',
  },
  {
    step: '03',
    title: 'Shoot, Edit & Craft',
    description:
      'Cinematic production, punchy edits, sound design, and high-impact poster/social artwork with obsessive attention to detail.',
  },
  {
    step: '04',
    title: 'Unleash & Amplify',
    description:
      'Launch-ready deliverables tuned for Instagram Reels, YouTube, cinema screens, and campaigns that earn real attention.',
  },
] as const;

export const FILM_POSTERS: PosterItem[] = [
  {
    file: 'F1.webp',
    title: 'How to Kill a Mosquito',
    category: 'film',
    year: '2026',
    role: 'Poster Design · Direction · Editing',
    director: 'Vaishak S',
    client: 'Friday Sweep Originals',
    tagline: 'Official Malayalam Horror Short Film',
    youtubeId: 'uci0avza2C0',
  },
  {
    file: 'RP main.webp',
    title: 'Repleh Snatas',
    category: 'film',
    year: '2025',
    role: 'Poster Design · Editing & Coloring',
    director: 'Manukrishna',
    client: 'Friday Sweep Originals',
    award: 'Winner — 2nd Best Short Film, PQFF ’25',
    tagline: 'Awake But Trapped',
    youtubeId: 'npRxHf8lIf0',
  },
  {
    file: '8.webp',
    title: 'Oorvi',
    category: 'film',
    year: '2026',
    role: 'Poster Design · Visual Identity',
    director: 'Manu Subramaniam',
    client: 'Friday Sweep Originals',
    tagline: 'From the Makers of Repleh Snatas',
  },
  {
    file: 'poster.jpg',
    title: 'Beyond the Veil',
    category: 'film',
    year: '2025',
    role: 'Key Art & Poster Design',
    director: 'Manukrishna',
    tagline: 'A Fable by Manukrishna',
  },
  {
    file: 'poster_main.jpg',
    title: 'Mama Bear',
    category: 'film',
    year: '2025',
    role: 'Poster Design · Editing',
    director: 'Arvind Ajoy',
    client: 'Produced by Fahad Ismail',
    tagline: 'Fractured Portrait Key Art',
  },
  {
    file: '3.jpg',
    title: 'Oorvi — Silhouette',
    category: 'film',
    year: '2026',
    role: 'Teaser Poster Design',
    director: 'Manu Subramaniam',
    client: 'Friday Sweep Originals',
  },
  {
    file: 'RP_3.jpg',
    title: 'Repleh Snatas — Character',
    category: 'film',
    year: '2025',
    role: 'Character Poster Design',
    director: 'Manukrishna',
    client: 'Friday Sweep Originals',
    award: 'PQFF ’25 Winner',
    youtubeId: 'npRxHf8lIf0',
  },
  {
    file: 'Poster_date3.jpg',
    title: 'How to Kill a Mosquito — Release Date',
    category: 'film',
    year: '2026',
    role: 'Release Date Campaign Poster',
    director: 'Vaishak S',
    client: 'Friday Sweep Originals',
    tagline: 'Killing on 4 August 2026',
    youtubeId: 'uci0avza2C0',
  },
  {
    file: '10.jpg',
    title: 'Oorvi — Character',
    category: 'film',
    year: '2026',
    role: 'Character Reveal Poster',
    director: 'Manu Subramaniam',
    client: 'Friday Sweep Originals',
  },
  {
    file: 'Fourthone.jpg',
    title: 'Fourth One',
    category: 'film',
    year: '2024',
    role: 'Poster Design · Editing',
    director: 'Anandhan',
    client: 'Friday Sweep Originals',
    tagline: 'Starring Anishma Anilkumar',
    youtubeId: 'YWj8eIra9Lc',
  },
];

export const EYES_WIDE_POSTERS: PosterItem[] = FILM_POSTERS.filter(
  (p) => p.file !== 'Fourthone.jpg'
);

export const WORK_FILMS: PosterItem[] = FILM_POSTERS.filter(
  (p) => p.file !== 'Poster_date3.jpg'
);

export const CAMPAIGN_CREATIVES: PosterItem[] = [
  {
    file: 'p3.webp',
    title: 'Ruchi Campaign',
    category: 'campaign',
    year: '2026',
    role: 'Social & Brand Campaign Creative',
    client: 'Ruchi',
    tagline: 'High-contrast product storytelling engineered for Instagram feed stops.',
  },
  {
    file: 'P1.webp',
    title: 'Ruchi Product Creative',
    category: 'campaign',
    year: '2026',
    role: 'Product Visual Direction & Ad Design',
    client: 'Ruchi',
    tagline: 'Bold typography and appetizing color framing built for D2C recall.',
  },
  {
    file: 'p1_1.webp',
    title: '3D Custom Printing Campaign',
    category: 'campaign',
    year: '2026',
    role: 'Digital Marketing & Social Ad Creative',
    client: '3D Custom Printing',
    tagline: 'Playful concept art turning niche 3D manufacturing into shareable visuals.',
  },
];
