import { useState } from 'react';
import { ContactSection } from './components/ContactSection';
import { ExperienceSection } from './components/ExperienceSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { PortfolioSection } from './components/PortfolioSection';
import { ProfileSection } from './components/ProfileSection';
import { ProjectModal } from './components/ProjectModal';
import { PORTFOLIO_PROJECTS, type PortfolioProject } from './data/portfolioData';

export default function App() {
  const [activeProjectId, setActiveProjectId] = useState<string>(PORTFOLIO_PROJECTS[0].id);
  const [modalProject, setModalProject] = useState<PortfolioProject | null>(null);


  const handleNavigateModal = (direction: 'prev' | 'next') => {
    if (!modalProject) return;
    const currentIndex = PORTFOLIO_PROJECTS.findIndex((item) => item.id === modalProject.id);
    if (currentIndex === -1) return;
    const offset = direction === 'next' ? 1 : -1;
    const nextIndex =
      (currentIndex + offset + PORTFOLIO_PROJECTS.length) % PORTFOLIO_PROJECTS.length;
    const nextProject = PORTFOLIO_PROJECTS[nextIndex];
    setModalProject(nextProject);
    setActiveProjectId(nextProject.id);
  };

  return (
    <div className="min-h-screen bg-[#faf9f5] text-[#0b0b0b]">
      <Header />
      <main>
        <HeroSection />
        <ProfileSection />
        <PortfolioSection
          activeProjectId={activeProjectId}
          onChangeActiveProject={setActiveProjectId}
          onOpenProjectModal={setModalProject}
        />
        <ExperienceSection />
        <ContactSection />
      </main>
      <Footer />
      <ProjectModal
        project={modalProject}
        onClose={() => setModalProject(null)}
        onPrev={() => handleNavigateModal('prev')}
        onNext={() => handleNavigateModal('next')}
      />
    </div>
  );
}
