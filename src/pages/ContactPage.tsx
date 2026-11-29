import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Globe,
  Mail,
  MessageCircle,
  Phone,
  QrCode,
} from 'lucide-react';
import {type FormEvent, useState} from 'react';
import {AshokaWatermark} from '../components/AshokaWatermark';
import {TricolorHairline} from '../components/TricolorRule';
import {OFFICIAL_CONTACTS, SCHEDULE_DATES} from '../data/content';
import {
  type GeneralEnquiryForm,
  buildGeneralEnquiryMailtoUrl,
  buildGeneralEnquiryWhatsAppUrl,
  validateGeneralEnquiryForm,
} from '../utils/enquiryHelpers';
import type {NominationMode, PageId} from '../utils/navigation';

// Drop the exact client QR image path here later (e.g. "/assets/mansophy-lok-qr.png"):
const MANSOPHY_LOK_QR_IMAGE_URL = '';
const MANSOPHY_LOK_WHATSAPP_URL = 'https://wa.me/919565440066?text=Hello%2C%20I%20would%20like%20to%20join%20the%20ManSophy%20LOK%20%E2%80%94%20UP%20East%20Working%20Group.';

export const CONTACT_INFO = {
  brandTitle: 'BHARAT 101 XTRAORDINAIRES™',
  organiser: 'A Curated Initiative by ManSophy',
  primaryEmail: 'mansophybiz@gmail.com',
  secondaryEmail: 'rishiv.vns@gmail.com',
  phones: ['+91 9565440066', '+91 7905528277'],
  website: OFFICIAL_CONTACTS.mansophyUrl,
} as const;

interface ContactPageProps {
  onNavigate: (page: PageId, mode?: NominationMode) => void;
}

const INITIAL_ENQUIRY: GeneralEnquiryForm = {
  name: '',
  email: '',
  mobile: '',
  message: '',
};

const INPUT_CLASS =
  'w-full min-h-[46px] px-4 py-2.5 rounded-lg bg-[#F7F5EF] border text-sm sm:text-[15px] text-[#102A50] placeholder:text-[#475569]/65 transition-colors focus:bg-[#FFFFFF] focus:border-[#102A50] focus:ring-1 focus:ring-[#102A50] focus:outline-none';

export function ContactPage({onNavigate}: ContactPageProps) {
  const [enquiry, setEnquiry] = useState<GeneralEnquiryForm>(INITIAL_ENQUIRY);
  const [errors, setErrors] = useState<Partial<Record<keyof GeneralEnquiryForm, string>>>({});
  const [submitted, setSubmitted] = useState<{
    name: string;
    mailtoUrl: string;
    whatsappUrl: string;
  } | null>(null);

  const updateField = <K extends keyof GeneralEnquiryForm>(
    key: K,
    value: GeneralEnquiryForm[K],
  ) => {
    setEnquiry((prev) => ({...prev, [key]: value}));
    if (errors[key]) {
      setErrors((prev) => {
        const next = {...prev};
        delete next[key];
        return next;
      });
    }
  };

  const handleEnquirySubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateGeneralEnquiryForm(enquiry);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setSubmitted({
      name: enquiry.name.trim(),
      mailtoUrl: buildGeneralEnquiryMailtoUrl(enquiry),
      whatsappUrl: buildGeneralEnquiryWhatsAppUrl(enquiry),
    });
  };

  const fieldBorder = (key: keyof GeneralEnquiryForm) =>
    errors[key] ? 'border-[#991B1B]' : 'border-[#102A50]/18';

  return (
    <div className="bg-[#FFFFFF]">
      {/* PAGE HEADER BANNER */}
      <section className="relative overflow-hidden bg-[#102A50] text-[#FFFFFF] py-16 md:py-24 border-b border-[#B38A4A]/25">
        <div
          className="absolute -right-24 top-1/2 -translate-y-1/2 pointer-events-none"
          aria-hidden="true"
        >
          <AshokaWatermark className="w-[380px] h-[380px] sm:w-[480px] sm:h-[480px] text-[#F7F5EF] opacity-[0.05]" />
        </div>
        <div className="relative max-w-[1180px] mx-auto px-5 sm:px-8">
          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-3 mb-5">
              <TricolorHairline variant="editorial" onDark />
              <span className="text-xs font-sans font-semibold tracking-[0.2em] uppercase text-[#B38A4A]">
                MANSOPHY · INITIATIVE SECRETARIAT
              </span>
            </div>
            <h1 className="font-serif text-3xl sm:text-5xl font-bold text-[#FFFFFF] tracking-tight leading-[1.15]">
              Connect with BHARAT 101 XTRAORDINAIRES™
            </h1>
            <p className="mt-4 text-base sm:text-lg text-[#FFFFFF]/84 max-w-[64ch] leading-[1.72]">
              Reach our secretariat for nomination queries, verification clarifications, institutional
              collaborations and general communication.
            </p>
          </div>
        </div>
      </section>

      {/* OFFICIAL CONTACTS + GENERAL ENQUIRY FORM */}
      <section className="bg-[#F7F5EF] py-16 md:py-24 border-b border-[#102A50]/10">
        <div className="max-w-[1180px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* LEFT COLUMN: Official Contact Card + General Enquiry Form */}
            <div className="lg:col-span-8 space-y-8">
              {/* Official Clickable Contact Details */}
              <div className="bg-[#FFFFFF] border border-[#102A50]/12 rounded-2xl p-7 sm:p-9">
                <div className="pb-5 border-b border-[#102A50]/10">
                  <p className="text-xs font-sans font-semibold tracking-[0.2em] uppercase text-[#B38A4A]">
                    OFFICIAL COMMUNICATION DESK
                  </p>
                  <h2 className="mt-2 font-serif text-2xl sm:text-3xl font-bold text-[#102A50] tracking-tight leading-[1.15]">
                    {CONTACT_INFO.brandTitle}
                  </h2>
                  <p className="mt-1.5 font-serif italic text-base text-[#475569]">
                    {CONTACT_INFO.organiser}
                  </p>
                </div>

                <dl className="divide-y divide-[#102A50]/10">
                  {/* WhatsApp / Call */}
                  <div className="py-5 flex flex-col sm:flex-row sm:items-center gap-2.5 sm:gap-6">
                    <dt className="sm:w-48 flex items-center gap-2.5 text-xs font-sans font-semibold tracking-[0.14em] uppercase text-[#B38A4A] shrink-0">
                      <Phone className="w-4 h-4 text-[#B38A4A] shrink-0" strokeWidth={1.5} aria-hidden="true" />
                      <span>WhatsApp / Call</span>
                    </dt>
                    <dd className="text-base font-semibold text-[#102A50] tabular-nums flex flex-wrap items-center gap-x-2.5 gap-y-1">
                      <a
                        href="https://wa.me/919565440066"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-[#B38A4A] underline underline-offset-4 decoration-[#B38A4A]/50 transition-colors"
                      >
                        +91 9565440066
                      </a>
                      <span className="text-[#102A50]/35">,</span>
                      <a
                        href="https://wa.me/917905528277"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-[#B38A4A] underline underline-offset-4 decoration-[#B38A4A]/50 transition-colors"
                      >
                        +91 7905528277
                      </a>
                    </dd>
                  </div>

                  {/* Email */}
                  <div className="py-5 flex flex-col sm:flex-row sm:items-center gap-2.5 sm:gap-6">
                    <dt className="sm:w-48 flex items-center gap-2.5 text-xs font-sans font-semibold tracking-[0.14em] uppercase text-[#B38A4A] shrink-0">
                      <Mail className="w-4 h-4 text-[#B38A4A] shrink-0" strokeWidth={1.5} aria-hidden="true" />
                      <span>Email</span>
                    </dt>
                    <dd className="text-base font-semibold text-[#102A50] flex flex-wrap items-center gap-x-2.5 gap-y-1">
                      <a
                        href={`mailto:${CONTACT_INFO.primaryEmail}`}
                        className="hover:text-[#B38A4A] underline underline-offset-4 decoration-[#B38A4A]/50 transition-colors"
                      >
                        {CONTACT_INFO.primaryEmail}
                      </a>
                      <span className="text-[#102A50]/35">|</span>
                      <a
                        href={`mailto:${CONTACT_INFO.secondaryEmail}`}
                        className="hover:text-[#B38A4A] underline underline-offset-4 decoration-[#B38A4A]/50 transition-colors"
                      >
                        {CONTACT_INFO.secondaryEmail}
                      </a>
                    </dd>
                  </div>

                  {/* Institutional Website */}
                  <div className="pt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex flex-col sm:flex-row sm:items-center gap-2.5 sm:gap-6">
                      <dt className="sm:w-48 flex items-center gap-2.5 text-xs font-sans font-semibold tracking-[0.14em] uppercase text-[#B38A4A] shrink-0">
                        <Globe className="w-4 h-4 text-[#B38A4A] shrink-0" strokeWidth={1.5} aria-hidden="true" />
                        <span>Institutional Website</span>
                      </dt>
                      <dd className="text-base font-semibold text-[#102A50]">
                        <a
                          href={CONTACT_INFO.website}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:text-[#B38A4A] underline underline-offset-4 decoration-[#B38A4A]/50 transition-colors"
                        >
                          {CONTACT_INFO.website}
                        </a>
                      </dd>
                    </div>
                    <a
                      href={CONTACT_INFO.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group self-start sm:self-center inline-flex items-center gap-2 min-h-[40px] px-5 py-2 rounded-full bg-[#102A50] hover:bg-[#0B1E3B] text-[#FFFFFF] text-xs font-semibold whitespace-nowrap transition-colors duration-150"
                    >
                      <span>Explore ManSophy</span>
                      <ArrowRight
                        className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-1"
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                    </a>
                  </div>
                </dl>
              </div>

              {/* GENERAL ENQUIRY FORM */}
              <div className="bg-[#FFFFFF] border border-[#102A50]/12 rounded-2xl p-7 sm:p-9">
                <div className="pb-5 border-b border-[#102A50]/10">
                  <p className="text-xs font-sans font-semibold tracking-[0.2em] uppercase text-[#B38A4A]">
                    WRITE TO THE SECRETARIAT
                  </p>
                  <h2 className="mt-2 font-serif text-2xl font-bold text-[#102A50] tracking-tight leading-[1.15]">
                    General Enquiry Form
                  </h2>
                </div>

                {submitted ? (
                  <div
                    role="status"
                    aria-live="polite"
                    data-testid="contact-enquiry-confirmation"
                    className="mt-6 bg-[#F7F5EF] border border-[#B38A4A]/40 rounded-xl p-6 space-y-4"
                  >
                    <div className="flex items-start gap-3">
                      <CheckCircle2
                        className="w-5 h-5 text-[#059669] shrink-0 mt-0.5"
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                      <div>
                        <p className="font-serif text-lg font-bold text-[#102A50] tracking-tight leading-[1.2]">
                          Thank you, {submitted.name}. Your enquiry is ready to dispatch.
                        </p>
                        <p className="mt-1 text-sm text-[#475569]">
                          Send your pre-filled message immediately via WhatsApp or Email:
                        </p>
                      </div>
                    </div>
                    <div className="flex flex-wrap items-center gap-3">
                      <a
                        href={submitted.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 min-h-[42px] px-5 py-2 rounded-full bg-[#128C7E] hover:bg-[#0E7368] text-[#FFFFFF] text-xs font-semibold transition-colors duration-150"
                      >
                        <MessageCircle className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                        <span>Send via WhatsApp</span>
                      </a>
                      <a
                        href={submitted.mailtoUrl}
                        className="inline-flex items-center gap-2 min-h-[42px] px-5 py-2 rounded-full bg-[#102A50] hover:bg-[#0B1E3B] text-[#FFFFFF] text-xs font-semibold transition-colors duration-150"
                      >
                        <Mail className="w-4 h-4 text-[#B38A4A]" strokeWidth={1.5} aria-hidden="true" />
                        <span>Send via Email</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => {
                          setSubmitted(null);
                          setEnquiry(INITIAL_ENQUIRY);
                        }}
                        className="inline-flex items-center min-h-[42px] px-4 py-2 rounded-full border border-[#102A50]/25 hover:border-[#102A50] text-[#102A50] text-xs font-semibold transition-colors cursor-pointer"
                      >
                        New Message
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleEnquirySubmit} noValidate className="mt-6 space-y-5">
                    {Object.keys(errors).length > 0 && (
                      <div
                        role="alert"
                        className="bg-[#FEF2F2] border border-[#991B1B]/35 rounded-xl px-4 py-3 flex items-center gap-2.5 text-xs sm:text-sm text-[#991B1B]"
                      >
                        <AlertCircle className="w-4 h-4 shrink-0" strokeWidth={1.5} aria-hidden="true" />
                        <span>Please fill out all required fields before submitting.</span>
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="sm:col-span-2">
                        <label
                          htmlFor="contact-name"
                          className="block text-xs font-semibold tracking-[0.1em] uppercase text-[#102A50] mb-1.5"
                        >
                          Name <span className="text-[#991B1B]">*</span>
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          required
                          value={enquiry.name}
                          onChange={(e) => updateField('name', e.target.value)}
                          placeholder="Your full name"
                          className={`${INPUT_CLASS} ${fieldBorder('name')}`}
                        />
                        {errors.name && <p className="mt-1 text-xs text-[#991B1B]">{errors.name}</p>}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-xs font-semibold tracking-[0.1em] uppercase text-[#102A50] mb-1.5"
                        >
                          Email <span className="text-[#991B1B]">*</span>
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          required
                          value={enquiry.email}
                          onChange={(e) => updateField('email', e.target.value)}
                          placeholder="you@domain.org"
                          className={`${INPUT_CLASS} ${fieldBorder('email')}`}
                        />
                        {errors.email && (
                          <p className="mt-1 text-xs text-[#991B1B]">{errors.email}</p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-mobile"
                          className="block text-xs font-semibold tracking-[0.1em] uppercase text-[#102A50] mb-1.5"
                        >
                          Mobile <span className="text-[#991B1B]">*</span>
                        </label>
                        <input
                          id="contact-mobile"
                          type="tel"
                          required
                          value={enquiry.mobile}
                          onChange={(e) => updateField('mobile', e.target.value)}
                          placeholder="+91 98XXXXXXXX"
                          className={`${INPUT_CLASS} ${fieldBorder('mobile')}`}
                        />
                        {errors.mobile && (
                          <p className="mt-1 text-xs text-[#991B1B]">{errors.mobile}</p>
                        )}
                      </div>

                      <div className="sm:col-span-2">
                        <label
                          htmlFor="contact-message"
                          className="block text-xs font-semibold tracking-[0.1em] uppercase text-[#102A50] mb-1.5"
                        >
                          Message <span className="text-[#991B1B]">*</span>
                        </label>
                        <textarea
                          id="contact-message"
                          rows={4}
                          required
                          value={enquiry.message}
                          onChange={(e) => updateField('message', e.target.value)}
                          placeholder="How can our secretariat assist you?"
                          className={`${INPUT_CLASS} ${fieldBorder('message')} resize-y`}
                        />
                        {errors.message && (
                          <p className="mt-1 text-xs text-[#991B1B]">{errors.message}</p>
                        )}
                      </div>
                    </div>

                    <button
                      type="submit"
                      data-testid="contact-enquiry-submit"
                      className="group inline-flex items-center justify-center gap-2 min-h-[46px] px-7 py-2.5 rounded-full bg-[#B38A4A] hover:bg-[#9B753B] text-[#FFFFFF] text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors duration-150 cursor-pointer"
                    >
                      <span>Submit General Enquiry</span>
                      <ArrowRight
                        className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1"
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                    </button>
                  </form>
                )}
              </div>
            </div>

            {/* RIGHT SIDEBAR: Schedule & Quick Links */}
            <aside className="lg:col-span-4 space-y-6">
              <div className="bg-[#102A50] text-[#FFFFFF] rounded-2xl p-7 border border-[#B38A4A]/25">
                <p className="text-xs font-sans font-semibold tracking-[0.2em] uppercase text-[#B38A4A]">
                  2027 EDITION SCHEDULE
                </p>
                <div className="my-4">
                  <TricolorHairline variant="editorial" onDark />
                </div>
                <dl className="space-y-4">
                  {SCHEDULE_DATES.map((item) => (
                    <div
                      key={item.label}
                      className="pb-4 border-b border-[#FFFFFF]/12 last:border-b-0 last:pb-0"
                    >
                      <dt className="text-[11px] tracking-[0.16em] uppercase text-[#FFFFFF]/70">
                        {item.label}
                      </dt>
                      <dd className="mt-1 font-serif text-lg font-bold text-[#B38A4A] tabular-nums">
                        {item.date}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="bg-[#FFFFFF] border border-[#102A50]/12 rounded-2xl p-7 space-y-4">
                <p className="text-xs font-sans font-semibold tracking-[0.2em] uppercase text-[#B38A4A]">
                  QUICK ACTIONS
                </p>
                <div className="flex flex-col gap-2.5">
                  <button
                    type="button"
                    onClick={() => onNavigate('nominate', 'self')}
                    className="group w-full inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-full bg-[#B38A4A] hover:bg-[#9B753B] text-[#FFFFFF] text-xs font-semibold tracking-[0.1em] uppercase transition-colors duration-150 cursor-pointer"
                  >
                    <span>Nominate Yourself</span>
                    <ArrowRight
                      className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('nominate', 'endorse')}
                    className="group w-full inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-full border border-[#102A50] text-[#102A50] hover:bg-[#102A50] hover:text-[#FFFFFF] text-xs font-semibold tracking-[0.1em] uppercase transition-colors duration-150 cursor-pointer"
                  >
                    <span>Endorse a Visionary</span>
                    <ArrowRight
                      className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('guidelines')}
                    className="w-full inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-full bg-[#F7F5EF] hover:bg-[#102A50]/8 text-[#102A50] text-xs font-semibold tracking-[0.1em] uppercase transition-colors duration-150 cursor-pointer"
                  >
                    Guidelines &amp; 18 FAQs
                  </button>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* OPTIONAL WHATSAPP COMMUNITY BOX */}
      <section className="bg-[#FFFFFF] py-16 md:py-24">
        <div className="max-w-[1180px] mx-auto px-5 sm:px-8">
          <div
            data-testid="mansophy-lok-community-box"
            className="bg-[#F7F5EF] border border-[#B38A4A]/35 rounded-2xl p-7 sm:p-10"
          >
            <div className="flex flex-col md:flex-row items-center gap-8">
              {/* Clean White Square QR Placeholder Box with crisp white margin */}
              <div className="shrink-0 bg-[#FFFFFF] p-4 rounded-xl border border-[#102A50]/14">
                <div
                  data-testid="qr-placeholder-box"
                  className="w-40 h-40 sm:w-44 sm:h-44 aspect-square bg-[#FFFFFF] border border-dashed border-[#B38A4A]/55 rounded-lg flex flex-col items-center justify-center text-center p-4"
                >
                  {MANSOPHY_LOK_QR_IMAGE_URL ? (
                    <img
                      src={MANSOPHY_LOK_QR_IMAGE_URL}
                      alt="QR code to join the ManSophy LOK — UP East Working Group WhatsApp Community"
                      className="w-full h-full object-contain"
                    />
                  ) : (
                    <>
                      <QrCode
                        className="w-12 h-12 text-[#102A50]/75 mb-2"
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                      <span className="text-[11px] font-sans font-bold tracking-[0.14em] uppercase text-[#102A50]">
                        QR CODE SLOT
                      </span>
                      <span className="mt-1 text-[10.5px] text-[#475569] leading-tight">
                        1:1 White Margin Frame
                      </span>
                    </>
                  )}
                </div>
              </div>

              {/* Community Details & CTA */}
              <div className="flex-1 text-center md:text-left space-y-3.5">
                <p className="text-xs font-sans font-semibold tracking-[0.2em] uppercase text-[#B38A4A]">
                  OPTIONAL WIDER MANSOPHY COMMUNITY
                </p>
                <h2 className="font-serif text-2xl sm:text-[1.75rem] font-bold text-[#102A50] tracking-tight leading-[1.15]">
                  JOIN THE MANSOPHY LOK — UP EAST WORKING GROUP
                </h2>
                <p className="text-sm sm:text-[15px] text-[#222222]/80 max-w-[62ch] leading-relaxed">
                  Connect with thoughtful citizens, regional changemakers, educators and community
                  builders participating in ManSophy’s regional dialogue network.
                </p>

                <div className="pt-1">
                  <a
                    href={MANSOPHY_LOK_WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-testid="join-whatsapp-community-btn"
                    className="inline-flex items-center justify-center gap-2.5 min-h-[46px] px-7 py-2.5 rounded-full bg-[#128C7E] hover:bg-[#0E7368] text-[#FFFFFF] text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors duration-150"
                  >
                    <MessageCircle className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                    <span>Join WhatsApp Community</span>
                  </a>
                </div>

                <p
                  data-testid="community-optional-disclaimer"
                  className="pt-3 text-xs sm:text-[13px] italic text-[#475569] border-t border-[#102A50]/10"
                >
                  Optional wider ManSophy community channel. Not mandatory for Bharat 101 nomination
                  or selection.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
