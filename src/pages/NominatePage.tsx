import {
  AlertCircle,
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  FileText,
  Loader2,
  ShieldCheck,
  Upload,
  UserCheck,
  Users,
  X,
} from 'lucide-react';
import {type ChangeEvent, type FormEvent, useEffect, useRef, useState} from 'react';
import {AshokaWatermark} from '../components/AshokaWatermark';
import {TricolorHairline} from '../components/TricolorRule';
import type {NominationMode, PageId} from '../utils/navigation';
import {
  AREAS_OF_CONTRIBUTION,
  type NominationFieldErrors,
  type NominationFormState,
  buildNominationPayload,
  countWords,
  createInitialNominationState,
  extractBase64Payload,
  formatFileSize,
  formatSupportingDocumentStatus,
  normalizeSelfNominationState,
  parseAppsScriptResponse,
  validateNominationForm,
  validateSupportingFile,
} from '../utils/nominationForm';

const APPS_SCRIPT_URL =
  'https://script.google.com/macros/s/AKfycbwFOcn_Ho_za_EAUVGIm7pUIKCCPhXdBCmha-ihh9xB9AbZdisgpnVU18hT1Y6-NUhB/exec';

interface NominatePageProps {
  onNavigate: (page: PageId, mode?: NominationMode) => void;
  initialMode?: NominationMode;
}

interface SubmissionConfirmation {
  refNumber: string;
  nomineeName: string;
  nominatorName: string;
  areaOfContribution: string;
  attachedFileName: string;
  mode: NominationMode;
}

const INPUT_BASE_CLASS =
  'w-full min-h-[46px] px-4 py-2.5 bg-[#F7F5EF] border rounded-lg text-sm sm:text-[15px] text-[#102A50] placeholder:text-[#475569]/65 transition-colors focus:bg-[#FFFFFF] focus:border-[#102A50] focus:ring-1 focus:ring-[#102A50] focus:outline-none';

export function NominatePage({onNavigate, initialMode = 'self'}: NominatePageProps) {
  const [mode, setMode] = useState<NominationMode>(initialMode);
  const [formState, setFormState] = useState<NominationFormState>(() =>
    createInitialNominationState(),
  );
  const [errors, setErrors] = useState<NominationFieldErrors>({});
  const [fileSizeBytes, setFileSizeBytes] = useState<number>(0);
  const [fileError, setFileError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<SubmissionConfirmation | null>(null);
  const [copiedRef, setCopiedRef] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const formTopRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMode(initialMode);
  }, [initialMode]);

  const handleModeChange = (nextMode: NominationMode) => {
    setMode(nextMode);
    setErrors({});
    setSubmitError(null);
  };

  const updateField = <K extends keyof NominationFormState>(
    key: K,
    value: NominationFormState[K],
  ) => {
    setFormState((prev) => ({...prev, [key]: value}));
    if (errors[key]) {
      setErrors((prev) => {
        const next = {...prev};
        delete next[key];
        return next;
      });
    }
    if (submitError) {
      setSubmitError(null);
    }
  };

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    setFileError(null);

    if (!file) {
      setFormState((prev) => ({...prev, fileData: '', fileName: '', fileType: ''}));
      setFileSizeBytes(0);
      return;
    }

    const validationError = validateSupportingFile(file);
    if (validationError) {
      setFileError(validationError);
      setFormState((prev) => ({...prev, fileData: '', fileName: '', fileType: ''}));
      setFileSizeBytes(0);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const result = typeof reader.result === 'string' ? reader.result : '';
      setFormState((prev) => ({
        ...prev,
        fileData: extractBase64Payload(result),
        fileName: file.name,
        fileType: file.type || 'application/octet-stream',
      }));
      setFileSizeBytes(file.size);
    };
    reader.onerror = () => {
      setFileError('Unable to read the selected file. Please try another document.');
      setFormState((prev) => ({...prev, fileData: '', fileName: '', fileType: ''}));
      setFileSizeBytes(0);
    };
    reader.readAsDataURL(file);
  };

  const clearSelectedFile = () => {
    setFormState((prev) => ({...prev, fileData: '', fileName: '', fileType: ''}));
    setFileSizeBytes(0);
    setFileError(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitError(null);

    const isSelf = mode === 'self';
    const validationErrors = validateNominationForm(formState, {
      allowSelfNomination: isSelf,
    });
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      const firstErrorKey = Object.keys(validationErrors)[0];
      const targetElement = document.getElementById(`field-${firstErrorKey}`);
      targetElement?.scrollIntoView({behavior: 'smooth', block: 'center'});
      targetElement?.focus();
      return;
    }

    setIsSubmitting(true);
    try {
      const submissionState = isSelf ? normalizeSelfNominationState(formState) : formState;
      const payload = buildNominationPayload(submissionState);
      const response = await fetch(APPS_SCRIPT_URL, {
        method: 'POST',
        headers: {'Content-Type': 'text/plain;charset=utf-8'},
        body: JSON.stringify(payload),
      });

      const responseText = await response.text();
      const parsed = parseAppsScriptResponse(responseText, response.ok);

      if (!parsed.ok) {
        setSubmitError(
          parsed.errorMessage || 'Unable to submit your nomination at this time. Please try again.',
        );
        return;
      }

      setConfirmation({
        refNumber: parsed.refNumber || 'B101-2027-RECORDED',
        nomineeName: payload.nomineeName,
        nominatorName: payload.nominatorName,
        areaOfContribution: payload.areaOfContribution,
        attachedFileName: payload.fileName,
        mode,
      });
      window.scrollTo({top: 0, behavior: 'smooth'});
    } catch {
      setSubmitError(
        'A network error occurred while submitting your nomination. Please check your connection and try again.',
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleStartNewNomination = () => {
    setFormState(createInitialNominationState());
    setErrors({});
    setFileSizeBytes(0);
    setFileError(null);
    setSubmitError(null);
    setConfirmation(null);
    setCopiedRef(false);
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  const handleCopyReference = async () => {
    if (!confirmation) {
      return;
    }
    try {
      await navigator.clipboard.writeText(confirmation.refNumber);
      setCopiedRef(true);
      setTimeout(() => setCopiedRef(false), 2500);
    } catch {
      setCopiedRef(false);
    }
  };

  const isSelf = mode === 'self';
  const storyWordCount = countWords(formState.story);
  const visionWordCount = countWords(formState.vision2047);

  const fieldBorder = (key: keyof NominationFormState) =>
    errors[key] ? 'border-[#991B1B]' : 'border-[#102A50]/18';

  return (
    <div className="bg-[#F7F5EF]">
      {/* PAGE HEADER BANNER */}
      <section className="relative overflow-hidden bg-[#102A50] text-[#FFFFFF] py-16 md:py-24 border-b border-[#B38A4A]/25">
        <div
          className="absolute -right-24 top-1/2 -translate-y-1/2 pointer-events-none"
          aria-hidden="true"
        >
          <AshokaWatermark className="w-[380px] h-[380px] sm:w-[480px] sm:h-[480px] text-[#F7F5EF] opacity-[0.05]" />
        </div>
        <div className="relative max-w-[1100px] mx-auto px-5 sm:px-8">
          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-3 mb-5">
              <TricolorHairline variant="editorial" onDark />
              <span className="text-xs font-sans font-semibold tracking-[0.2em] uppercase text-[#B38A4A]">
                2027 EDITION · OFFICIAL NOMINATION PORTAL
              </span>
            </div>
            <h1 className="font-serif text-3xl sm:text-5xl font-bold text-[#FFFFFF] tracking-tight leading-[1.15]">
              {isSelf ? 'Nominate Yourself' : 'Endorse a Visionary'}
            </h1>
            <p className="mt-4 text-base sm:text-lg text-[#FFFFFF]/84 max-w-[64ch] leading-[1.72]">
              {isSelf
                ? 'Share your journey, measurable achievements, and vision for Bharat@2047 to be considered for BHARAT 101 XTRAORDINAIRES™ — 2027 Edition.'
                : 'Recommend an extraordinary Indian visionary whose work, ideas and leadership are influencing, shaping and building Bharat@2047.'}
            </p>

            <div
              role="note"
              className="mt-6 inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-[#FFFFFF]/6 border border-[#B38A4A]/45 text-[#FFFFFF]"
            >
              <ShieldCheck
                className="w-4 h-4 text-[#B38A4A] shrink-0"
                strokeWidth={1.5}
                aria-hidden="true"
              />
              <p className="text-xs sm:text-sm font-medium text-[#FFFFFF]">
                Self-nominations &amp; third-party endorsements welcome · Zero Nomination Fee ·
                Merit-based selection
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* MAIN CONTENT: CONFIRMATION CARD OR 2-TAB ROUTE SELECTOR + FORM */}
      <section ref={formTopRef} className="py-16 md:py-24">
        <div className="max-w-[1000px] mx-auto px-5 sm:px-8">
          {confirmation ? (
            /* AFTER SUBMISSION CONFIRMATION CARD */
            <div
              role="status"
              aria-live="polite"
              data-testid="nomination-confirmation"
              className="bg-[#FFFFFF] border border-[#B38A4A]/45 rounded-2xl p-8 sm:p-12"
            >
              <div className="flex items-center gap-3 text-[#B38A4A]">
                <CheckCircle2
                  className="w-6 h-6 text-[#059669]"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <span className="text-xs font-sans font-semibold tracking-[0.2em] uppercase">
                  NOMINATION OFFICIALLY RECORDED
                </span>
              </div>

              <h2 className="mt-4 font-serif text-2xl sm:text-4xl font-bold text-[#102A50] tracking-tight leading-[1.15]">
                Your nomination has been received!
              </h2>

              <p
                data-testid="confirmation-exact-message"
                className="mt-4 text-[15.5px] sm:text-base text-[#222222] leading-[1.78]"
              >
                Your nomination has been received! Thank you for contributing to the discovery of
                extraordinary Indians who are influencing, shaping and building Bharat@2047.
                Submission does not guarantee selection.
              </p>

              <div className="w-16 h-px bg-[#B38A4A] my-7" aria-hidden="true" />

              {/* Prominent Reference Number Plate */}
              <div className="bg-[#102A50] text-[#FFFFFF] rounded-t-xl border border-[#B38A4A]/50 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
                <div>
                  <p className="text-[11px] font-sans font-semibold tracking-[0.22em] uppercase text-[#E0BE6F]">
                    UNIQUE NOMINATION REFERENCE NUMBER
                  </p>
                  <p
                    data-testid="nomination-ref-number"
                    className="mt-2 font-serif text-2xl sm:text-3xl font-bold tracking-[0.06em] text-[#FFFFFF] tabular-nums"
                  >
                    {confirmation.refNumber}
                  </p>
                  <p className="mt-2 text-xs text-[#FFFFFF]/75">
                    Nominee: {confirmation.nomineeName} · {confirmation.areaOfContribution} ·{' '}
                    {confirmation.mode === 'self'
                      ? 'Self-Nomination'
                      : `Endorsed by ${confirmation.nominatorName}`}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleCopyReference}
                  className="self-start sm:self-center inline-flex items-center justify-center gap-2 min-h-[42px] px-5 py-2 rounded-full border border-[#E0BE6F]/70 hover:bg-[#B38A4A] text-[#E0BE6F] hover:text-[#FFFFFF] text-xs font-semibold tracking-[0.12em] uppercase whitespace-nowrap transition-colors cursor-pointer"
                >
                  {copiedRef ? (
                    <>
                      <Check className="w-4 h-4" aria-hidden="true" />
                      <span>COPIED</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" aria-hidden="true" />
                      <span>COPY REFERENCE</span>
                    </>
                  )}
                </button>
              </div>

              {/* Supporting Document Upload Status Strip */}
              <div
                data-testid="confirmation-document-status"
                className={`px-6 py-3.5 sm:px-8 rounded-b-xl border-x border-b flex items-center gap-2.5 text-sm ${
                  confirmation.attachedFileName
                    ? 'bg-[#ECFDF5] border-[#059669]/35 text-[#065F46]'
                    : 'bg-[#F7F5EF] border-[#102A50]/15 text-[#475569]'
                }`}
              >
                {confirmation.attachedFileName ? (
                  <CheckCircle2 className="w-4 h-4 text-[#059669] shrink-0" aria-hidden="true" />
                ) : (
                  <FileText className="w-4 h-4 text-[#475569]/80 shrink-0" aria-hidden="true" />
                )}
                <p className="font-medium break-words">
                  {formatSupportingDocumentStatus(confirmation.attachedFileName)}
                </p>
              </div>

              <div className="mt-7 text-sm text-[#475569] leading-relaxed">
                <p>
                  The programme secretariat may reach out if additional verification details are
                  needed. The selected cohort will be announced on{' '}
                  <strong className="font-semibold text-[#102A50] tabular-nums">
                    05 March 2027
                  </strong>
                  .
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-[#B38A4A]/25 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                <button
                  type="button"
                  onClick={handleStartNewNomination}
                  className="group inline-flex items-center justify-center gap-2 min-h-[46px] px-7 py-3 rounded-full bg-[#B38A4A] hover:bg-[#9B753B] text-[#FFFFFF] text-xs font-semibold tracking-[0.12em] uppercase whitespace-nowrap transition-colors duration-150 cursor-pointer"
                >
                  <span>SUBMIT ANOTHER NOMINATION</span>
                  <ArrowRight
                    className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('home')}
                  className="inline-flex items-center justify-center min-h-[46px] px-7 py-3 rounded-full border border-[#102A50]/30 hover:border-[#102A50] text-[#102A50] text-xs font-semibold tracking-[0.12em] uppercase whitespace-nowrap transition-colors duration-150 cursor-pointer"
                >
                  RETURN TO HOME
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-7">
              {/* CLEAN 2-TAB ROUTE SELECTOR */}
              <div
                role="tablist"
                aria-label="Nomination Route"
                className="bg-[#FFFFFF] border border-[#102A50]/12 rounded-2xl p-2 grid grid-cols-1 sm:grid-cols-2 gap-2"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={isSelf}
                  data-testid="tab-self-nomination"
                  onClick={() => handleModeChange('self')}
                  className={`flex items-center justify-center gap-2.5 min-h-[54px] px-5 py-3 rounded-xl text-sm font-semibold transition-colors duration-150 cursor-pointer ${
                    isSelf
                      ? 'bg-[#102A50] text-[#FFFFFF]'
                      : 'bg-transparent text-[#102A50] hover:bg-[#F7F5EF]'
                  }`}
                >
                  <UserCheck
                    className="w-4 h-4 shrink-0 text-[#B38A4A]"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                  <span>Nominate Yourself (Self-Nomination)</span>
                </button>

                <button
                  type="button"
                  role="tab"
                  aria-selected={!isSelf}
                  data-testid="tab-third-party-endorsement"
                  onClick={() => handleModeChange('endorse')}
                  className={`flex items-center justify-center gap-2.5 min-h-[54px] px-5 py-3 rounded-xl text-sm font-semibold transition-colors duration-150 cursor-pointer ${
                    !isSelf
                      ? 'bg-[#102A50] text-[#FFFFFF]'
                      : 'bg-transparent text-[#102A50] hover:bg-[#F7F5EF]'
                  }`}
                >
                  <Users
                    className="w-4 h-4 shrink-0 text-[#B38A4A]"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                  <span>Endorse a Visionary (Third-Party Endorsement)</span>
                </button>
              </div>

              {/* Top Utility Bar */}
              <div className="bg-[#FFFFFF] border border-[#102A50]/12 rounded-xl px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <p className="text-xs sm:text-sm text-[#475569]">
                  Fields marked with{' '}
                  <span className="text-[#991B1B] font-semibold" aria-hidden="true">
                    *
                  </span>{' '}
                  are required. Review evaluation criteria before submitting.
                </p>
                <div className="flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => onNavigate('selection-framework')}
                    className="group inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.12em] uppercase text-[#102A50] hover:text-[#B38A4A] border-b border-[#B38A4A] pb-0.5 whitespace-nowrap transition-colors cursor-pointer"
                  >
                    <span>Selection Framework</span>
                    <ArrowRight
                      className="w-3.5 h-3.5 text-[#B38A4A] transition-transform duration-150 group-hover:translate-x-1"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('guidelines')}
                    className="group inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.12em] uppercase text-[#102A50] hover:text-[#B38A4A] border-b border-[#B38A4A] pb-0.5 whitespace-nowrap transition-colors cursor-pointer"
                  >
                    <span>Guidelines &amp; FAQs</span>
                    <ArrowRight
                      className="w-3.5 h-3.5 text-[#B38A4A] transition-transform duration-150 group-hover:translate-x-1"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </div>

              {/* Validation Summary Banner */}
              {Object.keys(errors).length > 0 && (
                <div
                  role="alert"
                  className="bg-[#FEF2F2] border border-[#991B1B]/35 rounded-xl px-6 py-4 flex items-start gap-3 text-sm text-[#991B1B]"
                >
                  <AlertCircle
                    className="w-5 h-5 shrink-0 mt-0.5"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                  <p>
                    Please review the highlighted fields below before submitting your nomination.
                  </p>
                </div>
              )}

              {/* ENDORSER DETAILS — Shown ONLY in Third-Party Endorsement mode */}
              {!isSelf && (
                <fieldset
                  data-testid="endorser-details-section"
                  className="bg-[#FFFFFF] border border-[#102A50]/12 rounded-2xl p-6 sm:p-9"
                >
                  <legend className="sr-only">Endorser Details</legend>
                  <div className="pb-5 border-b border-[#102A50]/10">
                    <p className="text-xs font-sans font-semibold tracking-[0.2em] uppercase text-[#B38A4A]">
                      SECTION 01 · THIRD-PARTY ENDORSEMENT
                    </p>
                    <h2 className="mt-2 font-serif text-2xl sm:text-[1.7rem] font-bold text-[#102A50] tracking-tight leading-[1.15]">
                      Endorser Details
                    </h2>
                    <p className="mt-1.5 text-sm text-[#475569]">
                      Details of the credible peer, mentor or institutional leader endorsing this
                      visionary.
                    </p>
                  </div>

                  <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="field-nominatorName"
                        className="block text-xs font-semibold tracking-[0.1em] uppercase text-[#102A50] mb-2"
                      >
                        Full Name <span className="text-[#991B1B]">*</span>
                      </label>
                      <input
                        id="field-nominatorName"
                        name="nominatorName"
                        type="text"
                        required
                        value={formState.nominatorName}
                        onChange={(e) => updateField('nominatorName', e.target.value)}
                        placeholder="e.g., Dr. Arvind Mehta"
                        aria-invalid={Boolean(errors.nominatorName)}
                        className={`${INPUT_BASE_CLASS} ${fieldBorder('nominatorName')}`}
                      />
                      {errors.nominatorName && (
                        <p className="mt-1.5 text-xs text-[#991B1B]">{errors.nominatorName}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="field-nominatorDesignation"
                        className="block text-xs font-semibold tracking-[0.1em] uppercase text-[#102A50] mb-2"
                      >
                        Designation / Profession <span className="text-[#991B1B]">*</span>
                      </label>
                      <input
                        id="field-nominatorDesignation"
                        name="nominatorDesignation"
                        type="text"
                        required
                        value={formState.nominatorDesignation}
                        onChange={(e) => updateField('nominatorDesignation', e.target.value)}
                        placeholder="e.g., Professor / Managing Director"
                        aria-invalid={Boolean(errors.nominatorDesignation)}
                        className={`${INPUT_BASE_CLASS} ${fieldBorder('nominatorDesignation')}`}
                      />
                      {errors.nominatorDesignation && (
                        <p className="mt-1.5 text-xs text-[#991B1B]">
                          {errors.nominatorDesignation}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="field-nominatorOrg"
                        className="block text-xs font-semibold tracking-[0.1em] uppercase text-[#102A50] mb-2"
                      >
                        Organisation / Institution{' '}
                        <span className="text-[#475569] font-normal normal-case tracking-normal">
                          (Optional)
                        </span>
                      </label>
                      <input
                        id="field-nominatorOrg"
                        name="nominatorOrg"
                        type="text"
                        value={formState.nominatorOrg}
                        onChange={(e) => updateField('nominatorOrg', e.target.value)}
                        placeholder="Institution, company or association name"
                        className={`${INPUT_BASE_CLASS} ${fieldBorder('nominatorOrg')}`}
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="field-nominatorCity"
                        className="block text-xs font-semibold tracking-[0.1em] uppercase text-[#102A50] mb-2"
                      >
                        City &amp; State <span className="text-[#991B1B]">*</span>
                      </label>
                      <input
                        id="field-nominatorCity"
                        name="nominatorCity"
                        type="text"
                        required
                        value={formState.nominatorCity}
                        onChange={(e) => updateField('nominatorCity', e.target.value)}
                        placeholder="e.g., Bengaluru, Karnataka"
                        aria-invalid={Boolean(errors.nominatorCity)}
                        className={`${INPUT_BASE_CLASS} ${fieldBorder('nominatorCity')}`}
                      />
                      {errors.nominatorCity && (
                        <p className="mt-1.5 text-xs text-[#991B1B]">{errors.nominatorCity}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="field-nominatorEmail"
                        className="block text-xs font-semibold tracking-[0.1em] uppercase text-[#102A50] mb-2"
                      >
                        Email Address <span className="text-[#991B1B]">*</span>
                      </label>
                      <input
                        id="field-nominatorEmail"
                        name="nominatorEmail"
                        type="email"
                        required
                        value={formState.nominatorEmail}
                        onChange={(e) => updateField('nominatorEmail', e.target.value)}
                        placeholder="name@domain.org"
                        aria-invalid={Boolean(errors.nominatorEmail)}
                        className={`${INPUT_BASE_CLASS} ${fieldBorder('nominatorEmail')}`}
                      />
                      {errors.nominatorEmail && (
                        <p className="mt-1.5 text-xs text-[#991B1B]">{errors.nominatorEmail}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="field-nominatorMobile"
                        className="block text-xs font-semibold tracking-[0.1em] uppercase text-[#102A50] mb-2"
                      >
                        Mobile Number <span className="text-[#991B1B]">*</span>
                      </label>
                      <input
                        id="field-nominatorMobile"
                        name="nominatorMobile"
                        type="tel"
                        required
                        value={formState.nominatorMobile}
                        onChange={(e) => updateField('nominatorMobile', e.target.value)}
                        placeholder="e.g., +91 98XXXXXXXX"
                        aria-invalid={Boolean(errors.nominatorMobile)}
                        className={`${INPUT_BASE_CLASS} ${fieldBorder('nominatorMobile')}`}
                      />
                      {errors.nominatorMobile && (
                        <p className="mt-1.5 text-xs text-[#991B1B]">{errors.nominatorMobile}</p>
                      )}
                    </div>

                    <div className="md:col-span-2">
                      <label
                        htmlFor="field-relationship"
                        className="block text-xs font-semibold tracking-[0.1em] uppercase text-[#102A50] mb-2"
                      >
                        Relationship with the Nominee <span className="text-[#991B1B]">*</span>
                      </label>
                      <input
                        id="field-relationship"
                        name="relationship"
                        type="text"
                        required
                        value={formState.relationship}
                        onChange={(e) => updateField('relationship', e.target.value)}
                        placeholder="e.g., Industry peer, academic mentor, institutional partner, community collaborator"
                        aria-invalid={Boolean(errors.relationship)}
                        className={`${INPUT_BASE_CLASS} ${fieldBorder('relationship')}`}
                      />
                      {errors.relationship && (
                        <p className="mt-1.5 text-xs text-[#991B1B]">{errors.relationship}</p>
                      )}
                    </div>
                  </div>
                </fieldset>
              )}

              {/* NOMINEE / YOUR DETAILS (Always Visible) */}
              <fieldset
                data-testid="nominee-details-section"
                className="bg-[#FFFFFF] border border-[#102A50]/12 rounded-2xl p-6 sm:p-9"
              >
                <legend className="sr-only">
                  {isSelf ? 'Your Details (Self-Nominee)' : 'Nominee Details'}
                </legend>
                <div className="pb-5 border-b border-[#102A50]/10">
                  <p className="text-xs font-sans font-semibold tracking-[0.2em] uppercase text-[#B38A4A]">
                    {isSelf ? 'SECTION 01 · SELF-NOMINEE PROFILE' : 'SECTION 02 · NOMINEE PROFILE'}
                  </p>
                  <h2 className="mt-2 font-serif text-2xl sm:text-[1.7rem] font-bold text-[#102A50] tracking-tight leading-[1.15]">
                    {isSelf ? 'Your Details (Self-Nomination)' : 'Nominee Details'}
                  </h2>
                  <p className="mt-1.5 text-sm text-[#475569]">
                    {isSelf
                      ? 'Provide your professional and contact details for independent verification.'
                      : 'Details of the extraordinary Indian visionary being endorsed for the 2027 Edition.'}
                  </p>
                </div>

                <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="field-nomineeName"
                      className="block text-xs font-semibold tracking-[0.1em] uppercase text-[#102A50] mb-2"
                    >
                      Full Name <span className="text-[#991B1B]">*</span>
                    </label>
                    <input
                      id="field-nomineeName"
                      name="nomineeName"
                      type="text"
                      required
                      value={formState.nomineeName}
                      onChange={(e) => updateField('nomineeName', e.target.value)}
                      placeholder={isSelf ? 'Your full name' : 'Full name of the nominee'}
                      aria-invalid={Boolean(errors.nomineeName)}
                      className={`${INPUT_BASE_CLASS} ${fieldBorder('nomineeName')}`}
                    />
                    {errors.nomineeName && (
                      <p className="mt-1.5 text-xs text-[#991B1B]">{errors.nomineeName}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="field-nomineeDesignation"
                      className="block text-xs font-semibold tracking-[0.1em] uppercase text-[#102A50] mb-2"
                    >
                      Designation / Profession <span className="text-[#991B1B]">*</span>
                    </label>
                    <input
                      id="field-nomineeDesignation"
                      name="nomineeDesignation"
                      type="text"
                      required
                      value={formState.nomineeDesignation}
                      onChange={(e) => updateField('nomineeDesignation', e.target.value)}
                      placeholder="e.g., Founder & Chief Scientist"
                      aria-invalid={Boolean(errors.nomineeDesignation)}
                      className={`${INPUT_BASE_CLASS} ${fieldBorder('nomineeDesignation')}`}
                    />
                    {errors.nomineeDesignation && (
                      <p className="mt-1.5 text-xs text-[#991B1B]">{errors.nomineeDesignation}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="field-nomineeOrg"
                      className="block text-xs font-semibold tracking-[0.1em] uppercase text-[#102A50] mb-2"
                    >
                      Organisation / Enterprise{' '}
                      <span className="text-[#475569] font-normal normal-case tracking-normal">
                        (Optional)
                      </span>
                    </label>
                    <input
                      id="field-nomineeOrg"
                      name="nomineeOrg"
                      type="text"
                      value={formState.nomineeOrg}
                      onChange={(e) => updateField('nomineeOrg', e.target.value)}
                      placeholder="Enterprise, institution or initiative"
                      className={`${INPUT_BASE_CLASS} ${fieldBorder('nomineeOrg')}`}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="field-nomineeCity"
                      className="block text-xs font-semibold tracking-[0.1em] uppercase text-[#102A50] mb-2"
                    >
                      City &amp; State <span className="text-[#991B1B]">*</span>
                    </label>
                    <input
                      id="field-nomineeCity"
                      name="nomineeCity"
                      type="text"
                      required
                      value={formState.nomineeCity}
                      onChange={(e) => updateField('nomineeCity', e.target.value)}
                      placeholder="e.g., Pune, Maharashtra (or City, Country if abroad)"
                      aria-invalid={Boolean(errors.nomineeCity)}
                      className={`${INPUT_BASE_CLASS} ${fieldBorder('nomineeCity')}`}
                    />
                    {errors.nomineeCity && (
                      <p className="mt-1.5 text-xs text-[#991B1B]">{errors.nomineeCity}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="field-nomineeEmail"
                      className="block text-xs font-semibold tracking-[0.1em] uppercase text-[#102A50] mb-2"
                    >
                      Email Address <span className="text-[#991B1B]">*</span>
                    </label>
                    <input
                      id="field-nomineeEmail"
                      name="nomineeEmail"
                      type="email"
                      required
                      value={formState.nomineeEmail}
                      onChange={(e) => updateField('nomineeEmail', e.target.value)}
                      placeholder={isSelf ? 'you@domain.org' : 'nominee@domain.org'}
                      aria-invalid={Boolean(errors.nomineeEmail)}
                      className={`${INPUT_BASE_CLASS} ${fieldBorder('nomineeEmail')}`}
                    />
                    {errors.nomineeEmail && (
                      <p className="mt-1.5 text-xs text-[#991B1B]">{errors.nomineeEmail}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="field-nomineeMobile"
                      className="block text-xs font-semibold tracking-[0.1em] uppercase text-[#102A50] mb-2"
                    >
                      Mobile Number <span className="text-[#991B1B]">*</span>
                    </label>
                    <input
                      id="field-nomineeMobile"
                      name="nomineeMobile"
                      type="tel"
                      required
                      value={formState.nomineeMobile}
                      onChange={(e) => updateField('nomineeMobile', e.target.value)}
                      placeholder="e.g., +91 98XXXXXXXX"
                      aria-invalid={Boolean(errors.nomineeMobile)}
                      className={`${INPUT_BASE_CLASS} ${fieldBorder('nomineeMobile')}`}
                    />
                    {errors.nomineeMobile && (
                      <p className="mt-1.5 text-xs text-[#991B1B]">{errors.nomineeMobile}</p>
                    )}
                  </div>

                  <div className="md:col-span-2">
                    <label
                      htmlFor="field-nomineeWebsite"
                      className="block text-xs font-semibold tracking-[0.1em] uppercase text-[#102A50] mb-2"
                    >
                      Website / LinkedIn Profile{' '}
                      <span className="text-[#475569] font-normal normal-case tracking-normal">
                        (Optional)
                      </span>
                    </label>
                    <input
                      id="field-nomineeWebsite"
                      name="nomineeWebsite"
                      type="url"
                      value={formState.nomineeWebsite}
                      onChange={(e) => updateField('nomineeWebsite', e.target.value)}
                      placeholder="https://linkedin.com/in/... or official website URL"
                      className={`${INPUT_BASE_CLASS} ${fieldBorder('nomineeWebsite')}`}
                    />
                  </div>
                </div>
              </fieldset>

              {/* AREA OF CONTRIBUTION */}
              <fieldset
                id="field-areaOfContribution"
                tabIndex={-1}
                className="bg-[#FFFFFF] border border-[#102A50]/12 rounded-2xl p-6 sm:p-9 focus:outline-none"
              >
                <legend className="sr-only">Area of Contribution</legend>
                <div className="pb-5 border-b border-[#102A50]/10">
                  <p className="text-xs font-sans font-semibold tracking-[0.2em] uppercase text-[#B38A4A]">
                    DOMAIN CLASSIFICATION
                  </p>
                  <h2 className="mt-2 font-serif text-2xl sm:text-[1.7rem] font-bold text-[#102A50] tracking-tight leading-[1.15]">
                    Area of Contribution <span className="text-[#991B1B]">*</span>
                  </h2>
                  <p className="mt-1.5 text-sm text-[#475569]">
                    Select the primary sphere that best represents{' '}
                    {isSelf ? 'your work.' : 'the nominee’s work.'}
                  </p>
                </div>

                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {AREAS_OF_CONTRIBUTION.map((area, idx) => {
                    const isSelected = formState.areaOfContribution === area;
                    const isLast = idx === AREAS_OF_CONTRIBUTION.length - 1;
                    return (
                      <label
                        key={area}
                        className={`flex items-center gap-3.5 px-5 py-3.5 rounded-xl border cursor-pointer transition-colors duration-150 ${
                          isLast ? 'sm:col-span-2' : ''
                        } ${
                          isSelected
                            ? 'bg-[#102A50] text-[#FFFFFF] border-[#102A50]'
                            : 'bg-[#F7F5EF] text-[#102A50] border-[#102A50]/14 hover:border-[#B38A4A]'
                        }`}
                      >
                        <input
                          type="radio"
                          name="areaOfContribution"
                          value={area}
                          checked={isSelected}
                          onChange={(e) => updateField('areaOfContribution', e.target.value)}
                          className="w-4 h-4 accent-[#B38A4A] shrink-0"
                        />
                        <span className="text-sm font-medium leading-snug">{area}</span>
                      </label>
                    );
                  })}
                </div>
                {errors.areaOfContribution && (
                  <p className="mt-3 text-xs text-[#991B1B]">{errors.areaOfContribution}</p>
                )}
              </fieldset>

              {/* THE EXTRAORDINARY STORY & VISION FOR BHARAT@2047 */}
              <fieldset className="bg-[#FFFFFF] border border-[#102A50]/12 rounded-2xl p-6 sm:p-9">
                <legend className="sr-only">The Extraordinary Story and Vision for Bharat@2047</legend>
                <div className="pb-5 border-b border-[#102A50]/10">
                  <p className="text-xs font-sans font-semibold tracking-[0.2em] uppercase text-[#B38A4A]">
                    NARRATIVE &amp; FUTURE RELEVANCE
                  </p>
                  <h2 className="mt-2 font-serif text-2xl sm:text-[1.7rem] font-bold text-[#102A50] tracking-tight leading-[1.15]">
                    The Extraordinary Story &amp; Vision for Bharat@2047{' '}
                    <span className="text-[#991B1B]">*</span>
                  </h2>
                  <p className="mt-1.5 text-sm text-[#475569] leading-relaxed">
                    Share a clear narrative describing{' '}
                    <strong className="font-semibold text-[#102A50]">
                      journey, achievements, struggles, measurable impact, and originality
                    </strong>
                    , followed by the long-term Vision for Bharat@2047.
                  </p>
                </div>

                <div className="mt-6 space-y-6">
                  <div>
                    <div className="flex items-center justify-between gap-4 mb-2">
                      <label
                        htmlFor="field-story"
                        className="block text-xs font-semibold tracking-[0.1em] uppercase text-[#102A50]"
                      >
                        Journey, Achievements &amp; Impact <span className="text-[#991B1B]">*</span>
                      </label>
                      <span className="text-xs text-[#475569] tabular-nums">
                        {storyWordCount} {storyWordCount === 1 ? 'word' : 'words'}
                      </span>
                    </div>
                    <textarea
                      id="field-story"
                      name="story"
                      rows={7}
                      required
                      value={formState.story}
                      onChange={(e) => updateField('story', e.target.value)}
                      placeholder="Describe the journey, key breakthroughs, challenges overcome, demonstrable achievements, and real-world impact..."
                      aria-invalid={Boolean(errors.story)}
                      className={`${INPUT_BASE_CLASS} ${fieldBorder('story')} min-h-[190px] leading-[1.72] resize-y`}
                    />
                    {errors.story && (
                      <p className="mt-1.5 text-xs text-[#991B1B]">{errors.story}</p>
                    )}
                  </div>

                  <div>
                    <div className="flex items-center justify-between gap-4 mb-2">
                      <label
                        htmlFor="field-vision2047"
                        className="block text-xs font-semibold tracking-[0.1em] uppercase text-[#102A50]"
                      >
                        Vision for Bharat@2047{' '}
                        <span className="text-[#475569] font-normal normal-case tracking-normal">
                          (Recommended · Included in official dossier)
                        </span>
                      </label>
                      <span className="text-xs text-[#475569] tabular-nums">
                        {visionWordCount} {visionWordCount === 1 ? 'word' : 'words'}
                      </span>
                    </div>
                    <textarea
                      id="field-vision2047"
                      name="vision2047"
                      rows={4}
                      value={formState.vision2047}
                      onChange={(e) => updateField('vision2047', e.target.value)}
                      placeholder="How does this work, enterprise, research or leadership help shape a future-ready Bharat@2047?"
                      className={`${INPUT_BASE_CLASS} border-[#102A50]/18 min-h-[120px] leading-[1.72] resize-y`}
                    />
                  </div>
                </div>
              </fieldset>

              {/* SUPPORTING EVIDENCE */}
              <fieldset className="bg-[#FFFFFF] border border-[#102A50]/12 rounded-2xl p-6 sm:p-9">
                <legend className="sr-only">Supporting Evidence</legend>
                <div className="pb-5 border-b border-[#102A50]/10">
                  <p className="text-xs font-sans font-semibold tracking-[0.2em] uppercase text-[#B38A4A]">
                    VERIFICATION DOSSIER
                  </p>
                  <h2 className="mt-2 font-serif text-2xl sm:text-[1.7rem] font-bold text-[#102A50] tracking-tight leading-[1.15]">
                    Supporting Evidence
                  </h2>
                  <p className="mt-1.5 text-sm text-[#475569]">
                    Optional public references, media coverage, publications and supporting file for
                    independent verification.
                  </p>
                </div>

                <div className="mt-6 space-y-6">
                  <div>
                    <label
                      htmlFor="field-supportingLinks"
                      className="block text-xs font-semibold tracking-[0.1em] uppercase text-[#102A50] mb-2"
                    >
                      Website, Media Links, Awards &amp; Recognitions{' '}
                      <span className="text-[#475569] font-normal normal-case tracking-normal">
                        (Optional)
                      </span>
                    </label>
                    <textarea
                      id="field-supportingLinks"
                      name="supportingLinks"
                      rows={3}
                      value={formState.supportingLinks}
                      onChange={(e) => updateField('supportingLinks', e.target.value)}
                      placeholder="Paste links to articles, publications, institutional profiles, awards or recognitions (one per line)"
                      className={`${INPUT_BASE_CLASS} ${fieldBorder('supportingLinks')} leading-relaxed resize-y`}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="field-supportingFile"
                      className="block text-xs font-semibold tracking-[0.1em] uppercase text-[#102A50] mb-2"
                    >
                      Upload Supporting Document — CV / Profile / Report{' '}
                      <span className="text-[#475569] font-normal normal-case tracking-normal">
                        (Optional · PDF, DOC, DOCX, JPG, PNG · Max 5 MB)
                      </span>
                    </label>

                    <div className="bg-[#F7F5EF] border border-dashed border-[#102A50]/25 rounded-xl p-6">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div className="flex items-start gap-3">
                          <Upload
                            className="w-5 h-5 text-[#B38A4A] shrink-0 mt-0.5"
                            strokeWidth={1.5}
                            aria-hidden="true"
                          />
                          <div>
                            <p className="text-sm font-semibold text-[#102A50]">
                              {formState.fileName
                                ? 'Replace the attached supporting file'
                                : 'Attach a single supporting file'}
                            </p>
                            <p className="text-xs text-[#475569] mt-0.5">
                              Accepted formats: PDF, DOC, DOCX, JPG, PNG up to 5 MB.
                            </p>
                          </div>
                        </div>
                        <label
                          htmlFor="field-supportingFile"
                          className="inline-flex items-center justify-center min-h-[42px] px-5 py-2 rounded-full bg-[#FFFFFF] hover:bg-[#102A50] text-[#102A50] hover:text-[#FFFFFF] border border-[#102A50]/25 text-xs font-semibold tracking-[0.1em] uppercase whitespace-nowrap transition-colors duration-150 cursor-pointer shrink-0"
                        >
                          {formState.fileName ? 'Change File' : 'Choose File'}
                        </label>
                      </div>

                      <input
                        ref={fileInputRef}
                        id="field-supportingFile"
                        name="supportingFile"
                        type="file"
                        accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
                        onChange={handleFileChange}
                        className="sr-only"
                      />
                    </div>

                    {/* Red Validation Error Message (Oversized >5MB or Unsupported Format) */}
                    {fileError && (
                      <div
                        role="alert"
                        data-testid="file-upload-error"
                        className="mt-3 bg-[#FEF2F2] border border-[#DC2626]/40 rounded-xl px-4 py-3.5 flex items-start gap-3 text-sm text-[#991B1B]"
                      >
                        <AlertCircle
                          className="w-4 h-4 text-[#DC2626] shrink-0 mt-0.5"
                          strokeWidth={1.5}
                          aria-hidden="true"
                        />
                        <p className="font-medium leading-snug">{fileError}</p>
                      </div>
                    )}

                    {/* Green Document Attached Confirmation Card */}
                    {formState.fileName && !fileError && (
                      <div
                        role="status"
                        aria-live="polite"
                        data-testid="file-attached-card"
                        className="mt-3 bg-[#ECFDF5] border border-[#059669]/40 rounded-xl px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                      >
                        <div className="flex items-start gap-3 min-w-0">
                          <CheckCircle2
                            className="w-5 h-5 text-[#059669] shrink-0 mt-0.5"
                            strokeWidth={1.5}
                            aria-hidden="true"
                          />
                          <div className="min-w-0">
                            <p className="text-xs font-sans font-semibold tracking-[0.14em] uppercase text-[#047857]">
                              Document Attached Successfully
                            </p>
                            <p className="mt-1 text-sm font-semibold text-[#064E3B] break-all">
                              {formState.fileName}
                            </p>
                            <p className="mt-0.5 text-xs text-[#065F46]/85 tabular-nums">
                              File size: {formatFileSize(fileSizeBytes)}
                            </p>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={clearSelectedFile}
                          aria-label={`Remove ${formState.fileName}`}
                          className="self-start sm:self-center inline-flex items-center gap-1.5 min-h-[36px] px-3.5 py-1.5 rounded-full bg-[#FFFFFF] border border-[#059669]/35 hover:border-[#991B1B] hover:bg-[#FEF2F2] text-xs font-semibold text-[#065F46] hover:text-[#991B1B] transition-colors cursor-pointer shrink-0"
                        >
                          <X className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
                          <span>Remove</span>
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </fieldset>

              {/* DECLARATIONS */}
              <fieldset className="bg-[#FFFFFF] border border-[#102A50]/12 rounded-2xl p-6 sm:p-9">
                <legend className="sr-only">Declarations</legend>
                <div className="pb-5 border-b border-[#102A50]/10">
                  <p className="text-xs font-sans font-semibold tracking-[0.2em] uppercase text-[#B38A4A]">
                    GOVERNANCE &amp; INTEGRITY
                  </p>
                  <h2 className="mt-2 font-serif text-2xl sm:text-[1.7rem] font-bold text-[#102A50] tracking-tight leading-[1.15]">
                    Declarations <span className="text-[#991B1B]">*</span>
                  </h2>
                </div>

                <div className="mt-6 space-y-4">
                  <div
                    className={`p-5 rounded-xl border ${
                      errors.declarationGoodFaith
                        ? 'border-[#991B1B] bg-[#FEF2F2]/40'
                        : 'border-[#102A50]/12 bg-[#F7F5EF]'
                    }`}
                  >
                    <label
                      htmlFor="field-declarationGoodFaith"
                      className="flex items-start gap-3.5 cursor-pointer"
                    >
                      <input
                        id="field-declarationGoodFaith"
                        type="checkbox"
                        checked={formState.declarationGoodFaith}
                        onChange={(e) => updateField('declarationGoodFaith', e.target.checked)}
                        className="mt-1 w-4 h-4 accent-[#102A50] shrink-0"
                      />
                      <span className="text-sm sm:text-[15px] text-[#222222] leading-relaxed">
                        <strong className="font-semibold text-[#102A50]">
                          {isSelf ? 'Good-faith declaration:' : 'Endorser declaration:'}
                        </strong>{' '}
                        {isSelf
                          ? 'I confirm that I am submitting this self-nomination in good faith and that all information provided is accurate and verifiable to the best of my knowledge.'
                          : 'I confirm that I am endorsing this visionary in good faith and that the information provided is accurate to the best of my knowledge.'}
                      </span>
                    </label>
                    {errors.declarationGoodFaith && (
                      <p className="mt-2 pl-7 text-xs text-[#991B1B]">
                        {errors.declarationGoodFaith}
                      </p>
                    )}
                  </div>

                  <div
                    className={`p-5 rounded-xl border ${
                      errors.declarationConsent
                        ? 'border-[#991B1B] bg-[#FEF2F2]/40'
                        : 'border-[#102A50]/12 bg-[#F7F5EF]'
                    }`}
                  >
                    <label
                      htmlFor="field-declarationConsent"
                      className="flex items-start gap-3.5 cursor-pointer"
                    >
                      <input
                        id="field-declarationConsent"
                        type="checkbox"
                        checked={formState.declarationConsent}
                        onChange={(e) => updateField('declarationConsent', e.target.checked)}
                        className="mt-1 w-4 h-4 accent-[#102A50] shrink-0"
                      />
                      <span className="text-sm sm:text-[15px] text-[#222222] leading-relaxed">
                        <strong className="font-semibold text-[#102A50]">
                          {isSelf ? 'Verification & documentation consent:' : 'Nominee consent:'}
                        </strong>{' '}
                        {isSelf
                          ? 'I consent to independent evidence verification, jury evaluation, and official programme documentation for BHARAT 101 XTRAORDINAIRES™ — 2027.'
                          : 'I confirm that the nominee is aware or can be contacted for consent, independent verification, and programme documentation for BHARAT 101 XTRAORDINAIRES™ — 2027.'}
                      </span>
                    </label>
                    {errors.declarationConsent && (
                      <p className="mt-2 pl-7 text-xs text-[#991B1B]">
                        {errors.declarationConsent}
                      </p>
                    )}
                  </div>

                  <div
                    className={`p-5 rounded-xl border ${
                      errors.declarationNoGuarantee
                        ? 'border-[#991B1B] bg-[#FEF2F2]/40'
                        : 'border-[#102A50]/12 bg-[#F7F5EF]'
                    }`}
                  >
                    <label
                      htmlFor="field-declarationNoGuarantee"
                      className="flex items-start gap-3.5 cursor-pointer"
                    >
                      <input
                        id="field-declarationNoGuarantee"
                        type="checkbox"
                        checked={formState.declarationNoGuarantee}
                        onChange={(e) => updateField('declarationNoGuarantee', e.target.checked)}
                        className="mt-1 w-4 h-4 accent-[#102A50] shrink-0"
                      />
                      <span className="text-sm sm:text-[15px] text-[#222222] leading-relaxed">
                        <strong className="font-semibold text-[#102A50]">
                          Merit &amp; zero-fee acknowledgement:
                        </strong>{' '}
                        I understand that nomination is free, selection is strictly merit-based, and
                        submission does not guarantee selection.
                      </span>
                    </label>
                    {errors.declarationNoGuarantee && (
                      <p className="mt-2 pl-7 text-xs text-[#991B1B]">
                        {errors.declarationNoGuarantee}
                      </p>
                    )}
                  </div>
                </div>
              </fieldset>

              {/* SUBMISSION ERROR BANNER */}
              {submitError && (
                <div
                  role="alert"
                  className="bg-[#FEF2F2] border border-[#991B1B]/40 rounded-xl px-6 py-4 flex items-start gap-3 text-sm text-[#991B1B]"
                >
                  <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
                  <p>{submitError}</p>
                </div>
              )}

              {/* SUBMIT BAR */}
              <div className="bg-[#102A50] text-[#FFFFFF] border border-[#B38A4A]/25 rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                <div>
                  <p className="text-xs font-sans font-semibold tracking-[0.2em] uppercase text-[#B38A4A]">
                    READY FOR OFFICIAL RECORDING
                  </p>
                  <p className="mt-1.5 text-sm text-[#FFFFFF]/82">
                    A unique nomination reference number will be generated immediately upon
                    submission.
                  </p>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="group inline-flex items-center justify-center gap-2.5 min-h-[48px] px-8 py-3 rounded-full bg-[#B38A4A] hover:bg-[#9B753B] disabled:opacity-65 text-[#FFFFFF] text-xs sm:text-sm font-semibold tracking-[0.08em] uppercase whitespace-nowrap transition-colors duration-150 cursor-pointer disabled:cursor-not-allowed shrink-0"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" strokeWidth={1.75} aria-hidden="true" />
                      <span>SUBMITTING...</span>
                    </>
                  ) : (
                    <>
                      <span>{isSelf ? 'SUBMIT SELF-NOMINATION' : 'SUBMIT ENDORSEMENT'}</span>
                      <ArrowRight
                        className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1"
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                    </>
                  )}
                </button>
              </div>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
