import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Handshake,
  Mail,
  MessageCircle,
  ShieldCheck,
} from 'lucide-react';
import {type FormEvent, useState} from 'react';
import {AshokaWatermark} from '../components/AshokaWatermark';
import {TricolorHairline} from '../components/TricolorRule';
import {
  PARTNERSHIP_CATEGORIES,
  type PartnershipEnquiryForm,
  buildPartnershipMailtoUrl,
  buildPartnershipWhatsAppUrl,
  validatePartnershipForm,
} from '../utils/enquiryHelpers';
import type {NominationMode, PageId} from '../utils/navigation';

interface PartnershipsPageProps {
  onNavigate: (page: PageId, mode?: NominationMode) => void;
}

const INITIAL_PARTNERSHIP_FORM: PartnershipEnquiryForm = {
  organisationName: '',
  website: '',
  contactPerson: '',
  designation: '',
  officialEmail: '',
  mobile: '',
  partnershipCategory: '',
  message: '',
};

const INPUT_CLASS =
  'w-full min-h-[46px] px-4 py-2.5 rounded-lg bg-[#F7F5EF] border text-sm sm:text-[15px] text-[#102A50] placeholder:text-[#475569]/65 transition-colors focus:bg-[#FFFFFF] focus:border-[#102A50] focus:ring-1 focus:ring-[#102A50] focus:outline-none';

export function PartnershipsPage({onNavigate}: PartnershipsPageProps) {
  const [form, setForm] = useState<PartnershipEnquiryForm>(INITIAL_PARTNERSHIP_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof PartnershipEnquiryForm, string>>>({});
  const [submittedData, setSubmittedData] = useState<{
    organisationName: string;
    category: string;
    mailtoUrl: string;
    whatsappUrl: string;
  } | null>(null);

  const updateField = <K extends keyof PartnershipEnquiryForm>(
    key: K,
    value: PartnershipEnquiryForm[K],
  ) => {
    setForm((prev) => ({...prev, [key]: value}));
    if (errors[key]) {
      setErrors((prev) => {
        const next = {...prev};
        delete next[key];
        return next;
      });
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>, channel: 'email' | 'whatsapp' = 'email') => {
    event.preventDefault();
    const validationErrors = validatePartnershipForm(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const mailtoUrl = buildPartnershipMailtoUrl(form);
    const whatsappUrl = buildPartnershipWhatsAppUrl(form);

    setSubmittedData({
      organisationName: form.organisationName.trim(),
      category: form.partnershipCategory,
      mailtoUrl,
      whatsappUrl,
    });

    // Programmatically trigger pre-filled mailto/WhatsApp anchor without window.open popup blocking
    const link = document.createElement('a');
    link.href = channel === 'whatsapp' ? whatsappUrl : mailtoUrl;
    if (channel === 'whatsapp') {
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
    }
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const fieldBorder = (key: keyof PartnershipEnquiryForm) =>
    errors[key] ? 'border-[#991B1B]' : 'border-[#102A50]/18';

  return (
    <div className="bg-[#FFFFFF]">
      {/* HEADER BANNER */}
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
                INSTITUTIONAL ALLIANCES · MANSOPHY
              </span>
            </div>
            <h1 className="font-serif text-3xl sm:text-5xl font-bold text-[#FFFFFF] tracking-tight leading-[1.15]">
              Partner with a Vision That Looks Towards 2047
            </h1>
            <p className="mt-4 text-base sm:text-lg text-[#FFFFFF]/84 max-w-[66ch] leading-[1.72]">
              Collaborate with BHARAT 101 XTRAORDINAIRES™ — 2027 Edition to advance national
              storytelling, cross-sector leadership dialogues, archival documentation and ecosystem
              outreach.
            </p>
          </div>
        </div>
      </section>

      {/* 9 PROPOSED PARTNERSHIP CATEGORIES */}
      <section className="bg-[#FFFFFF] py-16 md:py-24 border-b border-[#102A50]/10">
        <div className="max-w-[1180px] mx-auto px-5 sm:px-8 space-y-10">
          <div>
            <p className="text-xs font-sans font-semibold tracking-[0.2em] uppercase text-[#B38A4A]">
              NINE COLLABORATION TRACKS
            </p>
            <h2 className="mt-2 font-serif text-2xl sm:text-3xl font-bold text-[#102A50] tracking-tight leading-[1.15]">
              Proposed Partnership Categories
            </h2>
            <p className="mt-2.5 text-sm sm:text-[15px] text-[#475569] max-w-[66ch]">
              Select any category below to pre-populate the Partnership Enquiry Form.
            </p>

            <div
              data-testid="partnership-categories-grid"
              className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
            >
              {PARTNERSHIP_CATEGORIES.map((category, idx) => {
                const isSelected = form.partnershipCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => {
                      updateField('partnershipCategory', category);
                      document
                        .getElementById('partnership-enquiry-form')
                        ?.scrollIntoView({behavior: 'smooth', block: 'start'});
                    }}
                    className={`text-left rounded-xl p-5 border transition-colors duration-150 cursor-pointer flex items-center justify-between gap-4 ${
                      isSelected
                        ? 'bg-[#102A50] text-[#FFFFFF] border-[#102A50]'
                        : 'bg-[#F7F5EF] text-[#102A50] border-[#102A50]/12 hover:border-[#B38A4A]/60 hover:bg-[#FFFFFF]'
                    }`}
                  >
                    <div className="flex items-baseline gap-3.5 min-w-0">
                      <span
                        className={`font-serif text-xs font-bold tracking-[0.14em] tabular-nums shrink-0 ${
                          isSelected ? 'text-[#B38A4A]' : 'text-[#B38A4A]'
                        }`}
                      >
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="font-serif text-base font-bold leading-snug tracking-tight">
                        {category}
                      </span>
                    </div>
                    <Handshake
                      className={`w-4 h-4 shrink-0 ${isSelected ? 'text-[#B38A4A]' : 'text-[#B38A4A]'}`}
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* INDEPENDENCE DISCLAIMER */}
          <div
            role="note"
            data-testid="partnership-disclaimer"
            className="bg-[#F7F5EF] border border-[#B38A4A]/35 rounded-xl px-6 py-5 flex items-start gap-3.5"
          >
            <ShieldCheck
              className="w-5 h-5 text-[#B38A4A] shrink-0 mt-0.5"
              strokeWidth={1.5}
              aria-hidden="true"
            />
            <p className="text-sm sm:text-[15px] text-[#102A50] font-medium leading-relaxed">
              Sponsorship or partnership does not influence nominations, jury evaluation, or final
              selection.
            </p>
          </div>
        </div>
      </section>

      {/* PARTNERSHIP ENQUIRY FORM */}
      <section className="bg-[#F7F5EF] py-16 md:py-24">
        <div className="max-w-[1180px] mx-auto px-5 sm:px-8 space-y-12">
          <div
            id="partnership-enquiry-form"
            className="bg-[#FFFFFF] border border-[#102A50]/12 rounded-2xl p-6 sm:p-10"
          >
            <div className="pb-6 border-b border-[#102A50]/10">
              <p className="text-xs font-sans font-semibold tracking-[0.2em] uppercase text-[#B38A4A]">
                DIRECT INSTITUTIONAL DESK
              </p>
              <h2 className="mt-2 font-serif text-2xl sm:text-3xl font-bold text-[#102A50] tracking-tight leading-[1.15]">
                Partnership Enquiry Form
              </h2>
              <p className="mt-2 text-sm text-[#475569]">
                Submit your expression of interest below to generate a pre-filled Email or WhatsApp
                summary directly to the ManSophy Partnerships Secretariat.
              </p>
            </div>

            {submittedData ? (
              <div
                role="status"
                aria-live="polite"
                data-testid="partnership-confirmation"
                className="mt-7 bg-[#F7F5EF] border border-[#B38A4A]/40 rounded-xl p-6 sm:p-8 space-y-5"
              >
                <div className="flex items-start gap-3.5">
                  <CheckCircle2
                    className="w-6 h-6 text-[#059669] shrink-0 mt-0.5"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#047857]">
                      PARTNERSHIP SUMMARY PREPARED
                    </p>
                    <h3 className="mt-1.5 font-serif text-xl sm:text-2xl font-bold text-[#102A50] tracking-tight leading-[1.15]">
                      Thank you for your interest in partnering with BHARAT 101 XTRAORDINAIRES™.
                    </h3>
                    <p className="mt-2 text-sm text-[#222222]/85 leading-relaxed">
                      Your partnership enquiry for{' '}
                      <strong className="text-[#102A50]">{submittedData.organisationName}</strong>{' '}
                      under <strong className="text-[#102A50]">{submittedData.category}</strong> is
                      ready. Use either direct channel below if your mail or WhatsApp client did not
                      open automatically:
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <a
                    href={submittedData.mailtoUrl}
                    className="inline-flex items-center gap-2 min-h-[44px] px-6 py-2.5 rounded-full bg-[#102A50] hover:bg-[#0B1E3B] text-[#FFFFFF] text-xs sm:text-sm font-semibold transition-colors duration-150"
                  >
                    <Mail className="w-4 h-4 text-[#B38A4A]" strokeWidth={1.5} aria-hidden="true" />
                    <span>Open Pre-Filled Email (mansophybiz@gmail.com)</span>
                  </a>
                  <a
                    href={submittedData.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 min-h-[44px] px-6 py-2.5 rounded-full bg-[#128C7E] hover:bg-[#0E7368] text-[#FFFFFF] text-xs sm:text-sm font-semibold transition-colors duration-150"
                  >
                    <MessageCircle className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                    <span>Send via WhatsApp (+91 9565440066)</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmittedData(null);
                      setForm(INITIAL_PARTNERSHIP_FORM);
                    }}
                    className="inline-flex items-center min-h-[44px] px-5 py-2.5 rounded-full border border-[#102A50]/25 hover:border-[#102A50] text-[#102A50] text-xs sm:text-sm font-semibold cursor-pointer"
                  >
                    Submit Another Enquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={(e) => handleSubmit(e, 'email')} noValidate className="mt-7 space-y-6">
                {Object.keys(errors).length > 0 && (
                  <div
                    role="alert"
                    className="bg-[#FEF2F2] border border-[#991B1B]/35 rounded-xl px-5 py-3.5 flex items-center gap-3 text-sm text-[#991B1B]"
                  >
                    <AlertCircle className="w-4 h-4 shrink-0" strokeWidth={1.5} aria-hidden="true" />
                    <span>Please complete the required fields highlighted below.</span>
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="partner-org"
                      className="block text-xs font-semibold tracking-[0.1em] uppercase text-[#102A50] mb-2"
                    >
                      Organisation Name <span className="text-[#991B1B]">*</span>
                    </label>
                    <input
                      id="partner-org"
                      type="text"
                      required
                      value={form.organisationName}
                      onChange={(e) => updateField('organisationName', e.target.value)}
                      placeholder="Organisation / Institution / Enterprise"
                      className={`${INPUT_CLASS} ${fieldBorder('organisationName')}`}
                    />
                    {errors.organisationName && (
                      <p className="mt-1.5 text-xs text-[#991B1B]">{errors.organisationName}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="partner-website"
                      className="block text-xs font-semibold tracking-[0.1em] uppercase text-[#102A50] mb-2"
                    >
                      Website{' '}
                      <span className="text-[#475569] font-normal normal-case tracking-normal">
                        (Optional)
                      </span>
                    </label>
                    <input
                      id="partner-website"
                      type="url"
                      value={form.website}
                      onChange={(e) => updateField('website', e.target.value)}
                      placeholder="https://www.organisation.org"
                      className={`${INPUT_CLASS} border-[#102A50]/18`}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="partner-contact"
                      className="block text-xs font-semibold tracking-[0.1em] uppercase text-[#102A50] mb-2"
                    >
                      Contact Person <span className="text-[#991B1B]">*</span>
                    </label>
                    <input
                      id="partner-contact"
                      type="text"
                      required
                      value={form.contactPerson}
                      onChange={(e) => updateField('contactPerson', e.target.value)}
                      placeholder="Full name"
                      className={`${INPUT_CLASS} ${fieldBorder('contactPerson')}`}
                    />
                    {errors.contactPerson && (
                      <p className="mt-1.5 text-xs text-[#991B1B]">{errors.contactPerson}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="partner-designation"
                      className="block text-xs font-semibold tracking-[0.1em] uppercase text-[#102A50] mb-2"
                    >
                      Designation <span className="text-[#991B1B]">*</span>
                    </label>
                    <input
                      id="partner-designation"
                      type="text"
                      required
                      value={form.designation}
                      onChange={(e) => updateField('designation', e.target.value)}
                      placeholder="e.g., Head of Alliances / Director"
                      className={`${INPUT_CLASS} ${fieldBorder('designation')}`}
                    />
                    {errors.designation && (
                      <p className="mt-1.5 text-xs text-[#991B1B]">{errors.designation}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="partner-email"
                      className="block text-xs font-semibold tracking-[0.1em] uppercase text-[#102A50] mb-2"
                    >
                      Official Email <span className="text-[#991B1B]">*</span>
                    </label>
                    <input
                      id="partner-email"
                      type="email"
                      required
                      value={form.officialEmail}
                      onChange={(e) => updateField('officialEmail', e.target.value)}
                      placeholder="name@organisation.org"
                      className={`${INPUT_CLASS} ${fieldBorder('officialEmail')}`}
                    />
                    {errors.officialEmail && (
                      <p className="mt-1.5 text-xs text-[#991B1B]">{errors.officialEmail}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="partner-mobile"
                      className="block text-xs font-semibold tracking-[0.1em] uppercase text-[#102A50] mb-2"
                    >
                      Mobile <span className="text-[#991B1B]">*</span>
                    </label>
                    <input
                      id="partner-mobile"
                      type="tel"
                      required
                      value={form.mobile}
                      onChange={(e) => updateField('mobile', e.target.value)}
                      placeholder="+91 98XXXXXXXX"
                      className={`${INPUT_CLASS} ${fieldBorder('mobile')}`}
                    />
                    {errors.mobile && (
                      <p className="mt-1.5 text-xs text-[#991B1B]">{errors.mobile}</p>
                    )}
                  </div>

                  <div className="md:col-span-2">
                    <label
                      htmlFor="partner-category"
                      className="block text-xs font-semibold tracking-[0.1em] uppercase text-[#102A50] mb-2"
                    >
                      Partnership Category <span className="text-[#991B1B]">*</span>
                    </label>
                    <select
                      id="partner-category"
                      required
                      value={form.partnershipCategory}
                      onChange={(e) => updateField('partnershipCategory', e.target.value)}
                      className={`${INPUT_CLASS} ${fieldBorder('partnershipCategory')}`}
                    >
                      <option value="">Select a partnership category...</option>
                      {PARTNERSHIP_CATEGORIES.map((category) => (
                        <option key={category} value={category}>
                          {category}
                        </option>
                      ))}
                    </select>
                    {errors.partnershipCategory && (
                      <p className="mt-1.5 text-xs text-[#991B1B]">{errors.partnershipCategory}</p>
                    )}
                  </div>

                  <div className="md:col-span-2">
                    <label
                      htmlFor="partner-message"
                      className="block text-xs font-semibold tracking-[0.1em] uppercase text-[#102A50] mb-2"
                    >
                      Message <span className="text-[#991B1B]">*</span>
                    </label>
                    <textarea
                      id="partner-message"
                      rows={4}
                      required
                      value={form.message}
                      onChange={(e) => updateField('message', e.target.value)}
                      placeholder="Share how your organisation would like to collaborate with BHARAT 101 XTRAORDINAIRES™ — 2027..."
                      className={`${INPUT_CLASS} ${fieldBorder('message')} resize-y`}
                    />
                    {errors.message && (
                      <p className="mt-1.5 text-xs text-[#991B1B]">{errors.message}</p>
                    )}
                  </div>
                </div>

                <div className="pt-2 flex flex-wrap items-center gap-3.5">
                  <button
                    type="submit"
                    data-testid="partner-submit-email"
                    className="inline-flex items-center justify-center gap-2 min-h-[46px] px-7 py-2.5 rounded-full bg-[#B38A4A] hover:bg-[#9B753B] text-[#FFFFFF] text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors duration-150 cursor-pointer"
                  >
                    <Mail className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                    <span>Submit &amp; Open Email Summary</span>
                  </button>
                  <button
                    type="button"
                    data-testid="partner-submit-whatsapp"
                    onClick={(e) =>
                      handleSubmit(e as unknown as FormEvent<HTMLFormElement>, 'whatsapp')
                    }
                    className="inline-flex items-center justify-center gap-2 min-h-[46px] px-7 py-2.5 rounded-full bg-[#102A50] hover:bg-[#0B1E3B] text-[#FFFFFF] text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors duration-150 cursor-pointer"
                  >
                    <MessageCircle
                      className="w-4 h-4 text-[#B38A4A]"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                    <span>Submit via WhatsApp (+91 9565440066)</span>
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Bottom Link to Nomination Portal */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-6 border-t border-[#102A50]/10">
            <p className="text-sm text-[#475569]">
              Looking to recommend a visionary instead of an institutional partnership?
            </p>
            <button
              type="button"
              onClick={() => onNavigate('nominate', 'endorse')}
              className="group self-start sm:self-auto inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] uppercase text-[#102A50] hover:text-[#B38A4A] transition-colors cursor-pointer"
            >
              <span>Go to Nomination Portal</span>
              <ArrowRight
                className="w-4 h-4 text-[#B38A4A] transition-transform duration-150 group-hover:translate-x-1"
                strokeWidth={1.75}
                aria-hidden="true"
              />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
