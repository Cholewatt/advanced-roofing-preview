import React, { useCallback, useEffect, useState } from 'react';
import { PageId, SITE } from './data/site';
import { Footer, Header } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { ServicesPage } from './pages/ServicesPage';
import { DronePage } from './pages/DronePage';
import { ReviewsPage } from './pages/ReviewsPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';

const PAGE_TITLES: Record<PageId, string> = {
  home: `${SITE.businessName} — Woking & Guildford`,
  services: `Services | ${SITE.businessName}`,
  drone: `Free Drone Inspections | ${SITE.businessName}`,
  reviews: `Checkatrade Reviews (10/10 · 132 Reviews) | ${SITE.businessName}`,
  about: `About Robert Strudwick | ${SITE.businessName}`,
  contact: `Contact | ${SITE.businessName}`,
};

function parseHashPage(): PageId {
  if (typeof window === 'undefined') return 'home';
  const raw = window.location.hash.replace(/^#\/?/, '').toLowerCase();
  const valid: PageId[] = [
    'home',
    'services',
    'drone',
    'reviews',
    'about',
    'contact',
  ];
  return valid.includes(raw as PageId) ? (raw as PageId) : 'home';
}

export default function App() {
  const [activePage, setActivePage] = useState<PageId>(() => parseHashPage());
  const [preselectedService, setPreselectedService] = useState<string | undefined>(
    undefined
  );

  const navigate = useCallback((page: PageId, service?: string) => {
    setPreselectedService(service);
    setActivePage(page);
    if (typeof window !== 'undefined') {
      const targetHash = page === 'home' ? '#/' : `#/${page}`;
      if (window.location.hash !== targetHash) {
        window.history.pushState(null, '', targetHash);
      }
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  useEffect(() => {
    document.title = PAGE_TITLES[activePage];
  }, [activePage]);

  useEffect(() => {
    const onPopOrHash = () => {
      const next = parseHashPage();
      setActivePage(next);
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onPopOrHash);
    window.addEventListener('popstate', onPopOrHash);
    return () => {
      window.removeEventListener('hashchange', onPopOrHash);
      window.removeEventListener('popstate', onPopOrHash);
    };
  }, []);

  return (
    <div className="min-h-screen w-full max-w-full flex flex-col bg-[#F4F3EF] text-[#141B22]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:bg-[#111820] focus:text-white focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold"
      >
        Skip to main content
      </a>

      <Header activePage={activePage} onNavigate={(page) => navigate(page)} />

      <main id="main-content" className="flex-1 w-full max-w-full min-w-0" key={activePage}>
        {activePage === 'home' && <HomePage onNavigate={navigate} />}
        {activePage === 'services' && <ServicesPage onNavigate={navigate} />}
        {activePage === 'drone' && <DronePage onNavigate={navigate} />}
        {activePage === 'reviews' && <ReviewsPage onNavigate={navigate} />}
        {activePage === 'about' && <AboutPage onNavigate={navigate} />}
        {activePage === 'contact' && (
          <ContactPage
            onNavigate={navigate}
            preselectedService={preselectedService}
          />
        )}
      </main>

      <Footer activePage={activePage} onNavigate={(page) => navigate(page)} />
    </div>
  );
}
