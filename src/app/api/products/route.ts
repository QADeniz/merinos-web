import { NextRequest, NextResponse } from 'next/server';
import { getSupabase, getAdminClient } from '@/lib/supabase';
import {
  addLocalProduct,
  getLocalProducts,
  isSupabaseConfigured,
} from '@/lib/server-store';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get('category');
  const featured = searchParams.get('featured');
  const search = searchParams.get('search');

  if (!isSupabaseConfigured()) {
    let items = await getLocalProducts();
    if (category && category !== 'sve') {
      items = items.filter((p) => p.category === category);
    }
    if (featured === 'true') {
      items = items.filter((p) => p.featured);
    }
    if (search) {
      const q = search.toLowerCase();
      items = items.filter((p) => p.name.toLowerCase().includes(q));
    }
    return NextResponse.json(items);
  }

  let query = getSupabase()
    .from('products')
    .select('*')
    .order('created_at', { ascending: false });

  if (category && category !== 'sve') {
    query = query.eq('category', category);
  }
  if (featured === 'true') {
    query = query.eq('featured', true);
  }
  if (search) {
    query = query.ilike('name', `%${search}%`);
  }

  const { data, error } = await query;

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json(data);
}

export async function POST(request: NextRequest) {
  const authHeader = request.headers.get('x-admin-password');
  if (authHeader !== process.env.ADMIN_PASSWORD) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const body = await request.json();

  if (!isSupabaseConfigured()) {
    const created = await addLocalProduct(body);
    return NextResponse.json(created);
  }

  const adminClient = getAdminClient();

  const { data, error } = await adminClient
    .from('products')
    .insert([body])
    .select()
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json(data);
}
