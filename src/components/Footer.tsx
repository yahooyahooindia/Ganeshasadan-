import { Globe, Phone } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import {
  BUSINESS,
  DEFAULT_WHATSAPP_MESSAGE,
  ROOMS,
  buildWhatsAppUrl,
} from '../data/siteData';
import { trackContactCallClick, trackWhatsAppClick } from '../utils/analytics';
import { WhatsAppIcon } from './WhatsAppIcon';

interface FooterProps {
  onNavigate: (path: string, sectionId?: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const handleNavClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    path: string,
    sectionId?: string
  ) => {
    event.preventDefault();
    onNavigate(path, sectionId);
  };

  return (
    <footer className="bg-[#0D2F24] text-white border-t border-[#C7A665]/30">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 pt-14 pb-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Brand Column */}
          <div className="sm:col-span-2 lg:col-span-1">
            <a
              href="/"
              onClick={(e) => handleNavClick(e, '/')}
              aria-label="Ganesha Sadan home"
              className="inline-block"
            >
              <BrandLogo variant="dark" showTagline />
            </a>
            <p className="mt-4 text-sm text-[#F8F5EC]/78 leading-relaxed max-w-xs">
              A peaceful, family-focused residence offering clean rooms and warm direct
              hospitality for families, pilgrims, and group stays.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display text-lg font-semibold text-[#C7A665] tracking-wide">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#F8F5EC]/82">
              <li>
                <a
                  href="/"
                  onClick={(e) => handleNavClick(e, '/')}
                  className="hover:text-[#C7A665] transition-colors"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="/#about"
                  onClick={(e) => handleNavClick(e, '/', 'about')}
                  className="hover:text-[#C7A665] transition-colors"
                >
                  About Us
                </a>
              </li>
              <li>
                <a
                  href="/#rules"
                  onClick={(e) => handleNavClick(e, '/', 'rules')}
                  className="hover:text-[#C7A665] transition-colors"
                >
                  Rules &amp; Regulations
                </a>
              </li>
              <li>
                <a
                  href="/#faq"
                  onClick={(e) => handleNavClick(e, '/', 'faq')}
                  className="hover:text-[#C7A665] transition-colors"
                >
                  Frequently Asked Questions
                </a>
              </li>
            </ul>
          </div>

          {/* Room Pages (SEO Internal Links) */}
          <div>
            <h3 className="font-display text-lg font-semibold text-[#C7A665] tracking-wide">
              Accommodations
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#F8F5EC]/82">
              {ROOMS.map((room) => (
                <li key={room.slug}>
                  <a
                    href={`/rooms/${room.slug}`}
                    onClick={(e) => handleNavClick(e, `/rooms/${room.slug}`)}
                    className="hover:text-[#C7A665] transition-colors"
                  >
                    {room.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Get In Touch */}
          <div>
            <h3 className="font-display text-lg font-semibold text-[#C7A665] tracking-wide">
              Get In Touch
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-[#F8F5EC]/85">
              <li>
                <a
                  href={BUSINESS.phoneHref}
                  onClick={() => trackContactCallClick('footer')}
                  className="inline-flex items-center gap-2.5 hover:text-[#C7A665] transition-colors tabular-nums"
                >
                  <Phone className="w-4 h-4 text-[#C7A665] shrink-0" aria-hidden="true" />
                  <span>{BUSINESS.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={buildWhatsAppUrl(DEFAULT_WHATSAPP_MESSAGE)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackWhatsAppClick('footer')}
                  className="inline-flex items-center gap-2.5 hover:text-[#C7A665] transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4 text-[#C7A665] shrink-0" />
                  <span>Chat on WhatsApp</span>
                </a>
              </li>
              <li>
                <a
                  href={BUSINESS.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 hover:text-[#C7A665] transition-colors"
                >
                  <Globe className="w-4 h-4 text-[#C7A665] shrink-0" aria-hidden="true" />
                  <span>{BUSINESS.website}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Divider */}
        <div className="mt-12 pt-6 border-t border-white/12 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#F8F5EC]/68">
          <p>
            &copy; {BUSINESS.copyrightYear} {BUSINESS.displayName}. All rights reserved.
          </p>
          <p>{BUSINESS.website}</p>
        </div>
      </div>
    </footer>
  );
}
