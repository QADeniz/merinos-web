import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatPrice(price: number): string {
  return `${price.toFixed(2)} KM`;
}

export function getDeliveryFee(subtotal: number): number {
  const freeOver = Number(process.env.NEXT_PUBLIC_FREE_DELIVERY_OVER ?? 200);
  const fee = Number(process.env.NEXT_PUBLIC_DELIVERY_FEE ?? 12);
  return subtotal >= freeOver ? 0 : fee;
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[čć]/g, 'c')
    .replace(/[šš]/g, 's')
    .replace(/[žž]/g, 'z')
    .replace(/đ/g, 'd')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}
