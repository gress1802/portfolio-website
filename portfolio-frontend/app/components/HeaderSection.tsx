"use client";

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

// The entrance is CSS-only and finishes in under a second. The text is visible
// by default, so nothing is hidden without JavaScript or with reduced motion.
const HeaderSection = () => (
  <div className="hero-container">
    <div className="hero-text-col">
      <Typography variant="h4" component="p">
        {INTRO_TEXT}
      </Typography>
      <Typography variant="h2" component="h1" sx={{ color: 'primary.main', mb: 1 }}>
        <span className="hero-name">{NAME_TEXT}</span>
      </Typography>
      <Typography
        variant="h5"
        component="p"
        className="hero-reveal"
        sx={{ color: 'text.secondary', mb: 2.5, mt: 1 }}
      >
        {TAGLINE_TEXT}
      </Typography>
      <Typography variant="body1" className="hero-tagline-body hero-reveal hero-reveal-2">
        I design, deploy, and manage machine learning and LLM solutions at enterprise scale in
        the cloud — from RAG copilots to secure, production-grade AI platforms.
      </Typography>
      <div className="hero-reveal hero-reveal-3">
        <CtaButtons />
        <SocialLinks />
      </div>
    </div>
    <div className="hero-canvas-wrap">
      <HeroLabCanvas />
    </div>
  </div>
);

export default HeaderSection;
