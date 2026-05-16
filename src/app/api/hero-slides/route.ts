import { NextRequest, NextResponse } from 'next/server';
import { readHeroSlides, writeHeroSlides } from '@/lib/hero-slides-store';
import { isHeroSlide, type HeroSlide } from '@/lib/hero-slides-data';

export async function GET() {
  const slides = await readHeroSlides();
  return NextResponse.json(slides);
}

export async function PUT(request: NextRequest) {
  const authHeader = request.headers.get('x-admin-password');
  if (authHeader !== process.env.ADMIN_PASSWORD) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Nevažeći JSON' }, { status: 400 });
  }

  const rawSlides = body && typeof body === 'object' && 'slides' in body ? (body as { slides: unknown }).slides : body;

  if (!Array.isArray(rawSlides)) {
    return NextResponse.json({ error: 'slides mora biti niz' }, { status: 400 });
  }

  if (rawSlides.length < 1 || rawSlides.length > 10) {
    return NextResponse.json({ error: 'Broj slajdova mora biti između 1 i 10' }, { status: 400 });
  }

  const slides = rawSlides.filter(isHeroSlide) as HeroSlide[];
  if (slides.length !== rawSlides.length) {
    return NextResponse.json({ error: 'Svaki slajd mora imati image, tag, line1, accent, sub, cta' }, { status: 400 });
  }

  try {
    await writeHeroSlides(slides);
  } catch (e) {
    const msg = e instanceof Error ? e.message : 'Greška pri čuvanju';
    return NextResponse.json({ error: msg }, { status: 500 });
  }
  return NextResponse.json(slides);
}
