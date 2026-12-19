import { Phone } from 'lucide-react';
import { BUSINESS, DEFAULT_WHATSAPP_MESSAGE, buildWhatsAppUrl } from '../data/siteData';
import { trackContactCallClick, trackWhatsAppClick } from '../utils/analytics';
import { RoomEnquiryForm } from './RoomEnquiryForm';
import { WhatsAppIcon } from './WhatsAppIcon';

interface HeroSectionProps {
  selectedRoom: string;
  onRoomChange: (room: string) => void;
}

export function HeroSection({ selectedRoom, onRoomChange }: HeroSectionProps) {
  return (
    <section
      id="top"
      className="hero-surface relative text-white border-b border-[#C7A665]/25"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-14 sm:py-16 lg:py-22">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Exact SEO H1, welcome text, CTAs */}
          <div className="lg:col-span-7 space-y-6">
            <p className="text-xs sm:text-sm font-medium tracking-[0.18em] text-[#C7A665]">
              Comfortable Accommodation for Families, Pilgrims &amp; Group Travellers
            </p>

            <h1 className="font-display font-semibold text-white leading-[1.08] tracking-[-0.01em] text-[clamp(2.3rem,4.35vw,3.85rem)] [text-wrap:balance]">
              Welcome to Ganesha Sadan –{' '}
              <span className="text-[#C7A665]">A Welcoming Stay</span>
            </h1>

            <p className="max-w-xl text-base sm:text-lg text-[#F8F5EC]/88 leading-relaxed">
              Looking for room booking, family accommodation, a guest house stay, or group
              accommodation? Ganesha Sadan offers multiple room categories to meet
              different guest requirements. Contact us directly to enquire about room
              availability, booking details, and room tariffs.
            </p>

            <div className="pt-2 flex flex-col sm:flex-row sm:items-center gap-3.5">
              <a
                href="#accommodations"
                className="inline-flex items-center justify-center px-7 py-3.5 text-sm font-semibold text-[#0D2F24] bg-[#C7A665] hover:bg-[#B89552] rounded-md transition-colors whitespace-nowrap shrink-0"
              >
                Enquire Today
              </a>

              <a
                href={buildWhatsAppUrl(DEFAULT_WHATSAPP_MESSAGE)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackWhatsAppClick('hero_primary')}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-sm font-medium text-white border border-[#C7A665]/60 hover:bg-white/10 rounded-md transition-colors whitespace-nowrap shrink-0"
              >
                <WhatsAppIcon className="w-4 h-4 text-[#C7A665]" />
                <span>WhatsApp Us</span>
              </a>
            </div>

            {/* Quiet direct contact details separated by hairline divider */}
            <div className="pt-6 mt-4 border-t border-white/15 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm text-[#F8F5EC]/80">
              <a
                href={BUSINESS.phoneHref}
                onClick={() => trackContactCallClick('hero')}
                className="inline-flex items-center gap-2 hover:text-[#C7A665] transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#C7A665]" aria-hidden="true" />
                <span>{BUSINESS.phoneDisplay}</span>
              </a>
              <span className="hidden sm:inline text-[#C7A665]/40" aria-hidden="true">
                |
              </span>
              <span>Direct Room Booking Enquiry · No Online Payment Fees</span>
            </div>
          </div>

          {/* Right: Room Enquiry Form (stacks directly below heading on mobile) */}
          <div className="lg:col-span-5">
            <RoomEnquiryForm selectedRoom={selectedRoom} onRoomChange={onRoomChange} />
          </div>
        </div>
      </div>
    </section>
  );
}
