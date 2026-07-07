export const heroSlides = [
  {
    id: 'phoebe',
    blend: 'mix-blend-exclusion',
    poster:
      'https://cdn.wonder.so/images/019f31dd-2b0d-7622-8b8f-eb5ae833741a/fdb07cb840e89e00a996bf7936b21cf10fd1d5e40ef4f4681c55854f7ab8c690.jpg',
    title: 'The Lost Tour 2026 — Phoebe Bridgers',
    date: '12 June 2026 · 8:00 PM',
    venue: 'The Greek Theatre · Los Angeles, CA',
    price: 'From $89.00',
    priceFrom: 89,
    artistId: 'phoebe-bridgers',
    genre: 'Indie Folk',
    description:
      'An intimate evening of indie folk under the open sky. Doors open at 7:00 PM. All ages welcome.',
  },
  {
    id: 'nina',
    blend: '',
    poster:
      'https://cdn.wonder.so/images/019f31dd-2b0d-7622-8b8f-eb5ae833741a/50345ac062fe551f43c45b9bf7b6e7aa0278a1a14ebbb3999c5cfd7fa3858627.jpg',
    title: 'Ninajirachi — I Love My Computer And It Loves Me',
    date: 'Sat, Sep 19 2026 · 8:00 PM · Ogden Theatre, Denver, CO',
    venue: 'Ogden Theatre · Denver, CO',
    price: 'From $45.00',
    priceFrom: 45,
    artistId: 'ninajirachi',
    genre: 'Electronic',
    description:
      'A hyperpop/electronic night celebrating digital love. Doors at 7:00 PM.',
  },
  {
    id: 'aespa',
    blend: 'mix-blend-exclusion',
    poster:
      'https://cdn.wonder.so/images/019f31dd-2b0d-7622-8b8f-eb5ae833741a/07d2516fa5cef39a3bbfeeb0062fd83cbe187cec9190fe51ad5d65b7b666fe79.jpg',
    title: 'aespa LIVE TOUR – SYNK : COMPLæXITY',
    date: 'Tue, Sep 15 2026 · TD Coliseum, Hamilton, ON',
    venue: 'TD Coliseum · Hamilton, ON',
    price: 'From $109.00',
    priceFrom: 109,
    artistId: 'aespa',
    genre: 'K-Pop',
    description:
      "Experience aespa's SYNK world tour with stunning visuals and choreography.",
  },
]

export const exploreConcerts = [
  ...heroSlides.map((s) => ({
    ...s,
    city: s.venue?.split('·').pop()?.trim() || 'TBA',
    available: true,
  })),
  {
    id: 'taylor',
    poster:
      'https://cdn.wonder.so/images/019f31dd-2b0d-7622-8b8f-eb5ae833741a/fdb07cb840e89e00a996bf7936b21cf10fd1d5e40ef4f4681c55854f7ab8c690.jpg',
    title: 'Taylor Swift — The Eras Tour',
    date: 'Oct 12 2026',
    city: 'London, UK',
    priceFrom: 149,
    genre: 'Pop',
    available: false,
  },
  {
    id: 'billie',
    poster:
      'https://cdn.wonder.so/images/019f31dd-2b0d-7622-8b8f-eb5ae833741a/50345ac062fe551f43c45b9bf7b6e7aa0278a1a14ebbb3999c5cfd7fa3858627.jpg',
    title: 'Billie Eilish — Hit Me Hard and Soft',
    date: 'Nov 3 2026',
    city: 'Berlin, DE',
    priceFrom: 95,
    genre: 'Alternative',
    available: false,
  },
  {
    id: 'kendrick',
    poster:
      'https://cdn.wonder.so/images/019f31dd-2b0d-7622-8b8f-eb5ae833741a/07d2516fa5cef39a3bbfeeb0062fd83cbe187cec9190fe51ad5d65b7b666fe79.jpg',
    title: 'Kendrick Lamar — Grand National Tour',
    date: 'Dec 8 2026',
    city: 'Chicago, IL',
    priceFrom: 120,
    genre: 'Hip-Hop',
    available: false,
  },
  {
    id: 'dua',
    poster:
      'https://cdn.wonder.so/images/019f31dd-2b0d-7622-8b8f-eb5ae833741a/fdb07cb840e89e00a996bf7936b21cf10fd1d5e40ef4f4681c55854f7ab8c690.jpg',
    title: 'Dua Lipa — Radical Optimism Tour',
    date: 'Jan 20 2027',
    city: 'Sydney, AU',
    priceFrom: 85,
    genre: 'Pop',
    available: false,
  },
  {
    id: 'sza',
    poster:
      'https://cdn.wonder.so/images/019f31dd-2b0d-7622-8b8f-eb5ae833741a/50345ac062fe551f43c45b9bf7b6e7aa0278a1a14ebbb3999c5cfd7fa3858627.jpg',
    title: 'SZA — SOS Tour Encore',
    date: 'Feb 14 2027',
    city: 'Toronto, ON',
    priceFrom: 110,
    genre: 'R&B',
    available: false,
  },
]

export const ticketTiers = (priceFrom) => [
  {
    id: 'ga',
    name: 'General Admission',
    benefit: 'Standing floor access',
    price: priceFrom,
  },
  {
    id: 'reserved',
    name: 'Reserved Seating',
    benefit: 'Assigned seat, tiered view',
    price: Math.round(priceFrom * 1.45),
  },
  {
    id: 'vip',
    name: 'VIP Package',
    benefit: 'Early entry + exclusive merch',
    price: Math.round(priceFrom * 2.8),
  },
  {
    id: 'meet',
    name: 'Meet & Greet',
    benefit: 'Backstage photo with artist',
    price: Math.round(priceFrom * 5.6),
  },
]

export const myTickets = [
  {
    id: 'TKT-2026-88421',
    concertId: 'phoebe',
    status: 'upcoming',
    tier: 'Reserved Seating',
    quantity: 2,
    orderNumber: 'ORD-88421',
  },
  {
    id: 'TKT-2026-77210',
    concertId: 'nina',
    status: 'upcoming',
    tier: 'General Admission',
    quantity: 1,
    orderNumber: 'ORD-77210',
  },
  {
    id: 'TKT-2025-55102',
    concertId: 'aespa',
    status: 'past',
    tier: 'VIP Package',
    quantity: 2,
    orderNumber: 'ORD-55102',
  },
  {
    id: 'TKT-2025-33987',
    concertId: 'phoebe',
    status: 'cancelled',
    tier: 'General Admission',
    quantity: 1,
    orderNumber: 'ORD-33987',
  },
]

export const artists = [
  {
    id: 'phoebe-bridgers',
    name: 'Phoebe Bridgers',
    poster:
      'https://cdn.wonder.so/images/019f31dd-2b0d-7622-8b8f-eb5ae833741a/fdb07cb840e89e00a996bf7936b21cf10fd1d5e40ef4f4681c55854f7ab8c690.jpg',
    genre: 'Indie Folk',
    bio: 'Grammy-nominated singer-songwriter known for melancholic indie folk and emotionally raw storytelling.',
    tracks: ['Motion Sickness', 'Kyoto', 'Garden Song', 'Savior Complex', 'ICU'],
    tourDates: [
      { date: '12 Jun 2026', venue: 'The Greek Theatre, LA', concertId: 'phoebe', available: true },
      { date: '15 Jun 2026', venue: 'Red Rocks, CO', concertId: null, available: false },
      { date: '20 Jun 2026', venue: 'Hollywood Bowl, LA', concertId: null, available: false },
      { date: '28 Jun 2026', venue: 'Radio City, NYC', concertId: null, available: false },
      { date: '5 Jul 2026', venue: 'Merriweather, MD', concertId: null, available: false },
    ],
  },
  {
    id: 'ninajirachi',
    name: 'Ninajirachi',
    poster:
      'https://cdn.wonder.so/images/019f31dd-2b0d-7622-8b8f-eb5ae833741a/50345ac062fe551f43c45b9bf7b6e7aa0278a1a14ebbb3999c5cfd7fa3858627.jpg',
    genre: 'Electronic',
    bio: 'Australian electronic artist blending hyperpop, club music, and internet-age aesthetics.',
    tracks: ['Luvstory', 'I Love My Computer', 'Pressure', 'Sickly Sweet', 'Dazed'],
    tourDates: [
      { date: '19 Sep 2026', venue: 'Ogden Theatre, Denver', concertId: 'nina', available: true },
    ],
  },
  {
    id: 'aespa',
    name: 'aespa',
    poster:
      'https://cdn.wonder.so/images/019f31dd-2b0d-7622-8b8f-eb5ae833741a/07d2516fa5cef39a3bbfeeb0062fd83cbe187cec9190fe51ad5d65b7b666fe79.jpg',
    genre: 'K-Pop',
    bio: 'SM Entertainment girl group pioneering the metaverse concept with chart-topping hits.',
    tracks: ['Supernova', 'Drama', 'Spicy', 'Next Level', 'Savage'],
    tourDates: [
      { date: '15 Sep 2026', venue: 'TD Coliseum, Hamilton', concertId: 'aespa', available: true },
    ],
  },
]

export function getConcertById(id) {
  return heroSlides.find((c) => c.id === id) || exploreConcerts.find((c) => c.id === id)
}

export function getArtistById(id) {
  return artists.find((a) => a.id === id) || artists[0]
}

export const genreSuggestions = ['Indie', 'K-Pop', 'Electronic', 'Hip-Hop', 'Pop', 'R&B']
