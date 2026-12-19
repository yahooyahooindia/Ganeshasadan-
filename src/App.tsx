import { useCallback, useEffect, useState } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { AccommodationSection } from './components/AccommodationSection';
import { BookingStepsSection } from './components/BookingStepsSection';
import { BookingBanner } from './components/BookingBanner';
import { RulesSection } from './components/RulesSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { RoomDetailPage } from './components/RoomDetailPage';
import { ROOMS } from './data/siteData';
import { initAnalytics, trackPageView } from './utils/analytics';
import { HOMEPAGE_SEO, applyHomepageSeo, applyRoomSeo } from './utils/seo';

function normalizePath(rawPath: string): string {
  if (!rawPath || rawPath === '/') {
    return '/';
  }
  return rawPath.replace(/\/+$/, '') || '/';
}

function getRoomFromPath(path: string) {
  const match = path.match(/^\/rooms\/([^/]+)$/);
  if (!match) {
    return undefined;
  }
  return ROOMS.find((room) => room.slug === match[1]);
}

export default function App() {
  const [pathname, setPathname] = useState<string>(() =>
    typeof window !== 'undefined' ? normalizePath(window.location.pathname) : '/'
  );
  const [selectedRoom, setSelectedRoom] = useState<string>('');

  const activeRoom = getRoomFromPath(pathname);

  useEffect(() => {
    initAnalytics();
  }, []);

  useEffect(() => {
    const handlePopState = () => {
      setPathname(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    if (activeRoom) {
      applyRoomSeo(activeRoom);
      trackPageView(`/rooms/${activeRoom.slug}`, activeRoom.seoTitle);
    } else {
      applyHomepageSeo();
      trackPageView('/', HOMEPAGE_SEO.title);
    }
  }, [activeRoom, pathname]);

  const navigate = useCallback((path: string, sectionId?: string) => {
    const cleanPath = normalizePath(path);
    const currentPath = normalizePath(window.location.pathname);

    if (cleanPath !== currentPath) {
      window.history.pushState({}, '', cleanPath);
      setPathname(cleanPath);
    }

    if (sectionId) {
      window.setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, cleanPath !== currentPath ? 60 : 0);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const handleSelectRoomForEnquiry = (roomName: string) => {
    setSelectedRoom(roomName);
    const formEl = document.getElementById('enquiry-form');
    if (formEl) {
      formEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
      const nameInput = document.getElementById('fullName');
      window.setTimeout(() => {
        nameInput?.focus({ preventScroll: true });
      }, 450);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F5EC] text-[#183028]">
      <Header onNavigate={navigate} />
      <main>
        {activeRoom ? (
          <RoomDetailPage
            key={activeRoom.slug}
            room={activeRoom}
            onNavigate={navigate}
          />
        ) : (
          <>
            <HeroSection selectedRoom={selectedRoom} onRoomChange={setSelectedRoom} />
            <AboutSection />
            <AccommodationSection
              onSelectRoomForEnquiry={handleSelectRoomForEnquiry}
              onNavigate={navigate}
            />
            <BookingStepsSection onNavigate={navigate} />
            <BookingBanner />
            <RulesSection />
            <FaqSection />
          </>
        )}
      </main>
      <Footer onNavigate={navigate} />
      <FloatingWhatsApp />
    </div>
  );
}
