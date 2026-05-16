import { CartItem, CheckoutFormData } from '@/types';
import { formatPrice, getDeliveryFee } from './utils';

function buildOrderMessage(items: CartItem[], form: CheckoutFormData): string {
  const subtotal = items.reduce((sum, i) => sum + i.product.price * i.quantity, 0);
  const delivery = getDeliveryFee(subtotal);
  const total = subtotal + delivery;

  const itemLines = items
    .map((i) => {
      const size =
        i.product.width && i.product.length
          ? ` ${i.product.width}x${i.product.length}cm`
          : '';
      return `- ${i.product.name}${size} × ${i.quantity} — ${formatPrice(i.product.price * i.quantity)}`;
    })
    .join('\n');

  return (
    `Zdravo! Narudžba sa merinos.ba\n\n` +
    `Ime: ${form.ime} ${form.prezime}\n` +
    `Adresa: ${form.adresa}, ${form.grad}${form.postanski_broj ? ` ${form.postanski_broj}` : ''}\n` +
    `Telefon: ${form.telefon}\n` +
    (form.email ? `Email: ${form.email}\n` : '') +
    `\nNarudžba:\n${itemLines}\n\n` +
    (delivery === 0
      ? `Dostava: BESPLATNA\n`
      : `Dostava: ${formatPrice(delivery)}\n`) +
    `Ukupno: ${formatPrice(total)}\n` +
    `Plaćanje: Pouzećem`
  );
}

export function buildWhatsAppUrl(items: CartItem[], form: CheckoutFormData): string {
  const number = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? '38762758310';
  const message = buildOrderMessage(items, form);
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export function buildViberUrl(items: CartItem[], form: CheckoutFormData): string {
  const number = process.env.NEXT_PUBLIC_VIBER_NUMBER ?? '38762758310';
  const message = buildOrderMessage(items, form);
  return `viber://chat?number=%2B${number}&text=${encodeURIComponent(message)}`;
}

export function buildOrderEmailHtml(items: CartItem[], form: CheckoutFormData): string {
  const subtotal = items.reduce((sum, i) => sum + i.product.price * i.quantity, 0);
  const delivery = getDeliveryFee(subtotal);
  const total = subtotal + delivery;

  const rows = items
    .map((i) => {
      const size =
        i.product.width && i.product.length
          ? `${i.product.width}x${i.product.length}cm`
          : '';
      return `<tr>
        <td style="padding:8px;border-bottom:1px solid #eee">${i.product.name}${size ? ` — ${size}` : ''}</td>
        <td style="padding:8px;border-bottom:1px solid #eee;text-align:center">${i.quantity}</td>
        <td style="padding:8px;border-bottom:1px solid #eee;text-align:right">${formatPrice(i.product.price * i.quantity)}</td>
      </tr>`;
    })
    .join('');

  return `
    <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto">
      <div style="background:#cc0000;padding:20px;text-align:center">
        <h1 style="color:white;margin:0;font-size:24px">Nova narudžba — merinos.ba</h1>
      </div>
      <div style="padding:24px;background:#f9f9f9">
        <h2 style="color:#333;margin-top:0">Podaci kupca</h2>
        <p><strong>Ime:</strong> ${form.ime} ${form.prezime}</p>
        <p><strong>Adresa:</strong> ${form.adresa}, ${form.grad}${form.postanski_broj ? ` ${form.postanski_broj}` : ''}</p>
        <p><strong>Telefon:</strong> ${form.telefon}</p>
        ${form.email ? `<p><strong>Email:</strong> ${form.email}</p>` : ''}

        <h2 style="color:#333">Naručeni artikli</h2>
        <table style="width:100%;border-collapse:collapse">
          <thead>
            <tr style="background:#eee">
              <th style="padding:8px;text-align:left">Proizvod</th>
              <th style="padding:8px;text-align:center">Kol.</th>
              <th style="padding:8px;text-align:right">Cijena</th>
            </tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>

        <div style="margin-top:16px;text-align:right">
          <p>Dostava: ${delivery === 0 ? 'BESPLATNA' : formatPrice(delivery)}</p>
          <p style="font-size:20px;font-weight:bold;color:#cc0000">Ukupno: ${formatPrice(total)}</p>
          <p>Plaćanje: Pouzećem</p>
        </div>
      </div>
    </div>
  `;
}
