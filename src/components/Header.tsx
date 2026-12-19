import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { BUSINESS, DEFAULT_WHATSAPP_MESSAGE, buildWhatsAppUrl } from '../data/siteData';
import { trackWhatsAppClick } from '../utils/analytics';

interface HeaderProps {
  onNavigate: (path: string, sectionId?: string) => void;
}

const NAV_LINKS = [
  { label: 'About', sectionId: 'about', href: '/#about' },
  { label: 'Rooms', sectionId: 'accommodations', href: '/#accommodations' },
  { label: 'Rules', sectionId: 'rules', href: '/#rules' },
  { label: 'FAQ', sectionId: 'faq', href: '/#faq' },
];

export function Header({ onNavigate }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleLinkClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    path: string,
    sectionId?: string
  ) => {
    event.preventDefault();
    setMenuOpen(false);
    onNavigate(path, sectionId);
  };

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-[#123B2E]/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 h-18 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Logo */}
        <a
          href="/"
          onClick={(e) => handleLinkClick(e, '/')}
          className="whitespace-nowrap shrink-0 focus-visible:outline-offset-4"
          aria-label="Ganesha Sadan home"
        >
          <BrandLogo variant="light" />
        </a>

        {/* Zone 2: Desktop Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-8 text-sm font-medium text-[#183028]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleLinkClick(e, '/', link.sectionId)}
              className="relative py-1 whitespace-nowrap shrink-0 hover:text-[#123B2E] transition-colors after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:w-0 after:bg-[#C7A665] after:transition-all after:duration-200 hover:after:w-full"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Primary Action on Desktop + Hamburger Menu on Mobile */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="/#enquiry-form"
            onClick={(e) => handleLinkClick(e, '/', 'enquiry-form')}
            className="hidden md:inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium text-white bg-[#123B2E] hover:bg-[#0D2F24] rounded-md transition-colors whitespace-nowrap shrink-0"
          >
            Enquire Now
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-md border border-[#123B2E]/15 text-[#123B2E] hover:bg-[#F8F5EC] transition-colors shrink-0"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Hamburger Menu Panel */}
      {menuOpen && (
        <div
          id="mobile-navigation-drawer"
          className="md:hidden bg-white border-t border-[#123B2E]/10 shadow-lg"
        >
          <nav
            aria-label="Mobile navigation"
            className="max-w-7xl mx-auto px-5 py-5 flex flex-col gap-1"
          >
            <a
              href="/"
              onClick={(e) => handleLinkClick(e, '/')}
              className="py-3 px-2 text-base font-medium text-[#183028] border-b border-[#123B2E]/8 hover:text-[#123B2E]"
            >
              Home
            </a>
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleLinkClick(e, '/', link.sectionId)}
                className="py-3 px-2 text-base font-medium text-[#183028] border-b border-[#123B2E]/8 hover:text-[#123B2E]"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-4 flex flex-col gap-3">
              <a
                href="/#enquiry-form"
                onClick={(e) => handleLinkClick(e, '/', 'enquiry-form')}
                className="w-full inline-flex items-center justify-center py-3 px-5 text-sm font-semibold text-[#0D2F24] bg-[#C7A665] hover:bg-[#B89552] rounded-md transition-colors"
              >
                Enquire About Rooms
              </a>
              <a
                href={buildWhatsAppUrl(DEFAULT_WHATSAPP_MESSAGE)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  trackWhatsAppClick('header_mobile_menu');
                  setMenuOpen(false);
                }}
                className="w-full inline-flex items-center justify-center py-3 px-5 text-sm font-medium text-white bg-[#123B2E] hover:bg-[#0D2F24] rounded-md transition-colors"
              >
                WhatsApp: {BUSINESS.phoneDisplay}
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
