import { promises as fs } from 'fs';
import path from 'path';
import { getAdminClient } from '@/lib/supabase';
import { isSupabaseConfigured } from '@/lib/server-store';
import { DEFAULT_HERO_SLIDES, HeroSlide, isHeroSlide } from './hero-slides-data';

const dataFile = path.join(process.cwd(), 'data', 'hero-slides.json');

export async function readHeroSlides(): Promise<HeroSlide[]> {
  if (isSupabaseConfigured()) {
    const { data, error } = await getAdminClient()
      .from('hero_slides_config')
      .select('slides')
      .eq('id', 1)
      .maybeSingle();

    if (error || data == null || data.slides == null) {
      return DEFAULT_HERO_SLIDES;
    }

    const raw = data.slides as unknown;
    if (!Array.isArray(raw) || raw.length === 0) {
      return DEFAULT_HERO_SLIDES;
    }
    const slides = raw.filter(isHeroSlide);
    return slides.length > 0 ? slides : DEFAULT_HERO_SLIDES;
  }

  try {
    const raw = await fs.readFile(dataFile, 'utf8');
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed) || parsed.length === 0) return DEFAULT_HERO_SLIDES;
    const slides = parsed.filter(isHeroSlide);
    return slides.length > 0 ? slides : DEFAULT_HERO_SLIDES;
  } catch {
    return DEFAULT_HERO_SLIDES;
  }
}

export async function writeHeroSlides(slides: HeroSlide[]): Promise<void> {
  if (isSupabaseConfigured()) {
    const { error } = await getAdminClient().from('hero_slides_config').upsert(
      {
        id: 1,
        slides,
        updated_at: new Date().toISOString(),
      },
      { onConflict: 'id' },
    );
    if (error) {
      throw new Error(error.message);
    }
    return;
  }

  await fs.mkdir(path.dirname(dataFile), { recursive: true });
  await fs.writeFile(dataFile, JSON.stringify(slides, null, 2), 'utf8');
}
