import {ArrowRight, Mail, Menu, X} from 'lucide-react';
import {useEffect, useState} from 'react';
import {OFFICIAL_CONTACTS} from '../data/content';
import {type NominationMode, PRIMARY_NAV_ITEMS, type PageId} from '../utils/navigation';
import {BrandMark} from './BrandMark';

interface HeaderProps {
  currentPage: PageId;
  onNavigate: (page: PageId, mode?: NominationMode) => void;
}

function WhatsAppIcon({className = 'w-4 h-4'}: {className?: string}) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <circle cx="12" cy="12" r="11" fill="#25D366" />
      <path
        d="M16.95 14.37c-.27-.14-1.6-.79-1.85-.88-.25-.09-.43-.14-.61.14-.18.27-.7.88-.86 1.06-.16.18-.32.2-.59.07-.27-.14-1.14-.42-2.18-1.35-.81-.72-1.35-1.61-1.51-1.88-.16-.27-.02-.42.12-.55.12-.12.27-.32.41-.48.14-.16.18-.27.27-.45.09-.18.05-.34-.02-.48-.07-.14-.61-1.47-.84-2.01-.22-.53-.45-.46-.61-.47h-.52c-.18 0-.48.07-.73.34-.25.27-.95.93-.95 2.27 0 1.34.98 2.63 1.11 2.81.14.18 1.92 2.93 4.65 4.11.65.28 1.16.45 1.55.57.65.21 1.25.18 1.72.11.52-.08 1.6-.65 1.83-1.29.23-.63.23-1.18.16-1.29-.07-.11-.25-.18-.52-.32Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

export function Header({currentPage, onNavigate}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (page: PageId, mode?: NominationMode) => {
    setMobileMenuOpen(false);
    onNavigate(page, mode);
  };

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [currentPage]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <header className="sticky top-0 z-40 bg-[#FFFFFF] border-b border-[#102A50]/12">
      {/* Main Header Shell — Logo spanning left; Utility Strip + Navigation stacked cleanly on right */}
      <div className="max-w-[1440px] mx-auto px-3 sm:px-6 xl:px-7">
        {/* Mobile/Tablet compact top utility bar */}
        <div className="flex xl:hidden items-center justify-end flex-wrap gap-x-2.5 gap-y-0.5 py-1 border-b border-[#102A50]/10 text-[10.5px] sm:text-[11px] text-[#222222]">
          <div className="inline-flex items-center gap-1.5 whitespace-nowrap">
            <WhatsAppIcon className="w-3.5 h-3.5 shrink-0" />
            <a
              href={OFFICIAL_CONTACTS.phones[0].href}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#102A50] hover:text-[#B38A4A] transition-colors tabular-nums"
            >
              {OFFICIAL_CONTACTS.phones[0].display}
            </a>
            <span className="text-[#102A50]/40">,</span>
            <a
              href={OFFICIAL_CONTACTS.phones[1].href}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#102A50] hover:text-[#B38A4A] transition-colors tabular-nums"
            >
              {OFFICIAL_CONTACTS.phones[1].display}
            </a>
          </div>
          <span className="hidden sm:inline text-[#102A50]/25" aria-hidden="true">
            |
          </span>
          <div className="hidden sm:inline-flex items-center gap-1.5 whitespace-nowrap">
            <Mail className="w-3.5 h-3.5 text-[#B38A4A] shrink-0" strokeWidth={1.5} aria-hidden="true" />
            <a
              href={OFFICIAL_CONTACTS.emails[0].href}
              className="font-medium text-[#222222] hover:text-[#B38A4A] transition-colors"
            >
              {OFFICIAL_CONTACTS.emails[0].address}
            </a>
            <span className="text-[#102A50]/25" aria-hidden="true">
              |
            </span>
            <a
              href={OFFICIAL_CONTACTS.emails[1].href}
              className="font-medium text-[#222222] hover:text-[#B38A4A] transition-colors"
            >
              {OFFICIAL_CONTACTS.emails[1].address}
            </a>
          </div>
        </div>

        {/* Desktop & Mobile Main Row */}
        <div className="flex items-center justify-between gap-2 sm:gap-3 xl:gap-4 py-2 xl:py-2.5">
          {/* Left: Brand Lockup */}
          <button
            type="button"
            onClick={() => handleNavClick('home')}
            className="text-left focus:outline-none focus-visible:ring-1 focus-visible:ring-[#102A50] rounded cursor-pointer shrink-0 max-w-[168px] sm:max-w-none"
            aria-label="BHARAT 101 XTRAORDINAIRES — 2027 EDITION Home"
          >
            <BrandMark size="header" theme="light" />
          </button>

          {/* Right (Desktop xl+): Stacked Top Utility Bar + 10-Link Navigation + Solid Gold CTA */}
          <div className="hidden xl:flex flex-col items-end flex-1 min-w-0 gap-1.5">
            {/* Top Utility Strip (Right-aligned) */}
            <div
              data-testid="top-utility-bar"
              className="flex items-center justify-end gap-3 text-[12px] leading-none text-[#222222]"
            >
              <div className="inline-flex items-center gap-1.5 whitespace-nowrap">
                <WhatsAppIcon className="w-4 h-4 shrink-0" />
                <a
                  href={OFFICIAL_CONTACTS.phones[0].href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#102A50] hover:text-[#B38A4A] transition-colors tabular-nums"
                >
                  {OFFICIAL_CONTACTS.phones[0].display}
                </a>
                <span className="text-[#102A50]/50 -ml-1">,</span>
                <a
                  href={OFFICIAL_CONTACTS.phones[1].href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#102A50] hover:text-[#B38A4A] transition-colors tabular-nums"
                >
                  {OFFICIAL_CONTACTS.phones[1].display}
                </a>
              </div>

              <span className="h-3.5 w-px bg-[#102A50]/20" aria-hidden="true" />

              <div className="inline-flex items-center gap-1.5 whitespace-nowrap">
                <Mail className="w-3.5 h-3.5 text-[#B38A4A] shrink-0" strokeWidth={1.5} aria-hidden="true" />
                <a
                  href={OFFICIAL_CONTACTS.emails[0].href}
                  className="font-medium text-[#222222] hover:text-[#B38A4A] transition-colors"
                >
                  {OFFICIAL_CONTACTS.emails[0].address}
                </a>
                <span className="h-3 w-px bg-[#102A50]/20 mx-0.5" aria-hidden="true" />
                <a
                  href={OFFICIAL_CONTACTS.emails[1].href}
                  className="font-medium text-[#222222] hover:text-[#B38A4A] transition-colors"
                >
                  {OFFICIAL_CONTACTS.emails[1].address}
                </a>
              </div>
            </div>

            {/* Center 10 Navigation Links + Right Solid Gold CTA */}
            <div className="flex items-center justify-end gap-2 2xl:gap-3 w-full">
              <nav
                aria-label="Primary Navigation"
                className="flex items-center gap-0.5 2xl:gap-1"
              >
                {PRIMARY_NAV_ITEMS.map((item) => {
                  const isActive = currentPage === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleNavClick(item.id)}
                      aria-current={isActive ? 'page' : undefined}
                      className={`px-2 2xl:px-2.5 py-1.5 rounded-md text-[12px] 2xl:text-[12.5px] font-medium tracking-[0.005em] whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer ${
                        isActive
                          ? 'bg-[#102A50] text-[#FFFFFF] font-semibold'
                          : 'text-[#222222] hover:text-[#102A50] hover:bg-[#F7F5EF]'
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </nav>

              <button
                type="button"
                onClick={() => handleNavClick('nominate', 'endorse')}
                data-testid="header-nominate-cta"
                className="group inline-flex items-center justify-center gap-1.5 px-4 py-1.5 rounded-full bg-[#B38A4A] hover:bg-[#9B753B] text-[#FFFFFF] text-[12px] 2xl:text-[12.5px] font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer"
              >
                <span>Nominate Now</span>
                <ArrowRight
                  className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-1"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </button>
            </div>
          </div>

          {/* Mobile/Tablet Right Controls: Visible Solid Gold CTA + Hamburger Toggle */}
          <div className="flex xl:hidden items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={() => handleNavClick('nominate', 'endorse')}
              data-testid="mobile-header-nominate-cta"
              className="group inline-flex items-center justify-center gap-1 px-3 sm:px-3.5 min-h-[38px] py-1.5 rounded-full bg-[#B38A4A] hover:bg-[#9B753B] text-[#FFFFFF] text-[11px] sm:text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer"
            >
              <span>Nominate Now</span>
              <ArrowRight
                className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-1"
                strokeWidth={1.75}
                aria-hidden="true"
              />
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-md border border-[#102A50]/15 text-[#102A50] hover:bg-[#F7F5EF] transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" strokeWidth={1.5} />
              ) : (
                <Menu className="w-5 h-5" strokeWidth={1.5} />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation-drawer"
          className="xl:hidden border-t border-[#102A50]/12 bg-[#FFFFFF]"
        >
          <nav
            aria-label="Mobile Navigation"
            className="max-w-[1440px] mx-auto px-4 py-4 flex flex-col gap-1"
          >
            {PRIMARY_NAV_ITEMS.map((item) => {
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`w-full text-left px-4 py-2.5 rounded-md text-sm font-medium transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#102A50] text-[#FFFFFF] font-semibold'
                      : 'text-[#222222] hover:bg-[#F7F5EF] hover:text-[#102A50]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}

            <div className="mt-3 pt-3 border-t border-[#102A50]/12 px-4 space-y-2 text-xs text-[#222222]">
              <div className="flex items-center gap-2">
                <WhatsAppIcon className="w-4 h-4 shrink-0" />
                <a
                  href={OFFICIAL_CONTACTS.phones[0].href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#102A50] hover:text-[#B38A4A] tabular-nums"
                >
                  {OFFICIAL_CONTACTS.phones[0].display}
                </a>
                <span>,</span>
                <a
                  href={OFFICIAL_CONTACTS.phones[1].href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#102A50] hover:text-[#B38A4A] tabular-nums"
                >
                  {OFFICIAL_CONTACTS.phones[1].display}
                </a>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#B38A4A] shrink-0" strokeWidth={1.5} aria-hidden="true" />
                <a
                  href={OFFICIAL_CONTACTS.emails[0].href}
                  className="hover:text-[#B38A4A]"
                >
                  {OFFICIAL_CONTACTS.emails[0].address}
                </a>
                <span className="text-[#102A50]/30">|</span>
                <a
                  href={OFFICIAL_CONTACTS.emails[1].href}
                  className="hover:text-[#B38A4A]"
                >
                  {OFFICIAL_CONTACTS.emails[1].address}
                </a>
              </div>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
