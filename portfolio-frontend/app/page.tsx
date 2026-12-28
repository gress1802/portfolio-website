"use client";

import { useEffect } from 'react';
import HeaderSection from './components/HeaderSection';
import IntroductionSection from './components/IntroductionSection';
import ProjectSection from './components/ProjectSection';
import ContactSection from './components/ContactSection';
import WorkExperienceSection from './components/WorkExperienceSection';
import SiteNav from './components/SiteNav';
import { LabProvider, useLab, ActiveSection } from './components/LabContext';

const SECTION_IDS: { id: string; section: ActiveSection }[] = [
  { id: 'hero-section', section: 'hero' },
  { id: 'introduction-section', section: 'introduction' },
  { id: 'projects-section', section: 'projects' },
  { id: 'work-experience-section', section: 'experience' },
  { id: 'contact-section', section: 'contact' },
];

// Tracks which section is on screen and feeds it to the lab context so the
// 3D scene can react to scroll position.
function ActiveSectionTracker() {
  const { setActiveSection } = useLab();

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const match = SECTION_IDS.find((s) => s.id === entry.target.id);
          if (match) setActiveSection(match.section);
        });
      },
      // A thin band mid-screen: works for sections much taller than the viewport.
      { rootMargin: '-45% 0px -50% 0px' }
    );

    SECTION_IDS.forEach(({ id }) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, [setActiveSection]);

  return null;
}

function HomeContent() {
  // overflowX: 'clip' contains the cards' slide-in transforms (translateX)
  // so they never create page-level horizontal overflow on mobile.
  const sectionStyle: React.CSSProperties = {
    padding: '16px 0',
    textAlign: 'center',
    overflowX: 'clip',
  };

  return (
    <div style={{ minHeight: '100vh', width: '100%' }}>
      <ActiveSectionTracker />
      <SiteNav />
      <div id="hero-section">
        <HeaderSection />
      </div>
      <div id="projects-section" style={sectionStyle}>
        <ProjectSection />
      </div>
      <div id="work-experience-section" style={sectionStyle}>
        <WorkExperienceSection />
      </div>
      <div id="introduction-section" style={sectionStyle}>
        <IntroductionSection />
      </div>
      <div id="contact-section" style={sectionStyle}>
        <ContactSection />
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <LabProvider>
      <HomeContent />
    </LabProvider>
  );
}
