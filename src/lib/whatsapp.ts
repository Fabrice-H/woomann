import { formatPrice } from "./products";
import type { CartItem } from "@/stores/cart-store";

export type OrderDetails = {
  orderNumber: string;
  customerName: string;
  customerPhone: string;
  customerAddress: string;
  customerCity: string;
  customerNotes?: string;
  paymentMethod: string;
  shippingMethod: string;
  items: CartItem[];
  subtotal: number;
  deliveryFee: number;
  total: number;
};

export const WHATSAPP_NUMBER = "2250500438649";

export const SHIPPING_OPTIONS = [
  {
    id: "abidjan",
    label: "Livraison Abidjan",
    description: "Livraison sous 48h en ville",
    price: 2500,
  },
  {
    id: "hors_abidjan",
    label: "Hors Abidjan",
    description: "Expédition sous-région",
    price: 5000,
  },
];

export const PAYMENT_METHODS = [
  { id: "cash", label: "Paiement à la livraison" },
  { id: "wave", label: "Wave" },
  { id: "orange", label: "Orange Money" },
  { id: "mtn", label: "MTN Money" },
];

export function generateOrderNumber(): string {
  const date = new Date();
  const y = date.getFullYear().toString().slice(-2);
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  const rand = Math.random().toString(36).substring(2, 6).toUpperCase();
  return `WM${y}${m}${d}${rand}`;
}

export function buildWhatsAppOrderMessage(order: OrderDetails): string {
  const itemsList = order.items
    .map((item) => {
      return `• ${item.name} (T. ${item.size}) ×${item.quantity} = ${formatPrice(item.price * item.quantity)}`;
    })
    .join("\n");

  const paymentLabel =
    PAYMENT_METHODS.find((p) => p.id === order.paymentMethod)?.label ||
    order.paymentMethod;

  const shippingLabel =
    SHIPPING_OPTIONS.find((s) => s.id === order.shippingMethod)?.label ||
    order.shippingMethod;

  const lines = [
    `*NOUVELLE COMMANDE WOOMAAN*`,
    `N° ${order.orderNumber}`,
    ``,
    `*Client:* ${order.customerName}`,
    `*Tél:* ${order.customerPhone}`,
    `*Adresse:* ${order.customerAddress}, ${order.customerCity}`,
    ``,
    `*Articles:*`,
    itemsList,
    ``,
    `Sous-total: ${formatPrice(order.subtotal)}`,
    `Livraison (${shippingLabel}): ${formatPrice(order.deliveryFee)}`,
    `*TOTAL: ${formatPrice(order.total)}*`,
    ``,
    `Paiement: ${paymentLabel}`,
  ];

  if (order.customerNotes) {
    lines.push(``, `Notes: ${order.customerNotes}`);
  }

  return lines.join("\n");
}

export function buildWhatsAppLink(
  phoneNumber: string,
  message: string
): string {
  let cleanPhone = phoneNumber.replace(/[^\d+]/g, "");

  if (cleanPhone.startsWith("+")) {
    cleanPhone = cleanPhone.slice(1);
  }

  if (cleanPhone.startsWith("0") && cleanPhone.length === 10) {
    cleanPhone = "225" + cleanPhone;
  }

  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${cleanPhone}?text=${encodedMessage}`;
}

export function buildWhatsAppOrderLink(order: OrderDetails): string {
  const message = buildWhatsAppOrderMessage(order);
  return buildWhatsAppLink(WHATSAPP_NUMBER, message);
}
