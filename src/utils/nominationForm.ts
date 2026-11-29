export const AREAS_OF_CONTRIBUTION = [
  'Enterprise & Entrepreneurship',
  'Social Transformation',
  'Education Research & Knowledge',
  'Innovation Science & Technology',
  'Institutional & Professional Leadership',
  'Culture Sustainability & Nation Building',
  'Other / Interdisciplinary',
] as const;

export type AreaOfContribution = (typeof AREAS_OF_CONTRIBUTION)[number];

export const MAX_UPLOAD_BYTES = 5 * 1024 * 1024; // 5MB

export const ALLOWED_FILE_EXTENSIONS = ['.pdf', '.doc', '.docx', '.jpg', '.jpeg', '.png'] as const;

export const ALLOWED_MIME_TYPES = new Set<string>([
  'application/pdf',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'image/jpeg',
  'image/jpg',
  'image/png',
]);

export interface NominationFormState {
  nominatorName: string;
  nominatorDesignation: string;
  nominatorOrg: string;
  nominatorCity: string;
  nominatorEmail: string;
  nominatorMobile: string;
  relationship: string;
  nomineeName: string;
  nomineeDesignation: string;
  nomineeOrg: string;
  nomineeCity: string;
  nomineeEmail: string;
  nomineeMobile: string;
  nomineeWebsite: string;
  areaOfContribution: string;
  story: string;
  vision2047: string;
  supportingLinks: string;
  fileData: string;
  fileName: string;
  fileType: string;
  declarationGoodFaith: boolean;
  declarationConsent: boolean;
  declarationNoGuarantee: boolean;
}

export interface NominationPayload {
  nominatorName: string;
  nominatorDesignation: string;
  nominatorOrg: string;
  nominatorCity: string;
  nominatorEmail: string;
  nominatorMobile: string;
  relationship: string;
  nomineeName: string;
  nomineeDesignation: string;
  nomineeOrg: string;
  nomineeCity: string;
  nomineeEmail: string;
  nomineeMobile: string;
  nomineeWebsite: string;
  areaOfContribution: string;
  story: string;
  supportingLinks: string;
  fileData: string;
  fileName: string;
  fileType: string;
}

export type NominationFieldErrors = Partial<Record<keyof NominationFormState, string>>;

export function createInitialNominationState(): NominationFormState {
  return {
    nominatorName: '',
    nominatorDesignation: '',
    nominatorOrg: '',
    nominatorCity: '',
    nominatorEmail: '',
    nominatorMobile: '',
    relationship: '',
    nomineeName: '',
    nomineeDesignation: '',
    nomineeOrg: '',
    nomineeCity: '',
    nomineeEmail: '',
    nomineeMobile: '',
    nomineeWebsite: '',
    areaOfContribution: '',
    story: '',
    vision2047: '',
    supportingLinks: '',
    fileData: '',
    fileName: '',
    fileType: '',
    declarationGoodFaith: false,
    declarationConsent: false,
    declarationNoGuarantee: false,
  };
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function hasEnoughPhoneDigits(phone: string): boolean {
  const digits = phone.replace(/\D/g, '');
  return digits.length >= 7 && digits.length <= 15;
}

export interface ValidateNominationOptions {
  allowSelfNomination?: boolean;
}

export function normalizeSelfNominationState(state: NominationFormState): NominationFormState {
  return {
    ...state,
    nominatorName: state.nomineeName,
    nominatorDesignation: state.nomineeDesignation,
    nominatorOrg: state.nomineeOrg,
    nominatorCity: state.nomineeCity,
    nominatorEmail: state.nomineeEmail,
    nominatorMobile: state.nomineeMobile,
    relationship: 'Self-Nomination',
  };
}

export function composeStoryWithVision(story: string, vision2047?: string): string {
  const cleanStory = story.trim();
  const cleanVision = (vision2047 ?? '').trim();
  if (!cleanVision) {
    return cleanStory;
  }
  return `${cleanStory}\n\nVision for Bharat@2047:\n${cleanVision}`;
}

export function validateNominationForm(
  state: NominationFormState,
  options?: ValidateNominationOptions,
): NominationFieldErrors {
  const errors: NominationFieldErrors = {};
  const allowSelf = Boolean(options?.allowSelfNomination);

  // Part A — Endorser Details (only validated for Third-Party Endorsement)
  if (!allowSelf) {
    if (!state.nominatorName.trim()) {
      errors.nominatorName = 'Please enter the endorser’s full name.';
    }
    if (!state.nominatorDesignation.trim()) {
      errors.nominatorDesignation = 'Please enter the endorser’s designation or profession.';
    }
    if (!state.nominatorCity.trim()) {
      errors.nominatorCity = 'Please enter the endorser’s city and state.';
    }
    if (!state.nominatorEmail.trim()) {
      errors.nominatorEmail = 'Please enter the endorser’s email address.';
    } else if (!EMAIL_PATTERN.test(state.nominatorEmail.trim())) {
      errors.nominatorEmail = 'Please enter a valid email address.';
    }
    if (!state.nominatorMobile.trim()) {
      errors.nominatorMobile = 'Please enter the endorser’s mobile number.';
    } else if (!hasEnoughPhoneDigits(state.nominatorMobile)) {
      errors.nominatorMobile = 'Please enter a valid mobile number (7 to 15 digits).';
    }
    if (!state.relationship.trim()) {
      errors.relationship = 'Please describe your relationship with the nominee.';
    }
  }

  // Nominee / Self-Nominee Details (always validated)
  if (!state.nomineeName.trim()) {
    errors.nomineeName = allowSelf
      ? 'Please enter your full name.'
      : 'Please enter the nominee’s full name.';
  }
  if (!state.nomineeDesignation.trim()) {
    errors.nomineeDesignation = allowSelf
      ? 'Please enter your designation or profession.'
      : 'Please enter the nominee’s designation or profession.';
  }
  if (!state.nomineeCity.trim()) {
    errors.nomineeCity = allowSelf
      ? 'Please enter your city and state.'
      : 'Please enter the nominee’s city and state.';
  }
  if (!state.nomineeEmail.trim()) {
    errors.nomineeEmail = allowSelf
      ? 'Please enter your email address.'
      : 'Please enter the nominee’s email address.';
  } else if (!EMAIL_PATTERN.test(state.nomineeEmail.trim())) {
    errors.nomineeEmail = 'Please enter a valid email address.';
  } else if (
    !allowSelf &&
    state.nominatorEmail.trim() &&
    state.nominatorEmail.trim().toLowerCase() === state.nomineeEmail.trim().toLowerCase()
  ) {
    errors.nomineeEmail =
      'Endorser and nominee email addresses cannot be identical — please switch to the Self-Nomination tab.';
  }
  if (!state.nomineeMobile.trim()) {
    errors.nomineeMobile = allowSelf
      ? 'Please enter your mobile number.'
      : 'Please enter the nominee’s mobile number.';
  } else if (!hasEnoughPhoneDigits(state.nomineeMobile)) {
    errors.nomineeMobile = 'Please enter a valid mobile number (7 to 15 digits).';
  }

  // Part C — Area of Contribution
  if (!state.areaOfContribution.trim()) {
    errors.areaOfContribution = 'Please select a primary area of contribution.';
  }

  // Part D — The Extraordinary Story
  if (!state.story.trim()) {
    errors.story = 'Please provide the nominee’s extraordinary story.';
  } else if (state.story.trim().length < 40) {
    errors.story =
      'Please share a fuller narrative covering the nominee’s journey, achievements, impact and vision.';
  }

  // Part F — Declarations
  if (!state.declarationGoodFaith) {
    errors.declarationGoodFaith = 'Please confirm the nominator good-faith declaration.';
  }
  if (!state.declarationConsent) {
    errors.declarationConsent = 'Please confirm that you have obtained the nominee’s consent.';
  }
  if (!state.declarationNoGuarantee) {
    errors.declarationNoGuarantee = 'Please confirm the final submission acknowledgement.';
  }

  return errors;
}

export function validateSupportingFile(file: {
  name: string;
  size: number;
  type: string;
}): string | null {
  if (file.size > MAX_UPLOAD_BYTES) {
    return `File size (${formatFileSize(file.size)}) exceeds the 5 MB limit. Please select a smaller document.`;
  }

  const lowerName = file.name.toLowerCase();
  const hasAllowedExtension = ALLOWED_FILE_EXTENSIONS.some((ext) => lowerName.endsWith(ext));
  const hasAllowedMime = file.type ? ALLOWED_MIME_TYPES.has(file.type.toLowerCase()) : false;

  if (!hasAllowedExtension && !hasAllowedMime) {
    return 'Unsupported file format. Please upload a PDF, DOC, DOCX, JPG or PNG file.';
  }
  return null;
}

export function extractBase64Payload(dataUrl: string): string {
  const commaIndex = dataUrl.indexOf(',');
  return commaIndex >= 0 ? dataUrl.slice(commaIndex + 1) : dataUrl;
}

export function buildNominationPayload(state: NominationFormState): NominationPayload {
  return {
    nominatorName: state.nominatorName.trim(),
    nominatorDesignation: state.nominatorDesignation.trim(),
    nominatorOrg: state.nominatorOrg.trim(),
    nominatorCity: state.nominatorCity.trim(),
    nominatorEmail: state.nominatorEmail.trim(),
    nominatorMobile: state.nominatorMobile.trim(),
    relationship: state.relationship.trim(),
    nomineeName: state.nomineeName.trim(),
    nomineeDesignation: state.nomineeDesignation.trim(),
    nomineeOrg: state.nomineeOrg.trim(),
    nomineeCity: state.nomineeCity.trim(),
    nomineeEmail: state.nomineeEmail.trim(),
    nomineeMobile: state.nomineeMobile.trim(),
    nomineeWebsite: state.nomineeWebsite.trim(),
    areaOfContribution: state.areaOfContribution.trim(),
    story: composeStoryWithVision(state.story, state.vision2047),
    supportingLinks: state.supportingLinks.trim(),
    fileData: state.fileData,
    fileName: state.fileName,
    fileType: state.fileType,
  };
}

export interface ParsedSubmissionResult {
  ok: boolean;
  refNumber?: string;
  errorMessage?: string;
}

export function parseAppsScriptResponse(
  rawText: string,
  httpOk: boolean,
): ParsedSubmissionResult {
  if (!httpOk) {
    return {
      ok: false,
      errorMessage:
        'We could not reach the nomination server right now. Please try submitting again in a moment.',
    };
  }

  const trimmed = rawText.trim();
  if (!trimmed) {
    return {ok: true, refNumber: 'B101-2027-PENDING'};
  }

  try {
    const parsed = JSON.parse(trimmed) as Record<string, unknown>;
    const status = typeof parsed.status === 'string' ? parsed.status.toLowerCase() : '';
    const result = typeof parsed.result === 'string' ? parsed.result.toLowerCase() : '';

    if (parsed.success === false || status === 'error' || result === 'error') {
      const serverMsg =
        typeof parsed.message === 'string'
          ? parsed.message
          : typeof parsed.error === 'string'
            ? parsed.error
            : 'Submission could not be completed. Please review your details and try again.';
      return {ok: false, errorMessage: serverMsg};
    }

    const ref =
      (typeof parsed.refNumber === 'string' && parsed.refNumber.trim()) ||
      (typeof parsed.referenceNumber === 'string' && parsed.referenceNumber.trim()) ||
      (typeof parsed.ref === 'string' && parsed.ref.trim()) ||
      'B101-2027-RECORDED';

    return {ok: true, refNumber: ref};
  } catch {
    return {
      ok: false,
      errorMessage:
        'Received an unexpected response from the nomination server. Please retry or contact the secretariat.',
    };
  }
}

export function countWords(text: string): number {
  const trimmed = text.trim();
  if (!trimmed) {
    return 0;
  }
  return trimmed.split(/\s+/).length;
}

export function formatFileSize(bytes: number): string {
  if (bytes < 1024) {
    return `${bytes} B`;
  }
  if (bytes < 1024 * 1024) {
    return `${(bytes / 1024).toFixed(1)} KB`;
  }
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function formatSupportingDocumentStatus(fileName: string): string {
  const trimmed = fileName.trim();
  if (!trimmed) {
    return 'Supporting Document: None attached';
  }
  return `Supporting Document: ${trimmed} — Uploaded ✓`;
}
