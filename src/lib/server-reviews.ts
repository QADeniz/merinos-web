import { promises as fs } from 'fs';
import path from 'path';
import { Review } from '@/types';
import { fallbackReviews } from './reviews';

const dataDir = path.join(process.cwd(), 'data');
const reviewsFile = path.join(dataDir, 'reviews.json');

export async function getStoredReviews(): Promise<Review[]> {
  await fs.mkdir(dataDir, { recursive: true });
  try {
    const raw = await fs.readFile(reviewsFile, 'utf8');
    const parsed = JSON.parse(raw) as Review[];
    return parsed.length > 0 ? parsed : fallbackReviews;
  } catch {
    await fs.writeFile(reviewsFile, JSON.stringify(fallbackReviews, null, 2), 'utf8');
    return fallbackReviews;
  }
}
