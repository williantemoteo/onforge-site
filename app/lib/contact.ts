export const WHATSAPP_NUMBER = '5579999772429';
export const INSTAGRAM_URL = 'https://www.instagram.com/onforge.dev/';
export function whatsappLink(message = 'Olá, OnForge! Gostaria de uma proposta para o meu negócio.') {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
