"use client";

import { useRef, useState, useEffect } from 'react';
import { Typography } from '@mui/material';
import SectionHeading from './SectionHeading';
import NeuralBackdrop from './three/NeuralBackdropLazy';
import FadeBackdrop from './FadeBackdrop';
import { skillCategories, certifications, education, contact } from '../data/portfolioData';

const IntroductionSection = () => {
  const [isVisible, setIsVisible] = useState(false);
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

  return (
    <div ref={sectionRef} className={`corner-section${isVisible ? ' visible' : ''}`}>
      <FadeBackdrop>
        <NeuralBackdrop />
      </FadeBackdrop>
      <div style={{ position: 'relative', zIndex: 1, width: '100%', maxWidth: 720 }}>
        <SectionHeading index="01" title="Introduction" />
        <Typography
          variant="body2"
          sx={{ fontFamily: 'monospace', color: 'primary.main', mb: 3, letterSpacing: 0.5 }}
        >
          {contact.title} · {contact.location}
        </Typography>
        <Typography variant="body1" sx={{ textAlign: 'left', lineHeight: 1.8 }}>
          I’m passionate about building practical AI and data-driven solutions that make a real
          impact. At Lean TECHniques, I specialize in AI engineering and platform — designing,
          deploying, and managing advanced machine learning and large language model solutions at
          enterprise scale in the cloud.
        </Typography>
        <Typography variant="body1" sx={{ mt: 2, textAlign: 'left', lineHeight: 1.8 }}>
          My experience includes automating infrastructure with Terraform/Bicep and Azure
          DevOps/GitHub, building secure and scalable cloud networks, and developing full-stack
          applications using Microsoft Foundry, Azure Machine Learning, Python, and modern
          JavaScript frameworks. I’ve delivered projects ranging from enterprise chatbots and
          scalable API management to RAG applications and intelligent document analysis tools —
          always focused on improving efficiency and user experience.
        </Typography>
        <Typography variant="body1" sx={{ mt: 2, mb: 5, textAlign: 'left', lineHeight: 1.8 }}>
          I value collaboration, continuous learning, and working closely with others to solve
          meaningful problems. Above all, I’m customer-obsessed — motivated by the opportunity to
          build solutions that truly meet user needs, solve real business problems, and drive
          measurable value.
        </Typography>

        <Typography variant="h5" component="h3" sx={{ mb: 3 }}>
          Technical Skills and Tools
        </Typography>
        <div className="skill-grid">
          {skillCategories.map((category) => (
            <div key={category.category} className="skill-row">
              <span className="skill-category">{category.category}</span>
              <div className="skill-chips">
                {category.skills.map((skill) => (
                  <span key={skill} className="skill-chip">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <Typography variant="h5" component="h3" sx={{ mt: 6, mb: 3 }}>
          Certifications &amp; Education
        </Typography>
        <div className="skill-grid" style={{ display: 'flex', flexWrap: 'wrap', gap: 12, justifyContent: 'center' }}>
          {certifications.map((cert) => (
            <div key={cert.name} className="credential-card">
              <span className="credential-badge">MS</span>
              <div>
                <div className="credential-name">{cert.name}</div>
                <div className="credential-meta">
                  {cert.issuer}
                  {cert.issued ? ` · ${cert.issued}` : ''}
                </div>
              </div>
            </div>
          ))}
          {education.map((edu) => (
            <div key={edu.degree} className="credential-card">
              <span className="credential-badge">ED</span>
              <div>
                <div className="credential-name">{edu.degree}</div>
                <div className="credential-meta">
                  {edu.school} · {edu.date}
                  {edu.detail ? ` · ${edu.detail}` : ''}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default IntroductionSection;
