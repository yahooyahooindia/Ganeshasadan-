import { useState } from 'react';
import { ArrowLeft, ArrowRight, BedDouble, Check, ChevronRight, Phone, Plus } from 'lucide-react';
import {
  BUSINESS,
  ROOMS,
  buildWhatsAppUrl,
  type RoomCategory,
} from '../data/siteData';
import { trackContactCallClick, trackWhatsAppClick } from '../utils/analytics';
import { RoomEnquiryForm } from './RoomEnquiryForm';
import { WhatsAppIcon } from './WhatsAppIcon';

interface RoomDetailPageProps {
  room: RoomCategory;
  onNavigate: (path: string, sectionId?: string) => void;
}

export function RoomDetailPage({ room, onNavigate }: RoomDetailPageProps) {
  const [imageFailed, setImageFailed] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [selectedRoom, setSelectedRoom] = useState<string>(room.name);

  const otherRooms = ROOMS.filter((item) => item.slug !== room.slug);
  const roomWhatsAppUrl = buildWhatsAppUrl(
    `Namaste Ganesha Sadan, I would like to enquire about availability and tariff details for the ${room.name} (${room.number}).`
  );

  return (
    <div className="bg-[#F8F5EC]">
      {/* Dark Forest Green Breadcrumb + Room Hero */}
      <section className="hero-surface text-white border-b border-[#C7A665]/25">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-12 sm:py-16">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-[#F8F5EC]/78 mb-6"
          >
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
              className="hover:text-[#C7A665] transition-colors"
            >
              Home
            </a>
            <ChevronRight className="w-3.5 h-3.5 text-[#C7A665]/70" aria-hidden="true" />
            <a
              href="/#accommodations"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/', 'accommodations');
              }}
              className="hover:text-[#C7A665] transition-colors"
            >
              Accommodations
            </a>
            <ChevronRight className="w-3.5 h-3.5 text-[#C7A665]/70" aria-hidden="true" />
            <span className="text-[#C7A665] font-medium" aria-current="page">
              {room.name}
            </span>
          </nav>

          <div className="max-w-3xl space-y-4">
            <p className="text-xs sm:text-sm font-medium tracking-[0.18em] text-[#C7A665] tabular-nums">
              Room {room.number} · {room.capacityMeta}
            </p>
            <h1 className="font-display font-semibold text-white leading-[1.08] text-[clamp(2.15rem,4.2vw,3.45rem)] [text-wrap:balance]">
              {room.pageHeading}
            </h1>
            <p className="text-base sm:text-lg text-[#F8F5EC]/86 leading-relaxed max-w-2xl">
              {room.description}
            </p>

            <div className="pt-2 flex flex-col sm:flex-row sm:items-center gap-3.5">
              <a
                href={roomWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackWhatsAppClick('room_detail_hero', room.name)}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-sm font-semibold text-[#0D2F24] bg-[#C7A665] hover:bg-[#B89552] rounded-md transition-colors whitespace-nowrap shrink-0"
              >
                <WhatsAppIcon className="w-5 h-5" />
                <span>Enquire on WhatsApp</span>
              </a>

              <a
                href={BUSINESS.phoneHref}
                onClick={() => trackContactCallClick(`room_detail_${room.slug}`)}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-medium text-white border border-white/25 hover:border-[#C7A665]/70 hover:bg-white/10 rounded-md transition-colors whitespace-nowrap shrink-0 tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#C7A665]" aria-hidden="true" />
                <span>Call {BUSINESS.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Main Room Details + Embedded Enquiry Form */}
      <section className="py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Column: Photo, Overview, Facilities, Best Suited For */}
            <div className="lg:col-span-7 space-y-10">
              <div className="aspect-[4/3] rounded-xl overflow-hidden bg-[#123B2E] border border-[#C7A665]/30 shadow-md shadow-[#123B2E]/10">
                {!imageFailed ? (
                  <img
                    src={room.image}
                    alt={room.imageAlt}
                    referrerPolicy="no-referrer"
                    onError={() => setImageFailed(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#123B2E] to-[#0D2F24] text-white">
                    <BedDouble className="w-12 h-12 text-[#C7A665] mb-3" />
                    <p className="font-display text-2xl font-semibold">{room.name}</p>
                    <p className="mt-1 text-sm text-[#F8F5EC]/75">Ganesha Sadan</p>
                  </div>
                )}
              </div>

              <div className="space-y-4">
                <h2 className="font-display text-3xl font-semibold text-[#123B2E]">
                  About the {room.name}
                </h2>
                {room.overviewParagraphs.map((paragraph, index) => (
                  <p
                    key={index}
                    className="text-[15px] sm:text-base text-[#4A5F57] leading-relaxed"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>

              <div className="bg-white rounded-xl border border-[#123B2E]/10 p-6 sm:p-8 space-y-6">
                <div>
                  <h2 className="font-display text-2xl font-semibold text-[#123B2E]">
                    Included Facilities &amp; Comforts
                  </h2>
                  <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-[#183028]">
                    {room.facilities.map((facility) => (
                      <li key={facility} className="flex items-start gap-2.5">
                        <Check
                          className="w-4 h-4 text-[#C7A665] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{facility}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-5 border-t border-[#123B2E]/10">
                  <h3 className="text-sm font-semibold text-[#123B2E] tracking-wide">
                    Best Suited For
                  </h3>
                  <p className="mt-2 text-sm text-[#4A5F57]">
                    {room.idealFor.join(' · ')}
                  </p>
                </div>
              </div>

              {/* Room-Specific FAQs */}
              <div className="pt-2">
                <h2 className="font-display text-3xl font-semibold text-[#123B2E]">
                  {room.name} FAQs
                </h2>
                <div className="mt-6 border-t border-[#123B2E]/12 divide-y divide-[#123B2E]/12">
                  {room.faqs.map((faq, index) => {
                    const isOpen = openFaqIndex === index;
                    const panelId = `room-faq-panel-${room.slug}-${index}`;
                    const buttonId = `room-faq-btn-${room.slug}-${index}`;

                    return (
                      <div key={faq.question}>
                        <h3>
                          <button
                            id={buttonId}
                            type="button"
                            aria-expanded={isOpen}
                            aria-controls={panelId}
                            onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                            className="w-full py-4.5 flex items-start justify-between gap-4 text-left group cursor-pointer"
                          >
                            <span className="text-[15px] sm:text-base font-medium text-[#123B2E] group-hover:text-[#0D2F24]">
                              {faq.question}
                            </span>
                            <span
                              aria-hidden="true"
                              className="mt-0.5 inline-flex items-center justify-center w-7 h-7 rounded-md border border-[#123B2E]/15 text-[#123B2E] shrink-0"
                            >
                              <Plus
                                className={`w-4 h-4 transition-transform duration-200 ${
                                  isOpen ? 'rotate-45' : 'rotate-0'
                                }`}
                              />
                            </span>
                          </button>
                        </h3>
                        <div
                          id={panelId}
                          role="region"
                          aria-labelledby={buttonId}
                          data-open={isOpen}
                          className="faq-panel"
                        >
                          <div className="faq-panel-inner">
                            <p className="pb-4 pr-8 text-sm sm:text-[15px] text-[#4A5F57] leading-relaxed">
                              {faq.answer}
                            </p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right Column: Sticky Direct Enquiry Form */}
            <div className="lg:col-span-5 lg:sticky lg:top-24">
              <RoomEnquiryForm
                selectedRoom={selectedRoom}
                onRoomChange={setSelectedRoom}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Internal Linking Section: Explore Other Room Categories */}
      <section className="bg-white border-t border-[#123B2E]/10 py-14 sm:py-18">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold tracking-[0.18em] text-[#9A7A3A]">
                More Accommodations
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold text-[#123B2E]">
                Explore Other Rooms at Ganesha Sadan
              </h2>
            </div>

            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/', 'accommodations');
              }}
              className="inline-flex items-center gap-2 text-sm font-medium text-[#123B2E] hover:text-[#9A7A3A] transition-colors whitespace-nowrap shrink-0"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Back to All Rooms</span>
            </a>
          </div>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {otherRooms.map((item) => (
              <a
                key={item.slug}
                href={`/rooms/${item.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(`/rooms/${item.slug}`);
                }}
                className="group bg-[#F8F5EC]/60 hover:bg-[#F8F5EC] rounded-xl border border-[#123B2E]/10 hover:border-[#C7A665]/70 p-5 flex flex-col transition-colors"
              >
                <div className="flex items-baseline justify-between gap-3">
                  <span className="font-display text-2xl font-semibold text-[#C7A665] tabular-nums">
                    {item.number}
                  </span>
                  <span className="text-xs text-[#4A5F57]">{item.capacityMeta}</span>
                </div>
                <h3 className="mt-2 font-display text-xl font-semibold text-[#123B2E] group-hover:text-[#0D2F24]">
                  {item.name}
                </h3>
                <p className="mt-1.5 text-xs sm:text-sm text-[#4A5F57] line-clamp-2">
                  {item.description}
                </p>
                <span className="mt-auto pt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#123B2E] group-hover:text-[#9A7A3A]">
                  <span>View Room Details</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
