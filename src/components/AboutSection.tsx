import { useState } from 'react';
import { Building2, Compass, MessageSquare, PhoneCall, Users } from 'lucide-react';
import { ABOUT_FEATURES, IMAGES, type AboutFeature } from '../data/siteData';

const ICON_MAP: Record<AboutFeature['icon'], typeof Users> = {
  users: Users,
  compass: Compass,
  messageSquare: MessageSquare,
  phoneCall: PhoneCall,
};

export function AboutSection() {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <section id="about" className="bg-[#F8F5EC] py-16 sm:py-22 lg:py-24 scroll-mt-18">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Left: Large property / building photograph */}
          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[300px] sm:min-h-[380px] lg:min-h-[460px] rounded-xl overflow-hidden bg-[#123B2E] border border-[#C7A665]/30 shadow-md shadow-[#123B2E]/10">
              {!imageFailed ? (
                <img
                  src={IMAGES.propertyExterior}
                  alt="Ganesha Sadan guest house exterior offering family, pilgrim, and group room accommodation"
                  referrerPolicy="no-referrer"
                  loading="eager"
                  decoding="async"
                  onError={() => setImageFailed(true)}
                  className="w-full h-full object-cover object-center"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#123B2E] to-[#0D2F24] text-white">
                  <Building2 className="w-12 h-12 text-[#C7A665] mb-3" />
                  <p className="font-display text-2xl font-semibold">Ganesha Sadan</p>
                  <p className="mt-1 text-sm text-[#F8F5EC]/75">A Welcoming Stay</p>
                </div>
              )}
            </div>
          </div>

          {/* Right: Heading, professional description, and 4 key features */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-xs font-semibold tracking-[0.18em] text-[#9A7A3A]">
              About Ganesha Sadan
            </p>

            <h2 className="mt-3 font-display font-semibold text-[#123B2E] text-[clamp(2rem,3.4vw,3rem)] leading-[1.12] [text-wrap:balance]">
              A Welcoming Stay for Families &amp; Pilgrims
            </h2>

            <p className="mt-5 text-[15px] sm:text-base text-[#4A5F57] leading-relaxed">
              Ganesha Sadan is a welcoming place to stay for families, pilgrims, devotees,
              and group travellers. We provide different accommodation options, including
              Standard Rooms, Deluxe AC Double Rooms, Premium Double Rooms, Family Suites,
              Group Stay Rooms, and 3-Bed Rooms.
            </p>

            <p className="mt-3.5 text-[15px] sm:text-base text-[#4A5F57] leading-relaxed">
              Whether you are planning a family visit, pilgrimage, group trip, or short
              stay, explore our room options and contact our team for booking enquiries.
              Our aim is to make your room enquiry and booking process simple and
              convenient.
            </p>

            {/* 4 Key Features in a balanced 2x2 grid */}
            <div className="mt-8 pt-8 border-t border-[#123B2E]/12 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {ABOUT_FEATURES.map((feature) => {
                const Icon = ICON_MAP[feature.icon];
                return (
                  <div key={feature.id} className="flex flex-col">
                    <div className="flex items-center gap-3">
                      <span className="inline-flex items-center justify-center w-9 h-9 rounded-md bg-white border border-[#C7A665]/40 text-[#123B2E] shrink-0">
                        <Icon className="w-4 h-4 text-[#9A7A3A]" aria-hidden="true" />
                      </span>
                      <h3 className="font-display text-xl font-semibold text-[#123B2E]">
                        {feature.title}
                      </h3>
                    </div>
                    <p className="mt-2.5 text-sm text-[#4A5F57] leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
