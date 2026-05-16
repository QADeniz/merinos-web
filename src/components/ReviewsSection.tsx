 'use client';

import { useEffect, useState } from 'react';
import { Star } from 'lucide-react';
import { Review } from '@/types';
import { fallbackReviews, GOOGLE_REVIEWS_URL, getTopRatedReviews } from '@/lib/reviews';

function initials(name: string): string {
  return name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
}

export default function ReviewsSection() {
  const [reviews, setReviews] = useState<Review[]>(getTopRatedReviews(fallbackReviews, 3));

  useEffect(() => {
    async function loadReviews() {
      try {
        const res = await fetch('/api/reviews');
        if (!res.ok) return;
        const data = (await res.json()) as Review[];
        if (Array.isArray(data) && data.length > 0) {
          setReviews(getTopRatedReviews(data, 3));
        }
      } catch {
        // Keep fallback reviews on any API issue.
      }
    }
    loadReviews();
  }, []);

  return (
    <section className="max-w-7xl mx-auto px-4 py-14">
      <div className="text-center mb-8">
        <p className="text-[#cc0000] font-semibold text-sm uppercase tracking-wide">
          Recenzije kupaca
        </p>
        <h2 className="text-3xl font-black text-gray-900 mt-2">
          Šta kupci kažu o Merinosu
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {reviews.map((review) => (
          <article
            key={review.id}
            className="bg-[#f4f8f9] rounded-2xl shadow-sm border border-[#e6ecee] p-6 text-center hover:shadow-md transition-shadow"
          >
            <div className="w-16 h-16 rounded-full mx-auto mb-3 bg-white border-2 border-gray-200 flex items-center justify-center font-bold text-gray-700">
              {initials(review.author_name)}
            </div>
            <h3 className="font-bold text-2xl text-gray-800 leading-tight">{review.author_name}</h3>
            <p className="text-xs text-gray-500 mt-1">{review.city}</p>
            <div className="flex items-center justify-center gap-0.5 mt-3 mb-3 text-yellow-400">
              {Array.from({ length: review.rating }).map((_, index) => (
                <Star key={index} className="w-4 h-4 fill-current" />
              ))}
            </div>
            <p className="text-gray-700 leading-relaxed text-sm">{review.text}</p>
          </article>
        ))}
      </div>
      <div className="text-center mt-6">
        <a
          href={GOOGLE_REVIEWS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-[#cc0000] font-semibold hover:underline"
        >
          Pogledaj sve recenzije na Google-u
        </a>
      </div>
    </section>
  );
}
