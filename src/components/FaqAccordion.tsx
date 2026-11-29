import {ChevronDown, Search, X} from 'lucide-react';
import {useMemo, useState} from 'react';
import {FAQ_ITEMS, filterFaqs} from '../utils/step3Helpers';

export function FaqAccordion() {
  const [searchQuery, setSearchQuery] = useState('');
  const [openIds, setOpenIds] = useState<Set<number>>(() => new Set([1, 3, 17]));

  const filteredFaqs = useMemo(() => filterFaqs(FAQ_ITEMS, searchQuery), [searchQuery]);

  const allVisibleExpanded =
    filteredFaqs.length > 0 && filteredFaqs.every((item) => openIds.has(item.id));

  const toggleItem = (id: number) => {
    setOpenIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const toggleExpandAll = () => {
    if (allVisibleExpanded) {
      setOpenIds(new Set());
    } else {
      setOpenIds(new Set(filteredFaqs.map((item) => item.id)));
    }
  };

  return (
    <div data-testid="faq-accordion-section">
      {/* Search & Utility Controls */}
      <div className="bg-[#FFFFFF] border border-[#102A50]/12 rounded-2xl p-5 sm:p-6">
        <label
          htmlFor="faq-search-input"
          className="block text-xs font-sans font-semibold tracking-[0.2em] uppercase text-[#B38A4A] mb-2.5"
        >
          Search 18 Official FAQs
        </label>
        <div className="relative flex items-center">
          <Search
            className="w-4 h-4 text-[#475569] absolute left-4 pointer-events-none"
            strokeWidth={1.5}
            aria-hidden="true"
          />
          <input
            id="faq-search-input"
            type="search"
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            placeholder="Filter by keyword (e.g., self-nomination, fee, weightage, ManSophy LOK, 2027)..."
            className="w-full min-h-[46px] pl-11 pr-11 py-2.5 rounded-lg bg-[#F7F5EF] border border-[#102A50]/15 focus:border-[#102A50] focus:ring-1 focus:ring-[#102A50] focus:bg-[#FFFFFF] focus:outline-none text-sm sm:text-[15px] text-[#102A50] placeholder:text-[#475569]/70 transition-colors"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Clear search query"
              className="absolute right-2 inline-flex items-center justify-center w-9 h-9 text-[#475569] hover:text-[#102A50] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
            </button>
          )}
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-xs text-[#475569]">
          <p className="tabular-nums">
            Showing <strong className="font-semibold text-[#102A50]">{filteredFaqs.length}</strong>{' '}
            of <strong className="font-semibold text-[#102A50]">{FAQ_ITEMS.length}</strong>{' '}
            questions
          </p>
          {filteredFaqs.length > 0 && (
            <button
              type="button"
              onClick={toggleExpandAll}
              className="text-xs font-semibold tracking-[0.14em] uppercase text-[#B38A4A] hover:text-[#102A50] transition-colors cursor-pointer"
            >
              {allVisibleExpanded ? 'Collapse All' : 'Expand All'}
            </button>
          )}
        </div>
      </div>

      {/* Accordion List or Empty State */}
      {filteredFaqs.length > 0 ? (
        <div className="mt-6 divide-y divide-[#102A50]/12 border border-[#102A50]/12 rounded-2xl bg-[#FFFFFF] overflow-hidden">
          {filteredFaqs.map((item) => {
            const isOpen = openIds.has(item.id);
            const panelId = `faq-panel-${item.id}`;
            const buttonId = `faq-trigger-${item.id}`;
            return (
              <div key={item.id}>
                <h3 className="m-0">
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleItem(item.id)}
                    className="w-full px-5 py-4 sm:px-7 sm:py-5 text-left flex items-center justify-between gap-4 hover:bg-[#F7F5EF] transition-colors duration-150 cursor-pointer"
                  >
                    <span className="flex items-baseline gap-3.5">
                      <span className="font-serif text-xs sm:text-sm font-bold text-[#B38A4A] tabular-nums shrink-0">
                        {String(item.id).padStart(2, '0')}
                      </span>
                      <span className="font-serif text-base sm:text-[1.12rem] font-semibold text-[#102A50] tracking-tight leading-snug">
                        {item.question}
                      </span>
                    </span>
                    <ChevronDown
                      aria-hidden="true"
                      strokeWidth={1.5}
                      className={`w-5 h-5 text-[#B38A4A] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : 'rotate-0'
                      }`}
                    />
                  </button>
                </h3>

                {isOpen && (
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    className="px-5 pb-5 sm:px-7 sm:pb-6 pt-0"
                  >
                    <div className="pl-7 sm:pl-9 pt-1 text-sm sm:text-[15.5px] text-[#222222]/85 leading-[1.78]">
                      <p>{item.answer}</p>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      ) : (
        <div className="mt-6 bg-[#FFFFFF] border border-[#102A50]/12 rounded-2xl p-10 text-center">
          <p className="font-serif text-xl font-bold text-[#102A50] tracking-tight">
            No matching questions found
          </p>
          <p className="mt-2 text-sm text-[#475569]">
            Try a different keyword or reset the filter to view all {FAQ_ITEMS.length} official
            questions.
          </p>
          <button
            type="button"
            onClick={() => setSearchQuery('')}
            className="mt-5 inline-flex items-center justify-center min-h-[42px] px-6 py-2 rounded-full bg-[#102A50] hover:bg-[#0B1E3B] text-[#FFFFFF] text-xs font-semibold tracking-[0.12em] uppercase transition-colors cursor-pointer"
          >
            Clear Search
          </button>
        </div>
      )}
    </div>
  );
}
