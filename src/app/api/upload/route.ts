import { NextRequest, NextResponse } from 'next/server';
import { getAdminClient } from '@/lib/supabase';
import { isSupabaseConfigured } from '@/lib/server-store';
import { promises as fs } from 'fs';
import path from 'path';

export async function POST(request: NextRequest) {
  const authHeader = request.headers.get('x-admin-password');
  if (authHeader !== process.env.ADMIN_PASSWORD) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const formData = await request.formData();
  const file = formData.get('file') as File;

  if (!file) {
    return NextResponse.json({ error: 'Nema fajla' }, { status: 400 });
  }

  const ext = file.name.split('.').pop();
  const fileName = `${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;

  if (!isSupabaseConfigured()) {
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);
    const uploadsDir = path.join(process.cwd(), 'public', 'uploads');
    await fs.mkdir(uploadsDir, { recursive: true });
    const fullPath = path.join(uploadsDir, fileName);
    await fs.writeFile(fullPath, buffer);
    return NextResponse.json({ url: `/uploads/${fileName}` });
  }

  const adminClient = getAdminClient();

  const { data, error } = await adminClient.storage
    .from('carpet-images')
    .upload(fileName, file, {
      contentType: file.type,
      upsert: false,
    });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  const { data: urlData } = adminClient.storage
    .from('carpet-images')
    .getPublicUrl(data.path);

  return NextResponse.json({ url: urlData.publicUrl });
}
