import { NextResponse } from 'next/server';
import { getStoredReviews } from '@/lib/server-reviews';
import { getTopRatedReviews } from '@/lib/reviews';

export async function GET() {
  const reviews = await getStoredReviews();
  const top = getTopRatedReviews(reviews, 3);
  return NextResponse.json(top);
}
