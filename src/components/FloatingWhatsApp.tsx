import { DEFAULT_WHATSAPP_MESSAGE, buildWhatsAppUrl } from '../data/siteData';
import { trackWhatsAppClick } from '../utils/analytics';
import { WhatsAppIcon } from './WhatsAppIcon';

export function FloatingWhatsApp() {
  return (
    <a
      href={buildWhatsAppUrl(DEFAULT_WHATSAPP_MESSAGE)}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackWhatsAppClick('floating_button')}
      aria-label="Enquire with Ganesha Sadan on WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center justify-center w-14 h-14 rounded-full bg-[#25D366] hover:bg-[#1FB858] text-white shadow-lg shadow-black/25 transition-transform duration-150 hover:scale-105"
    >
      <WhatsAppIcon className="w-7 h-7" />
    </a>
  );
}
