import {Mail, Phone} from 'lucide-react';
import {OFFICIAL_CONTACTS} from '../data/content';
import {
  FOOTER_QUICK_LINKS,
  type NominationMode,
  type PageId,
} from '../utils/navigation';
import {BrandMark} from './BrandMark';
import type {LegalModalType} from './LegalModal';

interface FooterProps {
  onNavigate: (page: PageId, mode?: NominationMode) => void;
  onOpenLegalModal: (type: LegalModalType) => void;
}

export function Footer({onNavigate, onOpenLegalModal}: FooterProps) {
  return (
    <footer className="bg-[#102A50] text-[#FFFFFF] border-t border-[#B38A4A]/25">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 pb-10 border-b border-[#FFFFFF]/12 items-start">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-3.5">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="text-left focus:outline-none focus-visible:ring-1 focus-visible:ring-[#B38A4A] rounded cursor-pointer"
              aria-label="Return to Home"
            >
              <BrandMark size="footer" theme="dark" />
            </button>
            <p className="text-xs sm:text-[13px] text-[#FFFFFF]/75 leading-relaxed max-w-sm">
              A national initiative curated by ManSophy to discover, recognise and connect
              extraordinary Indians shaping Bharat@2047™.
            </p>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-5">
            <h2 className="text-xs font-sans font-semibold tracking-[0.2em] uppercase text-[#B38A4A] mb-4">
              Quick Links
            </h2>
            <ul className="flex flex-wrap gap-x-5 gap-y-2.5">
              {FOOTER_QUICK_LINKS.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(item.id)}
                    className="text-xs sm:text-[13px] text-[#FFFFFF]/82 hover:text-[#E0BE6F] transition-colors cursor-pointer"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('nominate', 'endorse')}
                  className="text-xs sm:text-[13px] font-medium text-[#E0BE6F] hover:text-[#FFFFFF] transition-colors cursor-pointer"
                >
                  Nominate Now
                </button>
              </li>
            </ul>
          </div>

          {/* Secretariat Contacts */}
          <div className="lg:col-span-3 space-y-3">
            <h2 className="text-xs font-sans font-semibold tracking-[0.2em] uppercase text-[#B38A4A] mb-4">
              Secretariat
            </h2>
            <div className="flex items-start gap-2 text-xs text-[#FFFFFF]/82">
              <Phone
                className="w-3.5 h-3.5 text-[#B38A4A] mt-0.5 shrink-0"
                strokeWidth={1.5}
                aria-hidden="true"
              />
              <div className="flex flex-wrap gap-x-1.5 tabular-nums">
                <a
                  href={OFFICIAL_CONTACTS.phones[0].href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#E0BE6F] transition-colors"
                >
                  {OFFICIAL_CONTACTS.phones[0].display}
                </a>
                <span>,</span>
                <a
                  href={OFFICIAL_CONTACTS.phones[1].href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#E0BE6F] transition-colors"
                >
                  {OFFICIAL_CONTACTS.phones[1].display}
                </a>
              </div>
            </div>
            <div className="flex items-start gap-2 text-xs text-[#FFFFFF]/82">
              <Mail
                className="w-3.5 h-3.5 text-[#B38A4A] mt-0.5 shrink-0"
                strokeWidth={1.5}
                aria-hidden="true"
              />
              <div className="flex flex-col gap-1">
                <a
                  href={OFFICIAL_CONTACTS.emails[0].href}
                  className="hover:text-[#E0BE6F] transition-colors"
                >
                  {OFFICIAL_CONTACTS.emails[0].address}
                </a>
                <a
                  href={OFFICIAL_CONTACTS.emails[1].href}
                  className="hover:text-[#E0BE6F] transition-colors"
                >
                  {OFFICIAL_CONTACTS.emails[1].address}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Legal Links Row */}
        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#FFFFFF]/70">
          <p>Copyright © 2027 ManSophy Biz Private Limited. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-5">
            <button
              type="button"
              onClick={() => onOpenLegalModal('privacy')}
              className="hover:text-[#E0BE6F] transition-colors cursor-pointer"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => onOpenLegalModal('terms')}
              className="hover:text-[#E0BE6F] transition-colors cursor-pointer"
            >
              Terms &amp; Conditions
            </button>
            <button
              type="button"
              onClick={() => onNavigate('guidelines')}
              className="hover:text-[#E0BE6F] transition-colors cursor-pointer"
            >
              Nomination Guidelines
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
