// Exact same Google Apps Script Web App URL used for official nomination submissions:
export const TOP_NOMINATIONS_APPS_SCRIPT_URL =
  'https://script.google.com/macros/s/AKfycbwFOcn_Ho_za_EAUVGIm7pUIKCCPhXdBCmha-ihh9xB9AbZdisgpnVU18hT1Y6-NUhB/exec';

/**
 * Strictly public fields allowed on the "Our Top Nominations for 2027" showcase.
 * Sensitive details (phone, email, CV links) are intentionally excluded.
 */
export interface TopNomination {
  unrNumber: string;
  fullName: string;
  sector: string;
  pastAchievements: string;
  presentProfile: string;
  futurePlans: string;
}

function asCleanString(value: unknown): string {
  if (typeof value === 'string') {
    return value.trim();
  }
  if (typeof value === 'number' && Number.isFinite(value)) {
    return String(value).trim();
  }
  return '';
}

/**
 * Safely parses a JSON payload from GET APPS_SCRIPT_URL (`{ nominations: [...] }`)
 * and extracts ONLY the 6 approved public fields per nominee.
 */
export function parseTopNominationsResponse(raw: unknown): TopNomination[] {
  if (!raw || typeof raw !== 'object') {
    return [];
  }

  const record = raw as Record<string, unknown>;
  const list = Array.isArray(record.nominations) ? record.nominations : [];

  const sanitized: TopNomination[] = [];
  for (const item of list) {
    if (!item || typeof item !== 'object') {
      continue;
    }
    const row = item as Record<string, unknown>;
    const unrNumber = asCleanString(row.unrNumber);
    const fullName = asCleanString(row.fullName);
    const sector = asCleanString(row.sector);
    const pastAchievements = asCleanString(row.pastAchievements);
    const presentProfile = asCleanString(row.presentProfile);
    const futurePlans = asCleanString(row.futurePlans);

    if (!unrNumber && !fullName) {
      continue;
    }

    sanitized.push({
      unrNumber,
      fullName,
      sector,
      pastAchievements,
      presentProfile,
      futurePlans,
    });
  }

  return sanitized;
}

/**
 * Extracts a deduplicated, alphabetically sorted list of sectors from approved nominations.
 */
export function extractUniqueSectors(nominations: readonly TopNomination[]): string[] {
  const sectors = new Set<string>();
  for (const nominee of nominations) {
    if (nominee.sector) {
      sectors.add(nominee.sector);
    }
  }
  return Array.from(sectors).sort((a, b) => a.localeCompare(b));
}

/**
 * Filters approved nominations by search query (Full Name or UNR Number) and optional Sector.
 */
export function filterTopNominations(
  nominations: readonly TopNomination[],
  searchQuery: string,
  selectedSector: string,
): TopNomination[] {
  const normalizedQuery = searchQuery.trim().toLowerCase();
  const normalizedSector = selectedSector.trim();

  return nominations.filter((nominee) => {
    const matchesSector =
      !normalizedSector ||
      normalizedSector === 'ALL' ||
      nominee.sector.toLowerCase() === normalizedSector.toLowerCase();

    if (!matchesSector) {
      return false;
    }

    if (!normalizedQuery) {
      return true;
    }

    return (
      nominee.fullName.toLowerCase().includes(normalizedQuery) ||
      nominee.unrNumber.toLowerCase().includes(normalizedQuery)
    );
  });
}
