import { useEffect, useState } from 'react';
import { About } from './components/About/About';
import { Contact } from './components/Contact/Contact';
import { Education } from './components/Education/Education';
import { Footer } from './components/Footer/Footer';
import { Hero } from './components/Hero/Hero';
import { ProjectModal } from './components/Modals/ProjectModal';
import { ResumeModal } from './components/Modals/ResumeModal';
import { Navbar } from './components/Navbar/Navbar';
import { Projects } from './components/Projects/Projects';
import { Resume } from './components/Resume/Resume';
import { Skills } from './components/Skills/Skills';
import { NAV_LINKS } from './data/portfolioData';
import { useTheme } from './hooks/useTheme';

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const [activeSection, setActiveSection] = useState('home');
  const [scrollProgress, setScrollProgress] = useState(0);
  const [projectModalState, setProjectModalState] = useState({
    project: null,
    intent: 'overview',
  });
  const [resumeModalOpen, setResumeModalOpen] = useState(false);

  // Track scroll progress bar
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
      setScrollProgress(progress);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Track active navigation link based on visible section
  useEffect(() => {
    const sections = NAV_LINKS.map((link) => document.getElementById(link.id)).filter(Boolean);
    if (sections.length === 0 || typeof IntersectionObserver === 'undefined') return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-40% 0px -45% 0px', threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const handleSelectProject = (project, intent = 'overview') => {
    setProjectModalState({ project, intent });
  };

  return (
    <div className="app-shell">
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <div
        className="scroll-progress"
        style={{ width: `${scrollProgress}%` }}
        aria-hidden="true"
      />

      <div className="app-bg-effects" aria-hidden="true">
        <div className="bg-grid" />
        <div className="bg-orb bg-orb-1" />
        <div className="bg-orb bg-orb-2" />
        <div className="bg-orb bg-orb-3" />
      </div>

      <Navbar theme={theme} onToggleTheme={toggleTheme} activeSection={activeSection} />

      <main id="main-content">
        <Hero onOpenResumePreview={() => setResumeModalOpen(true)} />
        <About />
        <Skills />
        <Projects onSelectProject={handleSelectProject} />
        <Education />
        <Resume onOpenResumePreview={() => setResumeModalOpen(true)} />
        <Contact />
      </main>

      <Footer />

      <ProjectModal
        project={projectModalState.project}
        intent={projectModalState.intent}
        onClose={() => setProjectModalState({ project: null, intent: 'overview' })}
      />

      <ResumeModal
        isOpen={resumeModalOpen}
        onClose={() => setResumeModalOpen(false)}
      />
    </div>
  );
}
