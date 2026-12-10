import { MessageCircle } from 'lucide-react';
import { WHATSAPP_INQUIRY_TEMPLATES, buildWhatsAppUrl } from '../data/passportData';

export function WhatsAppFloat() {
  const defaultTemplate = WHATSAPP_INQUIRY_TEMPLATES[0];

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-30">
      <a
        href={buildWhatsAppUrl(defaultTemplate.message)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contact M V Passport Services on WhatsApp Business"
        className="inline-flex items-center gap-2.5 min-h-[44px] px-4 py-2.5 text-sm font-semibold text-[#FAF9F6] bg-[#0F1E36] hover:bg-[#182D4F] border border-white/15 rounded-lg shadow-lg transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F1E36]"
      >
        <MessageCircle className="w-4 h-4 text-[#F59E0B] shrink-0" />
        <span>WhatsApp Business</span>
      </a>
    </div>
  );
}
