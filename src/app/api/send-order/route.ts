import { NextRequest, NextResponse } from 'next/server';
import { Resend } from 'resend';
import { buildOrderEmailHtml } from '@/lib/whatsapp';
import { promises as fs } from 'fs';
import path from 'path';
import { randomUUID } from 'crypto';

const resendApiKey = process.env.RESEND_API_KEY ?? '';
const resend =
  resendApiKey && !resendApiKey.includes('your_resend_api_key_here')
    ? new Resend(resendApiKey)
    : null;

export async function POST(request: NextRequest) {
  const { items, form } = await request.json();

  if (!items || !form) {
    return NextResponse.json({ error: 'Nedostaju podaci' }, { status: 400 });
  }

  const ownerEmail = process.env.NEXT_PUBLIC_OWNER_EMAIL ?? 'merinostepihcentar@gmail.com';
  const html = buildOrderEmailHtml(items, form);

  // Fallback mode for local development before Resend/domain setup.
  if (!resend) {
    const ordersDir = path.join(process.cwd(), 'data');
    const ordersFile = path.join(ordersDir, 'orders.json');
    await fs.mkdir(ordersDir, { recursive: true });
    let existing: unknown[] = [];
    try {
      existing = JSON.parse(await fs.readFile(ordersFile, 'utf8')) as unknown[];
    } catch {
      existing = [];
    }
    existing.unshift({
      id: randomUUID(),
      created_at: new Date().toISOString(),
      ownerEmail,
      items,
      form,
      source: 'local-fallback',
    });
    await fs.writeFile(ordersFile, JSON.stringify(existing, null, 2), 'utf8');
    return NextResponse.json({ success: true, mode: 'local-fallback' });
  }

  const { error } = await resend.emails.send({
    from: process.env.RESEND_FROM_EMAIL ?? 'onboarding@resend.dev',
    to: ownerEmail,
    subject: `Nova narudžba — ${form.ime} ${form.prezime}`,
    html,
  });

  if (error) {
    // If email provider fails, still preserve order locally so no order is lost.
    const ordersDir = path.join(process.cwd(), 'data');
    const ordersFile = path.join(ordersDir, 'orders.json');
    await fs.mkdir(ordersDir, { recursive: true });
    let existing: unknown[] = [];
    try {
      existing = JSON.parse(await fs.readFile(ordersFile, 'utf8')) as unknown[];
    } catch {
      existing = [];
    }
    existing.unshift({
      id: randomUUID(),
      created_at: new Date().toISOString(),
      ownerEmail,
      items,
      form,
      source: 'email-failed-fallback',
      email_error: error.message,
    });
    await fs.writeFile(ordersFile, JSON.stringify(existing, null, 2), 'utf8');
    return NextResponse.json({ success: true, mode: 'fallback-saved' });
  }

  return NextResponse.json({ success: true, mode: 'email' });
}
