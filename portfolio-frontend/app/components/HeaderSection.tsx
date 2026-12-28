"use client";

import { useState, useEffect } from 'react';
import { Button, IconButton, Tooltip, Typography } from '@mui/material';
import GitHubIcon from '@mui/icons-material/GitHub';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import EmailIcon from '@mui/icons-material/Email';
import { contact } from '../data/portfolioData';
import HeroLabCanvas from './three/HeroLabCanvasLazy';
import { scrollToId } from '../lib/scroll';

const scrollToSection = (sectionId: string) => scrollToId(sectionId);

const INTRO_TEXT = 'Hi, my name is';
const NAME_TEXT = 'Joseph Gress.';
const TAGLINE_TEXT = 'Forward Deployed AI Engineer building enterprise AI on Azure.';

const Cursor = () => <span className="blinking-cursor" />;

// The full text is always in the markup (so crawlers and screen readers get it
// and the layout never shifts); the part not typed yet is just transparent.
const Typed = ({ full, shown, cursor }: { full: string; shown: string; cursor: boolean }) => (
  <>
    {shown}
    <span style={{ position: 'relative' }}>
      {cursor && (
        <span aria-hidden style={{ position: 'absolute', left: 0 }}>
          <Cursor />
        </span>
      )}
      <span style={{ opacity: 0 }}>{full.slice(shown.length)}</span>
    </span>
  </>
);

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

// Each block eases up one after another once the name is done, so the hero
// assembles itself gently instead of the whole lower half popping in at once.
const revealStyle = (show: boolean, order: number): React.CSSProperties => ({
  opacity: show ? 1 : 0,
  transform: show ? 'translateY(0)' : 'translateY(14px)',
  transition: 'opacity 0.7s ease, transform 0.7s ease',
  transitionDelay: show ? `${order * 0.22}s` : '0s',
});

const HeroText = ({ displayText, displayName, showTagline }: HeroTextProps) => (
  <div className="hero-text-col">
    <Typography variant="h4" component="p" sx={{ minHeight: '1.5em' }}>
      <Typed full={INTRO_TEXT} shown={displayText} cursor={!displayName} />
    </Typography>
    <Typography variant="h2" component="h1" sx={{ color: 'primary.main', minHeight: '1.2em', mb: 1 }}>
      <Typed full={NAME_TEXT} shown={displayName} cursor={!!displayName && !showTagline} />
    </Typography>
    <div>
      <Typography variant="h5" component="p" sx={{ color: 'text.secondary', mb: 2.5, mt: 1, ...revealStyle(showTagline, 0) }}>
        {TAGLINE_TEXT}
      </Typography>
      <Typography variant="body1" className="hero-tagline-body" style={revealStyle(showTagline, 1)}>
        I design, deploy, and manage machine learning and LLM solutions at enterprise scale in
        the cloud — from RAG copilots to secure, production-grade AI platforms.
      </Typography>
      <div style={revealStyle(showTagline, 2)}>
        <CtaButtons />
      </div>
      <div style={revealStyle(showTagline, 3)}>
        <SocialLinks />
      </div>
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

    const timers: ReturnType<typeof setTimeout>[] = [];
    type(INTRO_TEXT, setDisplayText, 60, () => {
      type(NAME_TEXT, setDisplayName, 70, () => {
        // Hold on the finished name (cursor still blinking) for a brief beat,
        // then start the staggered reveal of the rest of the hero.
        timers.push(
          setTimeout(() => {
            if (cancelled) return;
            setShowTagline(true);
            setTypingComplete(true);
            setTypingCompleteState(true);
          }, 325)
        );
      });
    });

    return () => {
      cancelled = true;
      timers.forEach(clearTimeout);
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
