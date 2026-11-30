import {useCallback, useEffect, useState} from 'react';
import {Footer} from './components/Footer';
import {Header} from './components/Header';
import {LegalModal, type LegalModalType} from './components/LegalModal';
import {AboutPage} from './pages/AboutPage';
import {ContactPage} from './pages/ContactPage';
import {EditorialSectionPage, type EditorialSectionId} from './pages/EditorialSectionPage';
import {FaqsPage} from './pages/FaqsPage';
import {GuidelinesPage} from './pages/GuidelinesPage';
import {HomePage} from './pages/HomePage';
import {NominatePage} from './pages/NominatePage';
import {OpportunitiesPage} from './pages/OpportunitiesPage';
import {PartnershipsPage} from './pages/PartnershipsPage';
import {TopNominationsPage} from './pages/TopNominationsPage';
import {
  type NominationMode,
  type PageId,
  getDocumentTitle,
  pageToHash,
  parseHashToPage,
} from './utils/navigation';

const EDITORIAL_SECTION_IDS = new Set<EditorialSectionId>([
  'who-we-seek',
  'selection-framework',
  'xtraordinaires',
  'stories',
]);

function resolveInitialState(): {page: PageId; modal: LegalModalType | null} {
  const parsed = parseHashToPage(window.location.hash);
  if (parsed === 'privacy' || parsed === 'terms') {
    return {page: 'home', modal: parsed};
  }
  return {page: parsed, modal: null};
}

export default function App() {
  const initial = resolveInitialState();
  const [currentPage, setCurrentPage] = useState<PageId>(initial.page);
  const [nominationMode, setNominationMode] = useState<NominationMode>('endorse');
  const [legalModal, setLegalModal] = useState<LegalModalType | null>(initial.modal);

  const navigate = useCallback((page: PageId, mode?: NominationMode) => {
    if (page === 'privacy' || page === 'terms') {
      setLegalModal(page);
      return;
    }
    if (page === 'nominate' && mode) {
      setNominationMode(mode);
    }
    setLegalModal(null);
    setCurrentPage(page);
    const targetHash = pageToHash(page);
    if (window.location.hash !== targetHash) {
      window.history.pushState(null, '', targetHash);
    }
    window.scrollTo({top: 0, behavior: 'smooth'});
  }, []);

  useEffect(() => {
    document.title = getDocumentTitle(currentPage);
  }, [currentPage]);

  useEffect(() => {
    const handleHashChange = () => {
      const parsed = parseHashToPage(window.location.hash);
      if (parsed === 'privacy' || parsed === 'terms') {
        setLegalModal(parsed);
        return;
      }
      setLegalModal(null);
      setCurrentPage(parsed);
      window.scrollTo({top: 0, behavior: 'smooth'});
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const isEditorialSection = EDITORIAL_SECTION_IDS.has(currentPage as EditorialSectionId);

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F5EF] text-[#222222] overflow-x-clip">
      <Header currentPage={currentPage} onNavigate={navigate} />

      <main className="flex-1" data-page={currentPage}>
        <div key={currentPage} className="page-enter">
          {currentPage === 'home' && <HomePage onNavigate={navigate} />}
          {currentPage === 'about' && <AboutPage onNavigate={navigate} />}
          {currentPage === 'opportunities' && <OpportunitiesPage onNavigate={navigate} />}
          {currentPage === 'guidelines' && <GuidelinesPage onNavigate={navigate} />}
          {currentPage === 'nominate' && (
            <NominatePage onNavigate={navigate} initialMode={nominationMode} />
          )}
          {currentPage === 'faqs' && <FaqsPage onNavigate={navigate} />}
          {currentPage === 'contact' && <ContactPage onNavigate={navigate} />}
          {currentPage === 'partnerships' && <PartnershipsPage onNavigate={navigate} />}
          {currentPage === 'top-nominations' && <TopNominationsPage onNavigate={navigate} />}
          {isEditorialSection && (
            <EditorialSectionPage
              section={currentPage as EditorialSectionId}
              onNavigate={navigate}
            />
          )}
        </div>
      </main>

      <Footer onNavigate={navigate} onOpenLegalModal={setLegalModal} />

      <LegalModal type={legalModal} onClose={() => setLegalModal(null)} />
    </div>
  );
}
