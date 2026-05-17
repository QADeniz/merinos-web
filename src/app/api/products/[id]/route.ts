import { NextRequest, NextResponse } from 'next/server';
import { getSupabase, getAdminClient } from '@/lib/supabase';
import {
  deleteLocalProduct,
  getLocalProducts,
  isSupabaseConfigured,
  updateLocalProduct,
} from '@/lib/server-store';
import { isUuid } from '@/lib/utils';

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  if (!isSupabaseConfigured()) {
    const items = await getLocalProducts();
    const found = items.find((p) => p.id === id || p.slug === id);
    if (!found) {
      return NextResponse.json({ error: 'Nije pronađeno' }, { status: 404 });
    }
    return NextResponse.json(found);
  }

  const lookup = getSupabase().from('products').select('*');
  const { data, error } = await (isUuid(id)
    ? lookup.eq('id', id)
    : lookup.eq('slug', id)
  ).single();

  if (error || !data) {
    return NextResponse.json({ error: 'Nije pronađeno' }, { status: 404 });
  }

  return NextResponse.json(data);
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const authHeader = request.headers.get('x-admin-password');
  if (authHeader !== process.env.ADMIN_PASSWORD) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const body = await request.json();

  if (!isSupabaseConfigured()) {
    const updated = await updateLocalProduct(id, body);
    if (!updated) {
      return NextResponse.json({ error: 'Nije pronađeno' }, { status: 404 });
    }
    return NextResponse.json(updated);
  }

  const adminClient = getAdminClient();

  const { data, error } = await adminClient
    .from('products')
    .update(body)
    .eq('id', id)
    .select()
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json(data);
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const authHeader = request.headers.get('x-admin-password');
  if (authHeader !== process.env.ADMIN_PASSWORD) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  if (!isSupabaseConfigured()) {
    const ok = await deleteLocalProduct(id);
    if (!ok) {
      return NextResponse.json({ error: 'Nije pronađeno' }, { status: 404 });
    }
    return NextResponse.json({ success: true });
  }

  const adminClient = getAdminClient();

  const { error } = await adminClient
    .from('products')
    .delete()
    .eq('id', id);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ success: true });
}
