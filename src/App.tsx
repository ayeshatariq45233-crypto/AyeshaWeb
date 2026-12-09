import { useState } from 'react';
import { MotionConfig, motion, useScroll } from 'motion/react';
import { Navbar } from './components/Navbar';
import {
  AboutMeSection,
  HeroSection,
  type SectionBoxId,
} from './components/HeroAndAbout';
import { LuxuryShowcaseStrip } from './components/LuxuryShowcaseStrip';
import { AtelierInteractiveStudio } from './components/AtelierInteractiveStudio';
import { LuxuryConciergeSection } from './components/LuxuryConciergeSection';
import {
  ExperienceSection,
  ServicesSection,
  SkillsSection,
} from './components/ServicesAndSkills';
import {
  ProjectsSection,
  SpeedLabSection,
  WooCommerceSection,
} from './components/ProjectsAndCommerce';
import {
  CredentialsSection,
  ProcessSection,
  TestimonialsSection,
} from './components/ProcessCredentialsAndProof';
import {
  ContactSection,
  FaqSection,
  PortfolioFooter,
  PricingEstimatorSection,
} from './components/EngagementFaqContact';
import { SectionBoxesHub } from './components/SectionBoxesHub';
import { SectionBoxModal } from './components/SectionBoxModal';
import {
  InteractiveCvModal,
  ProjectCaseStudyModal,
} from './components/Modals';
import { PROJECTS, type ProjectItem } from './data/portfolioData';

export default function App() {
  const [activeBox, setActiveBox] = useState<SectionBoxId | null>(null);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [cvModalOpen, setCvModalOpen] = useState(false);

  const [selectedScope, setSelectedScope] = useState('Custom Website Build');
  const [prefilledBudget, setPrefilledBudget] = useState<string | undefined>(undefined);
  const [prefilledMessage, setPrefilledMessage] = useState<string | undefined>(undefined);

  const { scrollYProgress } = useScroll();

  const openSectionBox = (id: SectionBoxId, scope?: string) => {
    if (scope) {
      setSelectedScope(scope);
    }
    setActiveBox(id);
  };

  const handleApplyEstimate = (payload: {
    scope: string;
    budget: string;
    summary: string;
  }) => {
    setSelectedScope(payload.scope);
    setPrefilledBudget(payload.budget);
    setPrefilledMessage(payload.summary);
    setActiveBox('contact');
  };

  const handleNavigateProject = (direction: 'prev' | 'next') => {
    if (!selectedProject) return;
    const currentIndex = PROJECTS.findIndex((p) => p.id === selectedProject.id);
    if (currentIndex === -1) return;
    const nextIndex =
      direction === 'next'
        ? (currentIndex + 1) % PROJECTS.length
        : (currentIndex - 1 + PROJECTS.length) % PROJECTS.length;
    setSelectedProject(PROJECTS[nextIndex]);
  };

  const renderActiveSectionContent = () => {
    switch (activeBox) {
      case 'about':
        return <AboutMeSection onOpenSection={openSectionBox} />;
      case 'services':
        return (
          <ServicesSection
            onSelectService={(scope) => openSectionBox('contact', scope)}
          />
        );
      case 'skills':
        return <SkillsSection />;
      case 'experience':
        return <ExperienceSection />;
      case 'projects':
        return <ProjectsSection onSelectProject={(p) => setSelectedProject(p)} />;
      case 'woocommerce':
        return (
          <WooCommerceSection
            onStartProject={(scope) => openSectionBox('contact', scope)}
          />
        );
      case 'speed-lab':
        return (
          <SpeedLabSection
            onStartProject={(scope) => openSectionBox('contact', scope)}
          />
        );
      case 'process':
        return <ProcessSection />;
      case 'credentials':
        return <CredentialsSection />;
      case 'testimonials':
        return <TestimonialsSection />;
      case 'pricing':
        return (
          <PricingEstimatorSection
            onSelectTier={(scope) => openSectionBox('contact', scope)}
            onApplyEstimate={handleApplyEstimate}
          />
        );
      case 'faq':
        return <FaqSection />;
      case 'contact':
        return (
          <ContactSection
            selectedScope={selectedScope}
            onSelectScope={setSelectedScope}
            prefilledBudget={prefilledBudget}
            prefilledMessage={prefilledMessage}
          />
        );
      default:
        return null;
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="pearl-canvas min-h-screen text-[#191022]">
        {/* Champagne Gold Scroll Progress Hairline */}
        <motion.div
          aria-hidden="true"
          style={{ scaleX: scrollYProgress }}
          className="fixed top-0 left-0 right-0 z-50 h-[2px] origin-left bg-gradient-to-r from-[#8A6220] via-[#DFBD80] to-[#F6E8CE]"
        />

        <Navbar onOpenSection={(id) => openSectionBox(id)} />

        <main>
          <HeroSection
            onOpenSection={openSectionBox}
            onOpenCv={() => setCvModalOpen(true)}
          />

          <LuxuryShowcaseStrip
            onSelectProject={(project) => setSelectedProject(project)}
            onOpenProjectsBox={(id) => openSectionBox(id)}
          />

          <AtelierInteractiveStudio
            onOpenSection={openSectionBox}
            onApplyEstimate={handleApplyEstimate}
          />

          <SectionBoxesHub onOpenSection={(id) => openSectionBox(id)} />

          <LuxuryConciergeSection
            onOpenSection={openSectionBox}
            onOpenCv={() => setCvModalOpen(true)}
          />
        </main>

        <PortfolioFooter
          onOpenSection={(id) => openSectionBox(id)}
          onOpenCv={() => setCvModalOpen(true)}
        />

        <SectionBoxModal
          activeBoxId={activeBox}
          onClose={() => setActiveBox(null)}
          onSelectBox={(id) => setActiveBox(id)}
        >
          {renderActiveSectionContent()}
        </SectionBoxModal>

        <ProjectCaseStudyModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
          onInquire={(scope) => openSectionBox('contact', scope)}
          onNavigateProject={handleNavigateProject}
        />

        <InteractiveCvModal
          open={cvModalOpen}
          onClose={() => setCvModalOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}
