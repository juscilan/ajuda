const WHATSAPP_BASE_URL = 'https://wa.me';
const BRAZIL_COUNTRY_CODE = '55';

export function buildWhatsAppUrl(pixKey, message = '') {
  const digits = String(pixKey || '').replace(/\D/g, '');
  if (!digits) throw new Error('Chave Pix invalida para WhatsApp');

  const phone = digits.length === 10 || digits.length === 11
    ? BRAZIL_COUNTRY_CODE + digits
    : digits;
  const text = String(message || '').trim();

  return text
    ? `${WHATSAPP_BASE_URL}/${phone}?text=${encodeURIComponent(text)}`
    : `${WHATSAPP_BASE_URL}/${phone}`;
}
