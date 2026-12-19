import { ArrowRight, Check } from 'lucide-react';
import {
  BOOKING_STEPS,
  BUSINESS,
  DEFAULT_WHATSAPP_MESSAGE,
  STAY_HIGHLIGHTS,
  WHY_ENQUIRE_POINTS,
  buildWhatsAppUrl,
} from '../data/siteData';
import { trackWhatsAppClick } from '../utils/analytics';
import { WhatsAppIcon } from './WhatsAppIcon';

interface BookingStepsSectionProps {
  onNavigate: (path: string, sectionId?: string) => void;
}

export function BookingStepsSection({ onNavigate }: BookingStepsSectionProps) {
  return (
    <section
      id="how-to-book"
      className="bg-white py-16 sm:py-22 lg:py-24 border-t border-[#123B2E]/8 scroll-mt-18"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 space-y-18">
        {/* Online Room Booking Steps */}
        <div>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-[0.18em] text-[#9A7A3A]">
                Simple Booking Process
              </p>
              <h2 className="mt-2.5 font-display font-semibold text-[#123B2E] text-[clamp(2rem,3.4vw,3rem)] leading-[1.12] [text-wrap:balance]">
                Online Room Booking at Ganesha Sadan
              </h2>
              <p className="mt-3 text-[15px] sm:text-base text-[#4A5F57] leading-relaxed">
                Planning your stay at Ganesha Sadan is simple. Follow these six steps to
                confirm availability, tariff, and booking terms directly with our team.
              </p>
            </div>

            <a
              href={buildWhatsAppUrl(DEFAULT_WHATSAPP_MESSAGE)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackWhatsAppClick('booking_steps')}
              className="inline-flex items-center justify-center gap-2.5 px-6 py-3 text-sm font-semibold text-white bg-[#123B2E] hover:bg-[#0D2F24] rounded-md transition-colors whitespace-nowrap shrink-0 tabular-nums"
            >
              <WhatsAppIcon className="w-4 h-4 text-[#C7A665]" />
              <span>WhatsApp: {BUSINESS.phoneDisplay}</span>
            </a>
          </div>

          <ol className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {BOOKING_STEPS.map((step) => (
              <li
                key={step.number}
                className="bg-[#F8F5EC] rounded-xl border border-[#123B2E]/10 p-6 flex flex-col"
              >
                <span className="font-display text-3xl font-semibold text-[#C7A665] leading-none tabular-nums">
                  {step.number}
                </span>
                <h3 className="mt-3 font-display text-xl font-semibold text-[#123B2E]">
                  {step.title}
                </h3>
                <p className="mt-1.5 text-sm text-[#4A5F57] leading-relaxed">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        </div>

        {/* Family, Pilgrim & Group Accommodation Cards */}
        <div className="pt-14 border-t border-[#123B2E]/10">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {STAY_HIGHLIGHTS.map((item) => (
              <article
                key={item.id}
                className="bg-[#F8F5EC]/70 rounded-xl border border-[#123B2E]/10 p-6 sm:p-7 flex flex-col"
              >
                <h3 className="font-display text-2xl font-semibold text-[#123B2E] leading-snug">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm text-[#4A5F57] leading-relaxed">
                  {item.description}
                </p>
                <p className="mt-3 text-sm font-medium text-[#183028] leading-relaxed">
                  {item.ctaText}
                </p>
                <a
                  href={item.roomLink}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(item.roomLink);
                  }}
                  className="mt-auto pt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#123B2E] hover:text-[#9A7A3A] transition-colors"
                >
                  <span>{item.roomLinkLabel}</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </article>
            ))}
          </div>
        </div>

        {/* Why Enquire With Ganesha Sadan */}
        <div className="pt-14 border-t border-[#123B2E]/10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-4">
              <p className="text-xs font-semibold tracking-[0.18em] text-[#9A7A3A]">
                Direct Hospitality
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold text-[#123B2E] leading-tight">
                Why Enquire With Ganesha Sadan?
              </h2>
            </div>

            <ul className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3.5 text-[15px] text-[#183028]">
              {WHY_ENQUIRE_POINTS.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-3 py-2 border-b border-[#123B2E]/8"
                >
                  <Check
                    className="w-4 h-4 text-[#C7A665] shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
