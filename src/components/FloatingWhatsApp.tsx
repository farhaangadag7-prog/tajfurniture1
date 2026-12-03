import { MessageCircle } from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';
import { buildWhatsAppUrl } from '../utils/furniture';

export function FloatingWhatsApp() {
  const whatsappHref = buildWhatsAppUrl(
    BUSINESS_INFO.phoneDigits,
    'Hello Taj Furniture, I would like to enquire about furniture or book a workshop visit.'
  );

  return (
    <a
      href={whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Taj Furniture on WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 h-12 px-4 sm:px-5 rounded-full bg-[#1B4332] text-white text-xs sm:text-sm font-semibold shadow-lg border border-[#2D6A4F] hover:bg-[#143326] transition-transform duration-150 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332]"
    >
      <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
      <span className="whitespace-nowrap">WhatsApp</span>
    </a>
  );
}
