"use client";

import { useState, useEffect } from 'react';
import { Button, IconButton, Tooltip, Typography } from '@mui/material';
import GitHubIcon from '@mui/icons-material/GitHub';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import EmailIcon from '@mui/icons-material/Email';
import { contact } from '../data/portfolioData';
import HeroLabCanvas from './three/HeroLabCanvasLazy';

const scrollToSection = (sectionId: string) => {
  const element = document.getElementById(sectionId);
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' });
  }
};

const INTRO_TEXT = 'Hi, my name is';
const NAME_TEXT = 'Joseph Gress.';
const TAGLINE_TEXT = 'AI Engineer building enterprise AI on Azure.';

const Cursor = () => <span className="blinking-cursor" />;

const CtaButtons = () => (
  <div className="hero-cta-row">
    <Button
      variant="outlined"
      color="primary"
      onClick={() => scrollToSection('projects-section')}
      sx={{ borderColor: 'primary.main', px: 3 }}
    >
      Explore Work
    </Button>
    <Button
      variant="text"
      color="primary"
      onClick={() => scrollToSection('work-experience-section')}
      sx={{ px: 3 }}
    >
      View Experience
    </Button>
  </div>
);

const SocialLinks = () => (
  <div className="hero-social-row">
    <Tooltip title="GitHub">
      <IconButton href={contact.github} target="_blank" rel="noopener" aria-label="GitHub">
        <GitHubIcon />
      </IconButton>
    </Tooltip>
    <Tooltip title="LinkedIn">
      <IconButton href={contact.linkedin} target="_blank" rel="noopener" aria-label="LinkedIn">
        <LinkedInIcon />
      </IconButton>
    </Tooltip>
    <Tooltip title="Email">
      <IconButton href={`mailto:${contact.email}`} aria-label="Email">
        <EmailIcon />
      </IconButton>
    </Tooltip>
  </div>
);

interface HeroTextProps {
  displayText: string;
  displayName: string;
  showTagline: boolean;
}

const HeroText = ({ displayText, displayName, showTagline }: HeroTextProps) => (
  <div className="hero-text-col">
    <Typography variant="h4" component="p" sx={{ minHeight: '1.5em' }}>
      {displayText}
      {!displayName && <Cursor />}
    </Typography>
    <Typography variant="h2" component="h1" sx={{ color: 'primary.main', minHeight: '1.2em', mb: 1 }}>
      {displayName}
      {displayName && !showTagline && <Cursor />}
    </Typography>
    <div
      style={{
        opacity: showTagline ? 1 : 0,
        transform: showTagline ? 'translateY(0)' : 'translateY(12px)',
        transition: 'opacity 0.6s ease, transform 0.6s ease',
      }}
    >
      <Typography variant="h5" component="p" sx={{ color: 'text.secondary', mb: 2.5, mt: 1 }}>
        {TAGLINE_TEXT}
      </Typography>
      <Typography variant="body1" className="hero-tagline-body">
        I design, deploy, and manage machine learning and LLM solutions at enterprise scale in
        the cloud — from RAG copilots to secure, production-grade AI platforms.
      </Typography>
      <CtaButtons />
      <SocialLinks />
    </div>
  </div>
);

interface HeaderSectionProps {
  setTypingComplete: (value: boolean) => void;
}

const HeaderSection: React.FC<HeaderSectionProps> = ({ setTypingComplete }) => {
  const [displayText, setDisplayText] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [showTagline, setShowTagline] = useState(false);
  const [typingComplete, setTypingCompleteState] = useState(false);

  useEffect(() => {
    let cancelled = false;

    const type = (
      text: string,
      setter: (value: string) => void,
      speed: number,
      onDone: () => void
    ) => {
      let index = 0;
      const interval = setInterval(() => {
        if (cancelled) {
          clearInterval(interval);
          return;
        }
        index++;
        setter(text.slice(0, index));
        if (index >= text.length) {
          clearInterval(interval);
          onDone();
        }
      }, speed);
    };

    type(INTRO_TEXT, setDisplayText, 60, () => {
      type(NAME_TEXT, setDisplayName, 70, () => {
        setShowTagline(true);
        setTypingComplete(true);
        setTypingCompleteState(true);
      });
    });

    return () => {
      cancelled = true;
    };
  }, [setTypingComplete]);

  return (
    <div className="hero-container">
      <HeroText displayText={displayText} displayName={displayName} showTagline={showTagline} />
      <div className="hero-canvas-wrap" style={{ opacity: typingComplete ? 1 : 0.35 }}>
        <HeroLabCanvas />
      </div>
    </div>
  );
};

export default HeaderSection;
