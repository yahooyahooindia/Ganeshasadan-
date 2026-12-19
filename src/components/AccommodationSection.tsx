import { useState } from 'react';
import { BedDouble, Check, ArrowRight } from 'lucide-react';
import { GALLERY_SPACES, ROOMS, buildWhatsAppUrl } from '../data/siteData';
import { trackWhatsAppClick } from '../utils/analytics';
import { WhatsAppIcon } from './WhatsAppIcon';

interface AccommodationSectionProps {
  onSelectRoomForEnquiry: (roomName: string) => void;
  onNavigate: (path: string, sectionId?: string) => void;
}

function SpaceCard({
  title,
  caption,
  image,
  alt,
}: {
  title: string;
  caption: string;
  image: string;
  alt: string;
}) {
  const [failed, setFailed] = useState(false);

  return (
    <figure className="group">
      <div className="aspect-[4/3] rounded-lg overflow-hidden bg-[#123B2E] border border-[#123B2E]/10">
        {!failed ? (
          <img
            src={image}
            alt={alt}
            referrerPolicy="no-referrer"
            loading="lazy"
            decoding="async"
            onError={() => setFailed(true)}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center bg-gradient-to-br from-[#123B2E] to-[#0D2F24] text-white">
            <BedDouble className="w-7 h-7 text-[#C7A665] mb-1.5" />
            <span className="text-xs text-[#F8F5EC]/80">{title}</span>
          </div>
        )}
      </div>
      <figcaption className="mt-2.5">
        <p className="text-sm font-semibold text-[#123B2E]">{title}</p>
        <p className="text-xs text-[#4A5F57] mt-0.5">{caption}</p>
      </figcaption>
    </figure>
  );
}

export function AccommodationSection({
  onSelectRoomForEnquiry,
  onNavigate,
}: AccommodationSectionProps) {
  return (
    <section
      id="accommodations"
      className="bg-[#EFEADD]/70 py-16 sm:py-22 lg:py-24 border-t border-[#123B2E]/8 scroll-mt-18"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.18em] text-[#9A7A3A]">
            Accommodations
          </p>
          <h2 className="mt-2.5 font-display font-semibold text-[#123B2E] text-[clamp(2rem,3.6vw,3.15rem)] leading-[1.12] [text-wrap:balance]">
            Thoughtfully Maintained Rooms for Every Stay
          </h2>
          <p className="mt-3.5 text-[15px] sm:text-base text-[#4A5F57] leading-relaxed">
            Choose from six clean room categories tailored for solo pilgrims, couples,
            families, and group stays. Open any room page for full details or enquire
            directly on WhatsApp to confirm availability.
          </p>
        </div>

        {/* Spaces Visual Strip */}
        <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {GALLERY_SPACES.map((space) => (
            <SpaceCard
              key={space.id}
              title={space.title}
              caption={space.caption}
              image={space.image}
              alt={space.alt}
            />
          ))}
        </div>

        {/* Six Premium White Room Cards */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
          {ROOMS.map((room) => {
            const roomPath = `/rooms/${room.slug}`;
            const roomWhatsAppUrl = buildWhatsAppUrl(
              `Namaste Ganesha Sadan, I would like to enquire about availability and details for the ${room.name} (${room.number}).`
            );

            return (
              <article
                key={room.number}
                className="bg-white rounded-xl border border-[#123B2E]/10 hover:border-[#C7A665]/70 shadow-sm shadow-[#123B2E]/5 transition-colors p-6 sm:p-7 flex flex-col"
              >
                {/* Golden Numbering & Quiet Capacity Meta */}
                <div className="flex items-baseline justify-between gap-4 pb-4 border-b border-[#123B2E]/10">
                  <span className="font-display text-4xl font-semibold text-[#C7A665] leading-none tabular-nums">
                    {room.number}
                  </span>
                  <span className="text-xs font-medium text-[#4A5F57] text-right">
                    {room.capacityMeta}
                  </span>
                </div>

                {/* Green Room Heading (SEO internal link to room detail page) */}
                <h3 className="mt-5 font-display text-[26px] font-semibold text-[#123B2E] leading-tight">
                  <a
                    href={roomPath}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(roomPath);
                    }}
                    className="hover:text-[#9A7A3A] transition-colors"
                  >
                    {room.name}
                  </a>
                </h3>

                {/* Room Description */}
                <p className="mt-2.5 text-sm text-[#4A5F57] leading-relaxed">
                  {room.description}
                </p>
                <p className="mt-2 text-xs text-[#4A5F57]/90 leading-relaxed">
                  {room.secondaryCopy}
                </p>

                {/* Facilities List */}
                <ul className="mt-5 pt-4 border-t border-[#123B2E]/8 space-y-2.5 text-sm text-[#183028]">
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

                {/* Bottom-aligned Room Details Link & Enquiry Actions */}
                <div className="mt-auto pt-6 space-y-3">
                  <button
                    type="button"
                    onClick={() => onSelectRoomForEnquiry(room.name)}
                    className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 text-sm font-semibold text-white bg-[#123B2E] hover:bg-[#0D2F24] rounded-md transition-colors cursor-pointer"
                  >
                    <span>{room.ctaLabel}</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#C7A665]" aria-hidden="true" />
                  </button>

                  <div className="flex items-center justify-between gap-3 pt-1">
                    <a
                      href={roomPath}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(roomPath);
                      }}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#123B2E] hover:text-[#9A7A3A] transition-colors"
                    >
                      <span>View Room Details</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>

                    <a
                      href={roomWhatsAppUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => trackWhatsAppClick('room_card', room.name)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#123B2E] hover:text-[#9A7A3A] transition-colors whitespace-nowrap"
                    >
                      <WhatsAppIcon className="w-3.5 h-3.5 text-[#25D366]" />
                      <span>WhatsApp</span>
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
