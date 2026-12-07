import { useEffect, useState } from 'react';
import { CaseStudyView } from './components/CaseStudyView';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HomepageView } from './components/HomepageView';
import { LoomModal, ProfileModal } from './components/LoomAndProfileModals';
import { PrototypeModal } from './components/PrototypeModal';
import { ResumeModal } from './components/ResumeModal';
import { PORTFOLIO_PROJECTS, ProjectId } from './data/portfolioData';

export default function App() {
  const [activeCaseStudyId, setActiveCaseStudyId] = useState<ProjectId | null>(null);
  const [activePrototypeId, setActivePrototypeId] = useState<ProjectId | null>(null);
  const [loomProjectId, setLoomProjectId] = useState<ProjectId | null>(null);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [profileModal, setProfileModal] = useState<'linkedin' | 'github' | null>(null);

  // Sync initial route from URL hash if present
  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash;
      if (hash.startsWith('#case-study/')) {
        const candidate = hash.replace('#case-study/', '') as ProjectId;
        if (PORTFOLIO_PROJECTS.some((p) => p.id === candidate)) {
          setActiveCaseStudyId(candidate);
          return;
        }
      }
      setActiveCaseStudyId(null);
    };
    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, []);

  const openCaseStudy = (id: ProjectId) => {
    setActiveCaseStudyId(id);
    window.history.pushState(null, '', `#case-study/${id}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateHomeSection = (sectionId: 'top' | 'selected-work' | 'philosophy') => {
    const wasInCaseStudy = activeCaseStudyId !== null;
    if (wasInCaseStudy) {
      setActiveCaseStudyId(null);
      window.history.pushState(null, '', sectionId === 'top' ? '#top' : `#${sectionId}`);
    }
    window.setTimeout(
      () => {
        if (sectionId === 'top') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
          const el = document.getElementById(sectionId);
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }
      },
      wasInCaseStudy ? 40 : 0,
    );
  };

  const activeCaseStudyProject = activeCaseStudyId
    ? PORTFOLIO_PROJECTS.find((p) => p.id === activeCaseStudyId) || null
    : null;

  const loomProject = loomProjectId
    ? PORTFOLIO_PROJECTS.find((p) => p.id === loomProjectId) || null
    : null;

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface font-body">
      <Header
        onNavigateHomeSection={navigateHomeSection}
        onOpenPrototypes={() => setActivePrototypeId('ai-sql-copilot')}
        onOpenResume={() => setResumeOpen(true)}
        onOpenProfileModal={(platform) => setProfileModal(platform)}
      />

      {activeCaseStudyProject ? (
        <CaseStudyView
          project={activeCaseStudyProject}
          onBackToWork={() => navigateHomeSection('selected-work')}
          onSelectCaseStudy={openCaseStudy}
          onOpenPrototype={(id) => setActivePrototypeId(id)}
          onOpenLoom={(id) => setLoomProjectId(id)}
        />
      ) : (
        <HomepageView
          onSelectCaseStudy={openCaseStudy}
          onOpenPrototype={(id) => setActivePrototypeId(id)}
          onOpenResume={() => setResumeOpen(true)}
        />
      )}

      <Footer onOpenProfileModal={(platform) => setProfileModal(platform)} />

      <PrototypeModal
        activeProjectId={activePrototypeId}
        onSelectProject={(id) => setActivePrototypeId(id)}
        onClose={() => setActivePrototypeId(null)}
      />

      <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />

      <LoomModal project={loomProject} onClose={() => setLoomProjectId(null)} />

      <ProfileModal platform={profileModal} onClose={() => setProfileModal(null)} />
    </div>
  );
}
