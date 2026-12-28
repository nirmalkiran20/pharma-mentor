/**
 * Centralised mentor contact configuration.
 *
 * PLACEHOLDER ONLY:
 * - Replace `MENTOR_WHATSAPP_NUMBER` with the mentor's verified WhatsApp number
 *   in international format using digits only (no "+", spaces, or dashes —
 *   for example: "919876543210").
 * - Replace `MENTOR_EMAIL` with the mentor's verified email address.
 *
 * Do NOT commit unverified or fabricated contact details.
 */
export const MENTOR_WHATSAPP_NUMBER = "";
export const MENTOR_EMAIL = "";

export function isWhatsAppConfigured(): boolean {
  const digits = MENTOR_WHATSAPP_NUMBER.replace(/\D/g, "");
  return digits.length >= 10 && digits.length <= 15;
}

export function isEmailConfigured(): boolean {
  const trimmed = MENTOR_EMAIL.trim();
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
}

/**
 * Generates an official WhatsApp click-to-chat URL (`https://wa.me/<number>?text=...`)
 * when a valid mentor number is configured; otherwise returns `null`.
 */
export function buildWhatsAppUrl(message: string): string | null {
  if (!isWhatsAppConfigured()) {
    return null;
  }

  const digits = MENTOR_WHATSAPP_NUMBER.replace(/\D/g, "");
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

/**
 * Generates a `mailto:` link when a verified mentor email is configured.
 */
export function buildEmailUrl(subject: string): string | null {
  if (!isEmailConfigured()) {
    return null;
  }

  return `mailto:${MENTOR_EMAIL.trim()}?subject=${encodeURIComponent(subject)}`;
}
