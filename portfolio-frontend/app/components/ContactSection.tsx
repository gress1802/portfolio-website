"use client";

import { useRef, useState, useEffect } from 'react';
import { Button, Typography, Link } from '@mui/material';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import CheckIcon from '@mui/icons-material/Check';
import SectionHeading from './SectionHeading';
import ContactOrbBackdrop from './three/ContactOrbBackdropLazy';
import FadeBackdrop from './FadeBackdrop';
import { contact } from '../data/portfolioData';

const ContactSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [copied, setCopied] = useState(false);
  const sectionRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setIsVisible(entry.isIntersecting);
        });
      },
      { threshold: 0.1 }
    );

    const node = sectionRef.current;
    if (node) observer.observe(node);
    return () => {
      if (node) observer.unobserve(node);
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable — the mailto link still works.
    }
  };

  return (
    <div ref={sectionRef} className={`corner-section${isVisible ? ' visible' : ''}`}>
      <FadeBackdrop>
        <ContactOrbBackdrop />
      </FadeBackdrop>
      {/* Signal pulse rings behind the panel */}
      <div className={`contact-pulse${isVisible ? ' visible' : ''}`} aria-hidden>
        <span />
        <span />
      </div>
      <div className="contact-panel" style={{ position: 'relative', zIndex: 1 }}>
        <SectionHeading index="04" title="Contact" />
        <Typography variant="h5" component="p" sx={{ mb: 1 }}>
          Ready to connect?
        </Typography>
        <Typography variant="body1" sx={{ mb: 3 }}>
          Feel free to reach out to me on any of these platforms.
        </Typography>
        <div style={{ marginBottom: 24 }}>
          <Link href={contact.github} className="contact-link" sx={{ color: 'primary.main' }} target="_blank" rel="noopener">
            GitHub
          </Link>
          <Link href={contact.linkedin} className="contact-link" sx={{ color: 'primary.main' }} target="_blank" rel="noopener">
            LinkedIn
          </Link>
          <Link href={`mailto:${contact.email}`} className="contact-link" sx={{ color: 'primary.main' }}>
            Email
          </Link>
        </div>
        <Button
          variant="outlined"
          color="primary"
          size="small"
          onClick={handleCopyEmail}
          startIcon={copied ? <CheckIcon /> : <ContentCopyIcon />}
          sx={{ fontFamily: 'monospace', textTransform: 'none' }}
        >
          {copied ? 'Email copied' : 'Copy email'}
        </Button>
      </div>
    </div>
  );
};

export default ContactSection;
