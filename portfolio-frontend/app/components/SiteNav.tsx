"use client";

import { useLab, ActiveSection } from './LabContext';

const LINKS: { href: string; label: string; section: ActiveSection }[] = [
  { href: '#projects-section', label: 'Projects', section: 'projects' },
  { href: '#work-experience-section', label: 'Experience', section: 'experience' },
  { href: '#introduction-section', label: 'About', section: 'introduction' },
  { href: '#contact-section', label: 'Contact', section: 'contact' },
];

const SiteNav = () => {
  const { activeSection } = useLab();

  return (
    <nav className="site-nav" aria-label="Main">
      <a href="#hero-section" className="site-nav-home" aria-label="Joseph Gress (JG), back to top">
        <span className="site-nav-full">Joseph Gress</span>
        <span className="site-nav-short">JG</span>
      </a>
      <div className="site-nav-links">
        {LINKS.map(({ href, label, section }) => (
          <a key={href} href={href} aria-current={activeSection === section ? 'true' : undefined}>
            {label}
          </a>
        ))}
      </div>
    </nav>
  );
};

export default SiteNav;
