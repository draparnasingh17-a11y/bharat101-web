import {
  AlertCircle,
  ArrowRight,
  Award,
  Check,
  CheckCircle2,
  Copy,
  Filter,
  RefreshCw,
  Search,
  X,
} from 'lucide-react';
import {useCallback, useEffect, useMemo, useState} from 'react';
import {AshokaWatermark} from '../components/AshokaWatermark';
import {TricolorHairline} from '../components/TricolorRule';
import type {NominationMode, PageId} from '../utils/navigation';
import {
  TOP_NOMINATIONS_APPS_SCRIPT_URL,
  type TopNomination,
  extractUniqueSectors,
  filterTopNominations,
  parseTopNominationsResponse,
} from '../utils/topNominations';

interface TopNominationsPageProps {
  onNavigate: (page: PageId, mode?: NominationMode) => void;
}

function EditorialLoadingSkeleton() {
  return (
    <div
      data-testid="top-nominations-skeleton"
      aria-busy="true"
      aria-label="Loading official 2027 nominations"
      className="space-y-6"
    >
      {[0, 1].map((idx) => (
        <div
          key={idx}
          className="bg-[#FFFFFF] border border-[#102A50]/15 rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 animate-pulse"
        >
          {/* Left UNR Card Skeleton */}
          <div className="lg:col-span-5 bg-[#102A50] p-7 sm:p-8 flex flex-col justify-between min-h-[280px]">
            <div className="space-y-4">
              <div className="h-3.5 w-48 rounded bg-[#FFFFFF]/15" />
              <div className="h-2.5 w-52 rounded bg-[#B38A4A]/35 mt-5" />
              <div className="h-8 w-44 rounded bg-[#FFFFFF]/20" />
              <div className="h-px w-14 bg-[#B38A4A]/45" />
              <div className="h-3.5 w-56 rounded bg-[#FFFFFF]/12" />
            </div>
            <div className="mt-8 h-9 w-full rounded-lg bg-[#FFFFFF]/10" />
          </div>

          {/* Right Dossier Skeleton */}
          <div className="lg:col-span-7 p-6 sm:p-8 space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pb-5 border-b border-[#102A50]/10">
              <div className="space-y-2">
                <div className="h-2.5 w-20 rounded bg-[#B38A4A]/25" />
                <div className="h-4 w-28 rounded bg-[#102A50]/12" />
              </div>
              <div className="space-y-2">
                <div className="h-2.5 w-20 rounded bg-[#B38A4A]/25" />
                <div className="h-5 w-36 rounded bg-[#102A50]/15" />
              </div>
              <div className="space-y-2">
                <div className="h-2.5 w-16 rounded bg-[#B38A4A]/25" />
                <div className="h-4 w-28 rounded bg-[#102A50]/12" />
              </div>
            </div>
            <div className="space-y-3">
              <div className="h-2.5 w-32 rounded bg-[#B38A4A]/25" />
              <div className="h-4 w-full rounded bg-[#102A50]/10" />
              <div className="h-4 w-5/6 rounded bg-[#102A50]/10" />
            </div>
            <div className="space-y-3">
              <div className="h-2.5 w-28 rounded bg-[#B38A4A]/25" />
              <div className="h-4 w-4/5 rounded bg-[#102A50]/10" />
            </div>
            <div className="space-y-3">
              <div className="h-2.5 w-24 rounded bg-[#B38A4A]/25" />
              <div className="h-4 w-11/12 rounded bg-[#102A50]/10" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export function TopNominationsPage({onNavigate}: TopNominationsPageProps) {
  const [nominations, setNominations] = useState<TopNomination[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [fetchError, setFetchError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSector, setSelectedSector] = useState('ALL');
  const [copiedUnr, setCopiedUnr] = useState<string | null>(null);

  const loadNominations = useCallback(async () => {
    setIsLoading(true);
    setFetchError(null);
    try {
      const response = await fetch(TOP_NOMINATIONS_APPS_SCRIPT_URL, {
        method: 'GET',
      });
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      const data: unknown = await response.json();
      const parsed = parseTopNominationsResponse(data);
      setNominations(parsed);
    } catch {
      setFetchError(
        'We could not reach the Secretariat Nominations Registry right now. Please try refreshing in a moment.',
      );
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadNominations();
  }, [loadNominations]);

  const sectors = useMemo(() => extractUniqueSectors(nominations), [nominations]);

  const filteredNominations = useMemo(
    () => filterTopNominations(nominations, searchQuery, selectedSector),
    [nominations, searchQuery, selectedSector],
  );

  const handleCopyUnr = async (unr: string) => {
    try {
      await navigator.clipboard.writeText(unr);
      setCopiedUnr(unr);
      setTimeout(() => {
        setCopiedUnr((current) => (current === unr ? null : current));
      }, 2200);
    } catch {
      setCopiedUnr(null);
    }
  };

  const hasActiveFilters = searchQuery.trim().length > 0 || selectedSector !== 'ALL';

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

        <div className="relative max-w-[1180px] mx-auto px-5 sm:px-8">
          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-3 mb-5">
              <TricolorHairline variant="editorial" onDark />
              <span className="text-xs font-sans font-semibold tracking-[0.2em] uppercase text-[#B38A4A]">
                2027 EDITION · OFFICIAL SECRETARIAT SHOWCASE
              </span>
            </div>

            <h1 className="font-serif text-3xl sm:text-5xl font-bold text-[#FFFFFF] tracking-tight leading-[1.2]">
              Our Top Nominations for 2027
            </h1>

            <p className="mt-4 text-base sm:text-lg text-[#FFFFFF]/84 max-w-[66ch] leading-[1.72]">
              Admin-selected Indian visionaries whose work, resilience and long-term impact are
              helping build Bharat@2047™ — presented alongside their official Unique Nomination
              Reference (UNR) records.
            </p>
          </div>
        </div>
      </section>

      {/* SEARCH, SECTOR FILTER & APPROVED NOMINEES LIST */}
      <section className="py-16 md:py-24">
        <div className="max-w-[1180px] mx-auto px-5 sm:px-8 space-y-8">
          {/* Search Bar & Sector Filter Toolbar */}
          <div className="bg-[#FFFFFF] border border-[#102A50]/15 rounded-2xl p-4 sm:p-6 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
              {/* Search by Full Name or UNR Number */}
              <div className="md:col-span-7 relative">
                <label htmlFor="top-nominations-search" className="sr-only">
                  Search by Full Name or UNR Number
                </label>
                <Search
                  className="w-4 h-4 text-[#B38A4A] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <input
                  id="top-nominations-search"
                  data-testid="top-nominations-search"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search by Full Name or UNR Number (e.g., B101-2027-0005)..."
                  className="w-full min-h-[46px] pl-11 pr-10 py-2.5 bg-[#F7F5EF] border border-[#102A50]/15 rounded-lg text-[15px] text-[#102A50] placeholder:text-[#475569]/70 transition-colors focus:bg-[#FFFFFF] focus:border-[#102A50] focus:ring-1 focus:ring-[#102A50] focus:outline-none"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear search query"
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-[#475569] hover:text-[#102A50] cursor-pointer"
                  >
                    <X className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                  </button>
                )}
              </div>

              {/* Sector Filter Dropdown */}
              <div className="md:col-span-5 relative">
                <label htmlFor="top-nominations-sector" className="sr-only">
                  Filter by Sector
                </label>
                <Filter
                  className="w-4 h-4 text-[#B38A4A] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <select
                  id="top-nominations-sector"
                  data-testid="top-nominations-sector-select"
                  value={selectedSector}
                  onChange={(e) => setSelectedSector(e.target.value)}
                  className="w-full min-h-[46px] pl-11 pr-4 py-2.5 bg-[#F7F5EF] border border-[#102A50]/15 rounded-lg text-[15px] text-[#102A50] transition-colors focus:bg-[#FFFFFF] focus:border-[#102A50] focus:ring-1 focus:ring-[#102A50] focus:outline-none cursor-pointer"
                >
                  <option value="ALL">All Sectors</option>
                  {sectors.map((sector) => (
                    <option key={sector} value={sector}>
                      {sector}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Quick Sector Filter Pills (when approved sectors exist) */}
            {sectors.length > 0 && (
              <div
                aria-label="Quick sector filters"
                className="flex flex-wrap items-center gap-2 pt-3 border-t border-[#102A50]/10"
              >
                <button
                  type="button"
                  onClick={() => setSelectedSector('ALL')}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors duration-150 cursor-pointer border ${
                    selectedSector === 'ALL'
                      ? 'bg-[#102A50] text-[#FFFFFF] border-[#102A50]'
                      : 'bg-[#F7F5EF] text-[#102A50] border-[#102A50]/15 hover:border-[#B38A4A]'
                  }`}
                >
                  All Sectors ({nominations.length})
                </button>
                {sectors.map((sector) => {
                  const isActive = selectedSector === sector;
                  return (
                    <button
                      key={sector}
                      type="button"
                      onClick={() => setSelectedSector(sector)}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors duration-150 cursor-pointer border ${
                        isActive
                          ? 'bg-[#102A50] text-[#FFFFFF] border-[#102A50]'
                          : 'bg-[#F7F5EF] text-[#102A50] border-[#102A50]/15 hover:border-[#B38A4A]'
                      }`}
                    >
                      {sector}
                    </button>
                  );
                })}
              </div>
            )}

            {/* Status Count Strip */}
            {!isLoading && !fetchError && nominations.length > 0 && (
              <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs font-medium text-[#475569]">
                <span className="tabular-nums">
                  Showing {filteredNominations.length} of {nominations.length} approved{' '}
                  {nominations.length === 1 ? 'nomination' : 'nominations'}
                </span>
                {hasActiveFilters && (
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery('');
                      setSelectedSector('ALL');
                    }}
                    className="text-xs font-semibold text-[#102A50] hover:text-[#B38A4A] underline underline-offset-4 cursor-pointer"
                  >
                    Clear filters
                  </button>
                )}
              </div>
            )}
          </div>

          {/* MAIN CONTENT STATES */}
          {isLoading ? (
            <EditorialLoadingSkeleton />
          ) : fetchError ? (
            <div
              role="alert"
              data-testid="top-nominations-error"
              className="bg-[#FFFFFF] border border-[#102A50]/15 rounded-2xl p-8 sm:p-12 text-center max-w-2xl mx-auto"
            >
              <AlertCircle
                className="w-8 h-8 text-[#B38A4A] mx-auto"
                strokeWidth={1.5}
                aria-hidden="true"
              />
              <p className="mt-4 text-xs font-sans font-semibold tracking-[0.2em] uppercase text-[#B38A4A]">
                TEMPORARY CONNECTION NOTICE
              </p>
              <h2 className="mt-2 font-serif text-2xl font-bold text-[#102A50] tracking-tight leading-[1.2]">
                Unable to Load Approved Nominations
              </h2>
              <p className="mt-3 text-[15px] sm:text-base text-[#1E293B] leading-relaxed">
                {fetchError}
              </p>
              <div className="mt-6">
                <button
                  type="button"
                  onClick={() => void loadNominations()}
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-2.5 rounded-full bg-[#102A50] hover:bg-[#0B1E3B] text-[#FFFFFF] text-xs font-semibold tracking-[0.12em] uppercase transition-colors duration-150 cursor-pointer"
                >
                  <RefreshCw className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                  <span>Retry Loading</span>
                </button>
              </div>
            </div>
          ) : nominations.length === 0 ? (
            /* DIGNIFIED EMPTY STATE */
            <div
              data-testid="top-nominations-empty"
              className="bg-[#FFFFFF] border border-[#102A50]/15 rounded-2xl px-6 py-12 sm:p-16 text-center max-w-3xl mx-auto"
            >
              <Award
                className="w-9 h-9 text-[#B38A4A] mx-auto"
                strokeWidth={1.5}
                aria-hidden="true"
              />
              <p className="mt-4 text-xs font-sans font-semibold tracking-[0.2em] uppercase text-[#B38A4A]">
                2027 EDITION · SECRETARIAT REGISTRY
              </p>
              <h2 className="mt-2.5 font-serif text-2xl sm:text-3xl font-bold text-[#102A50] tracking-tight leading-[1.2]">
                Selected 2027 Cohort Profiles Updating Soon
              </h2>
              <div className="w-16 h-px bg-[#B38A4A]/60 mx-auto my-5" aria-hidden="true" />
              <p className="text-[15.5px] sm:text-base text-[#1E293B] leading-[1.72] max-w-[54ch] mx-auto">
                Our editorial secretariat is reviewing and verifying incoming dossiers for the
                inaugural 2027 Edition. Admin-approved nominee profiles and their official UNR
                receipt cards will appear here dynamically as selections are published.
              </p>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
                <button
                  type="button"
                  onClick={() => onNavigate('nominate', 'self')}
                  className="group inline-flex items-center justify-center gap-2 min-h-[46px] px-7 py-2.5 rounded-full bg-[#B38A4A] hover:bg-[#9B753B] text-[#FFFFFF] text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors duration-150 cursor-pointer"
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
                  className="group inline-flex items-center justify-center gap-2 min-h-[46px] px-7 py-2.5 rounded-full bg-[#FFFFFF] hover:bg-[#102A50] text-[#102A50] hover:text-[#FFFFFF] border border-[#102A50] text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors duration-150 cursor-pointer"
                >
                  <span>Endorse a Visionary</span>
                  <ArrowRight
                    className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </button>
              </div>
            </div>
          ) : filteredNominations.length === 0 ? (
            /* NO SEARCH / FILTER MATCHES */
            <div
              data-testid="top-nominations-no-matches"
              className="bg-[#FFFFFF] border border-[#102A50]/15 rounded-2xl p-10 text-center max-w-2xl mx-auto"
            >
              <p className="font-serif text-xl sm:text-2xl font-bold text-[#102A50] tracking-tight leading-[1.2]">
                No Matching Nominations Found
              </p>
              <p className="mt-2.5 text-[15px] text-[#1E293B]">
                No approved nominee matches your current search or sector filter.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedSector('ALL');
                }}
                className="mt-6 inline-flex items-center justify-center min-h-[42px] px-6 py-2 rounded-full bg-[#102A50] hover:bg-[#0B1E3B] text-[#FFFFFF] text-xs font-semibold tracking-[0.12em] uppercase transition-colors duration-150 cursor-pointer"
              >
                Reset Search &amp; Filter
              </button>
            </div>
          ) : (
            /* EXECUTIVE 2-COLUMN HORIZONTAL NOMINEE CARDS */
            <div data-testid="top-nominations-list" className="space-y-7">
              {filteredNominations.map((nominee, index) => {
                const cardKey = nominee.unrNumber || `${nominee.fullName}-${index}`;
                const isCopied = copiedUnr === nominee.unrNumber;

                return (
                  <article
                    key={cardKey}
                    data-testid="top-nomination-card"
                    className="bg-[#FFFFFF] border border-[#102A50]/15 rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12"
                  >
                    {/* LEFT COLUMN — Official UNR Receipt Visual Card */}
                    <div className="lg:col-span-5 flex flex-col bg-[#102A50] text-[#FFFFFF] border-b lg:border-b-0 lg:border-r border-[#B38A4A]/30">
                      <div className="relative overflow-hidden flex-1 p-6 sm:p-8 flex flex-col justify-between">
                        <div
                          className="absolute -right-14 -bottom-14 pointer-events-none"
                          aria-hidden="true"
                        >
                          <AshokaWatermark className="w-[210px] h-[210px] text-[#F7F5EF] opacity-[0.06]" />
                        </div>

                        <div className="relative space-y-5">
                          {/* Top Badge */}
                          <div className="inline-flex items-center gap-2 text-[#E0BE6F]">
                            <CheckCircle2
                              className="w-4 h-4 text-[#10B981] shrink-0"
                              strokeWidth={1.75}
                              aria-hidden="true"
                            />
                            <span className="text-[11px] font-sans font-semibold tracking-[0.2em] uppercase">
                              ✓ NOMINATION OFFICIALLY RECORDED
                            </span>
                          </div>

                          {/* UNR Plate */}
                          <div className="pt-2">
                            <p className="text-[11px] font-sans font-semibold tracking-[0.2em] uppercase text-[#B38A4A]">
                              UNIQUE NOMINATION REFERENCE NUMBER
                            </p>
                            <div className="mt-2 flex items-center justify-between gap-3 flex-wrap">
                              <p
                                data-testid="unr-receipt-id"
                                className="font-serif text-2xl sm:text-[1.75rem] font-bold tracking-[0.06em] text-[#FFFFFF] tabular-nums"
                              >
                                {nominee.unrNumber || 'PENDING UNR'}
                              </p>
                              {nominee.unrNumber && (
                                <button
                                  type="button"
                                  onClick={() => void handleCopyUnr(nominee.unrNumber)}
                                  aria-label={`Copy UNR ${nominee.unrNumber}`}
                                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-[#B38A4A]/55 hover:bg-[#B38A4A] text-[#E0BE6F] hover:text-[#FFFFFF] text-[10.5px] font-semibold tracking-[0.12em] uppercase transition-colors duration-150 cursor-pointer"
                                >
                                  {isCopied ? (
                                    <>
                                      <Check className="w-3 h-3" strokeWidth={1.75} aria-hidden="true" />
                                      <span>Copied</span>
                                    </>
                                  ) : (
                                    <>
                                      <Copy className="w-3 h-3" strokeWidth={1.5} aria-hidden="true" />
                                      <span>Copy</span>
                                    </>
                                  )}
                                </button>
                              )}
                            </div>
                          </div>

                          <div className="w-12 h-px bg-[#B38A4A]/65" aria-hidden="true" />

                          {/* Subtext */}
                          <p className="text-xs sm:text-[13px] text-[#FFFFFF]/82 leading-relaxed">
                            Nominee:{' '}
                            <span className="font-semibold text-[#FFFFFF]">
                              {nominee.fullName || '—'}
                            </span>
                            {nominee.sector ? (
                              <>
                                {' '}
                                <span className="text-[#B38A4A]" aria-hidden="true">
                                  ·
                                </span>{' '}
                                <span className="text-[#E0BE6F]">{nominee.sector}</span>
                              </>
                            ) : null}
                          </p>
                        </div>
                      </div>

                      {/* Bottom Verification Strip */}
                      <div className="bg-[#ECFDF5] border-t border-[#059669]/30 px-6 sm:px-8 py-3.5 flex items-center gap-2 text-xs sm:text-[13px] font-semibold text-[#065F46]">
                        <CheckCircle2
                          className="w-4 h-4 text-[#059669] shrink-0"
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                        <span>Official Secretariat Record — 2027 Edition ✓</span>
                      </div>
                    </div>

                    {/* RIGHT COLUMN — Candidate Dossier Details (All 6 Fields) */}
                    <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between bg-[#FFFFFF]">
                      <div>
                        {/* Header Metadata Grid: UNR Number, Full Name, Sector */}
                        <dl className="grid grid-cols-1 sm:grid-cols-12 gap-4 pb-5 border-b border-[#102A50]/12">
                          <div className="sm:col-span-4">
                            <dt className="text-[11px] font-sans font-semibold tracking-[0.18em] uppercase text-[#B38A4A]">
                              UNR Number
                            </dt>
                            <dd className="mt-1 text-sm sm:text-[15px] font-bold text-[#102A50] tabular-nums">
                              {nominee.unrNumber || '—'}
                            </dd>
                          </div>

                          <div className="sm:col-span-4">
                            <dt className="text-[11px] font-sans font-semibold tracking-[0.18em] uppercase text-[#B38A4A]">
                              Full Name
                            </dt>
                            <dd className="mt-1 font-serif text-lg sm:text-[1.2rem] font-bold text-[#102A50] tracking-tight leading-[1.2]">
                              {nominee.fullName || '—'}
                            </dd>
                          </div>

                          <div className="sm:col-span-4">
                            <dt className="text-[11px] font-sans font-semibold tracking-[0.18em] uppercase text-[#B38A4A]">
                              Sector
                            </dt>
                            <dd className="mt-1">
                              <span className="inline-block px-2.5 py-0.5 rounded bg-[#F7F5EF] border border-[#B38A4A]/35 text-xs sm:text-[13px] font-semibold text-[#102A50]">
                                {nominee.sector || '—'}
                              </span>
                            </dd>
                          </div>
                        </dl>

                        {/* Narrative Dossier Fields: Past Achievements, Present Profile, Future Plans */}
                        <dl className="mt-5 space-y-4">
                          <div>
                            <dt className="text-[11px] font-sans font-semibold tracking-[0.18em] uppercase text-[#B38A4A]">
                              Past Achievements
                            </dt>
                            <dd className="mt-1.5 text-[15px] text-[#1E293B] leading-[1.7] whitespace-pre-line">
                              {nominee.pastAchievements || '—'}
                            </dd>
                          </div>

                          <div className="pt-3 border-t border-[#102A50]/8">
                            <dt className="text-[11px] font-sans font-semibold tracking-[0.18em] uppercase text-[#B38A4A]">
                              Present Profile
                            </dt>
                            <dd className="mt-1.5 text-[15px] text-[#1E293B] leading-[1.7] whitespace-pre-line">
                              {nominee.presentProfile || '—'}
                            </dd>
                          </div>

                          <div className="pt-3 border-t border-[#102A50]/8">
                            <dt className="text-[11px] font-sans font-semibold tracking-[0.18em] uppercase text-[#B38A4A]">
                              Future Plans
                            </dt>
                            <dd className="mt-1.5 text-[15px] text-[#1E293B] leading-[1.7] whitespace-pre-line">
                              {nominee.futurePlans || '—'}
                            </dd>
                          </div>
                        </dl>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}

          {/* BOTTOM CTA STRIP */}
          <div className="pt-4">
            <div className="bg-[#102A50] text-[#FFFFFF] border border-[#B38A4A]/25 rounded-2xl p-7 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="space-y-1.5">
                <p className="text-xs font-sans font-semibold tracking-[0.2em] uppercase text-[#B38A4A]">
                  2027 EDITION · ZERO NOMINATION FEES
                </p>
                <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#FFFFFF] tracking-tight leading-[1.2]">
                  Know an Extraordinary Indian Visionary?
                </h2>
                <p className="text-sm sm:text-[15px] text-[#FFFFFF]/80">
                  Self-nominations and third-party endorsements are open on a strictly merit-based
                  framework.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() => onNavigate('nominate', 'self')}
                  className="group inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-2.5 rounded-full bg-[#B38A4A] hover:bg-[#9B753B] text-[#FFFFFF] text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors duration-150 cursor-pointer"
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
                  className="group inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-2.5 rounded-full border border-[#FFFFFF]/35 hover:bg-[#FFFFFF] text-[#FFFFFF] hover:text-[#102A50] text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors duration-150 cursor-pointer"
                >
                  <span>Endorse a Visionary</span>
                  <ArrowRight
                    className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
