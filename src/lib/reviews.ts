import { Review } from '@/types';

export const GOOGLE_REVIEWS_URL =
  'https://www.google.com/search?q=Tepih+Centar+Merinos+Sarajevo+reviews';

export const fallbackReviews: Review[] = [
  {
    id: 'r1',
    author_name: 'Amina K.',
    city: 'Sarajevo',
    text: 'Odlicna cijena za kvalitet koji dobijete. Tepih je mekan, topao i savrseno se uklopio u moj stan.',
    rating: 5,
    source: 'manual',
    created_at: '2026-04-01T10:00:00.000Z',
  },
  {
    id: 'r2',
    author_name: 'Haris M.',
    city: 'Ilidza',
    text: 'Brza dostava i sjajna komunikacija. Tepih je uzivo jos ljepsi nego na slikama. Preporucujem svima.',
    rating: 5,
    source: 'manual',
    created_at: '2026-04-02T10:00:00.000Z',
  },
  {
    id: 'r3',
    author_name: 'Anela J.',
    city: 'Vogosca',
    text: 'Odusvljena sam kupovinom. Tepih izgleda moderno, kvalitet je odlican, a cijena je vrlo povoljna.',
    rating: 5,
    source: 'manual',
    created_at: '2026-04-03T10:00:00.000Z',
  },
  {
    id: 'r4',
    author_name: 'Kenan P.',
    city: 'Sarajevo',
    text: 'Ljubazni i profesionalni. Pomogli su mi da odaberem idealan tepih za dnevni boravak.',
    rating: 4,
    source: 'manual',
    created_at: '2026-04-04T10:00:00.000Z',
  },
];

export function getTopRatedReviews(reviews: Review[], limit = 3): Review[] {
  return [...reviews]
    .sort((a, b) => {
      if (b.rating !== a.rating) return b.rating - a.rating;
      return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
    })
    .slice(0, limit);
}
