import { Phone } from 'lucide-react';
import { BUSINESS, DEFAULT_WHATSAPP_MESSAGE, buildWhatsAppUrl } from '../data/siteData';
import { trackContactCallClick, trackWhatsAppClick } from '../utils/analytics';
import { WhatsAppIcon } from './WhatsAppIcon';

export function BookingBanner() {
  return (
    <section
      aria-label="Direct booking enquiry"
      className="bg-[#0D2F24] text-white border-y border-[#C7A665]/30 py-14 sm:py-16"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.18em] text-[#C7A665]">
              Contact {BUSINESS.name} · {BUSINESS.tagline}
            </p>
            <h2 className="mt-2 font-display font-semibold text-white text-[clamp(1.85rem,3.2vw,2.75rem)] leading-[1.15] [text-wrap:balance]">
              Plan Your Stay Today!
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-[#F8F5EC]/82 leading-relaxed">
              Looking for room accommodation, family stay, pilgrim accommodation, or group
              booking? Contact Ganesha Sadan to enquire about available rooms, booking
              details, and tariffs.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 shrink-0">
            <a
              href={buildWhatsAppUrl(DEFAULT_WHATSAPP_MESSAGE)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackWhatsAppClick('booking_banner')}
              className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-sm font-semibold text-[#0D2F24] bg-[#C7A665] hover:bg-[#B89552] rounded-md transition-colors whitespace-nowrap shrink-0"
            >
              <WhatsAppIcon className="w-5 h-5" />
              <span>Send Your Room Enquiry Today</span>
            </a>

            <a
              href={BUSINESS.phoneHref}
              onClick={() => trackContactCallClick('booking_banner')}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-medium text-white border border-white/25 hover:border-[#C7A665]/70 hover:bg-white/8 rounded-md transition-colors whitespace-nowrap shrink-0 tabular-nums"
            >
              <Phone className="w-4 h-4 text-[#C7A665]" aria-hidden="true" />
              <span>{BUSINESS.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
