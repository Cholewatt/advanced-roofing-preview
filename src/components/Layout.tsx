import React, { useEffect, useState } from 'react';
import { Menu, X, Mail } from 'lucide-react';
import { NAV_ITEMS, PageId, SITE } from '../data/site';

interface HeaderProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
}

export function Header({ activePage, onNavigate }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleNav = (page: PageId) => {
    setMobileOpen(false);
    onNavigate(page);
  };

  return (
    <header className="sticky top-0 z-50 w-full max-w-full bg-[#111820]/96 backdrop-blur-sm border-b border-[#2D3C4D]">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 h-16 lg:h-[72px] flex items-center justify-between gap-3 sm:gap-6 lg:gap-8 min-w-0">
        {/* Zone 1: Single text element wordmark */}
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="font-display text-[15px] min-[390px]:text-base sm:text-lg font-bold tracking-tight text-[#FAF9F6] hover:text-[#E89B7F] transition-colors whitespace-nowrap min-w-0 truncate min-h-[44px] flex items-center text-left"
        >
          {SITE.businessName}
        </button>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-7"
        >
          {NAV_ITEMS.map((item) => {
            const active = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-current={active ? 'page' : undefined}
                onClick={() => handleNav(item.id)}
                className={`nav-underline text-sm font-medium transition-colors whitespace-nowrap shrink-0 py-2 min-h-[44px] ${
                  active
                    ? 'text-[#FAF9F6]'
                    : 'text-[#BCC6D1] hover:text-[#FAF9F6]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action + mobile menu toggle */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <a
            href={SITE.mailtoBase}
            className="hidden sm:inline-flex items-center gap-2 bg-[#B34E2E] hover:bg-[#9E4125] text-white font-display font-semibold text-sm px-4 py-2.5 transition-colors whitespace-nowrap shrink-0 min-h-[44px] btn-shine"
          >
            <Mail className="w-4 h-4" aria-hidden="true" />
            <span>Email Enquiry</span>
          </a>

          <button
            type="button"
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 min-w-[44px] min-h-[44px] text-[#FAF9F6] border border-[#344659] hover:border-[#CC6B49] transition-colors shrink-0"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="lg:hidden w-full max-w-full max-h-[calc(100dvh-4rem)] overflow-y-auto bg-[#141D26] border-t border-[#2D3C4D] px-4 sm:px-6 py-4"
        >
          <div className="flex items-center justify-between pb-3 mb-1 border-b border-[#253241]">
            <span className="text-[13px] font-mono text-[#AEB8C3]">
              Menu · 6 pages
            </span>
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-center gap-1.5 text-[13px] font-display font-semibold text-[#E5E8EC] hover:text-[#E89B7F] px-3 py-2 min-h-[44px] border border-[#2D3C4D]"
              aria-label="Close menu"
            >
              <X className="w-4 h-4" aria-hidden="true" />
              <span>Close</span>
            </button>
          </div>

          <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-[#253241]">
            {NAV_ITEMS.map((item) => {
              const active = activePage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-current={active ? 'page' : undefined}
                  onClick={() => handleNav(item.id)}
                  className={`py-3.5 px-1 text-left font-display text-base font-semibold transition-colors min-h-[50px] flex items-center justify-between gap-3 w-full ${
                    active ? 'text-[#E89B7F]' : 'text-[#E5E8EC] hover:text-[#FAF9F6]'
                  }`}
                >
                  <span>{item.label}</span>
                  {active && (
                    <span className="text-[13px] font-mono text-[#CC6B49] shrink-0">
                      Current
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          <div className="pt-4 mt-2 border-t border-[#2D3C4D]">
            <a
              href={SITE.mailtoBase}
              className="w-full inline-flex items-center justify-center gap-2 bg-[#B34E2E] hover:bg-[#9E4125] text-white font-display font-semibold text-[15px] px-4 py-3.5 min-h-[48px] text-center break-all"
            >
              <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{SITE.email}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

interface FooterProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
}

export function Footer({ activePage, onNavigate }: FooterProps) {
  return (
    <footer className="w-full max-w-full bg-[#0D1319] text-[#CBD2DA] border-t border-[#2D3C4D]">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 py-12 sm:py-14 lg:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Column 1: Business facts */}
          <div className="lg:col-span-5 space-y-4 min-w-0">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="font-display text-xl font-bold tracking-tight text-[#FAF9F6] hover:text-[#E89B7F] transition-colors text-left min-h-[44px] flex items-center"
            >
              {SITE.businessName}
            </button>
            <p className="text-[15px] leading-[1.7] text-[#BAC3CE] max-w-[44ch]">
              {SITE.ownerName}, sole trader, providing roof repairs, re-roofs,
              chimneys, leadwork, and free drone inspections across {SITE.area}.
            </p>
            <div className="pt-1">
              <a
                href={SITE.mailtoBase}
                className="inline-flex items-center gap-2 text-[15px] text-[#FAF9F6] hover:text-[#E89B7F] transition-colors font-medium min-h-[44px] break-all max-w-full"
              >
                <Mail className="w-4 h-4 text-[#CC6B49] shrink-0" aria-hidden="true" />
                <span className="break-all">{SITE.email}</span>
              </a>
            </div>
          </div>

          {/* Column 2: Pages */}
          <div className="lg:col-span-3 space-y-2 min-w-0">
            <h3 className="font-display text-base font-semibold text-[#FAF9F6] mb-1">
              Pages
            </h3>
            <ul className="flex flex-col">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    aria-current={activePage === item.id ? 'page' : undefined}
                    onClick={() => onNavigate(item.id)}
                    className={`w-full sm:w-auto text-left text-[15px] transition-colors hover:text-[#FAF9F6] min-h-[44px] flex items-center ${
                      activePage === item.id
                        ? 'text-[#E89B7F] font-medium'
                        : 'text-[#BAC3CE]'
                    }`}
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Verified facts */}
          <div className="lg:col-span-4 space-y-3 min-w-0">
            <h3 className="font-display text-base font-semibold text-[#FAF9F6]">
              Verified Summary
            </h3>
            <dl className="space-y-3 text-[15px] text-[#BAC3CE]">
              <div className="flex flex-col min-[380px]:flex-row min-[380px]:justify-between gap-1 min-[380px]:gap-4 border-b border-[#1E2A36] pb-2.5">
                <dt className="shrink-0">Owner</dt>
                <dd className="text-[#FAF9F6] min-[380px]:text-right">
                  {SITE.ownerName} ({SITE.structure.toLowerCase()})
                </dd>
              </div>
              <div className="flex flex-col min-[380px]:flex-row min-[380px]:justify-between gap-1 min-[380px]:gap-4 border-b border-[#1E2A36] pb-2.5">
                <dt className="shrink-0">Service area</dt>
                <dd className="text-[#FAF9F6] min-[380px]:text-right">{SITE.area}</dd>
              </div>
              <div className="flex flex-col min-[380px]:flex-row min-[380px]:justify-between gap-1 min-[380px]:gap-4 border-b border-[#1E2A36] pb-2.5">
                <dt className="shrink-0">Checkatrade</dt>
                <dd className="text-[#FAF9F6] font-mono tabular-nums min-[380px]:text-right">
                  {SITE.checkatradeRating}/{SITE.checkatradeMax} ({SITE.checkatradeReviews} reviews)
                </dd>
              </div>
              <div className="flex flex-col min-[380px]:flex-row min-[380px]:justify-between gap-1 min-[380px]:gap-4">
                <dt className="shrink-0">Member since</dt>
                <dd className="text-[#FAF9F6] min-[380px]:text-right">{SITE.checkatradeSince}</dd>
              </div>
            </dl>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-[#1E2A36] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-[13px] leading-relaxed text-[#A3B0BE]">
          <p className="break-words">
            {SITE.businessName} · {SITE.ownerName}, {SITE.structure.toLowerCase()} · {SITE.area}
          </p>
          <p className="tabular-nums break-words">
            Checkatrade {SITE.checkatradeRating}/{SITE.checkatradeMax} from {SITE.checkatradeReviews} reviews · Member since {SITE.checkatradeSince}
          </p>
        </div>
      </div>
    </footer>
  );
}
