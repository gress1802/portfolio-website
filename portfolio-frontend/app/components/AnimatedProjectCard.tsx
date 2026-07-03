"use client";

import { useRef, useState, useEffect } from 'react';
import { Collapse, Typography } from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { useLab } from './LabContext';
import MiniArtifactBadge from './three/MiniArtifactBadgeLazy';
import type { Project } from '../data/portfolioData';

interface AnimatedProjectCardProps {
  project: Project;
  isLeftAligned: boolean;
}

const AnimatedProjectCard: React.FC<AnimatedProjectCardProps> = ({ project, isLeftAligned }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const cardRef = useRef<HTMLDivElement | null>(null);
  const { hoveredProjectId, selectedProjectId, setHoveredProjectId } = useLab();
  const linked = selectedProjectId === project.id || hoveredProjectId === project.id;

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setIsVisible(true);
        });
      },
      { threshold: 0.05 }
    );

    const node = cardRef.current;
    if (node) observer.observe(node);
    return () => {
      if (node) observer.unobserve(node);
    };
  }, []);

  const wrapClass = `project-card-wrap ${isLeftAligned ? 'from-left' : 'from-right'}${
    isVisible ? ' in-view' : ''
  }`;

  return (
    <div
      id={`project-card-${project.id}`}
      ref={cardRef}
      className={wrapClass}
      onMouseEnter={() => setHoveredProjectId(project.id)}
      onMouseLeave={() => setHoveredProjectId(null)}
    >
      <div className={`project-card${linked ? ' linked' : ''}`}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8 }}>
          <div style={{ width: 40, height: 40, flexShrink: 0 }}>
            {isVisible && <MiniArtifactBadge projectId={project.id} spinning={linked} />}
          </div>
          <Typography variant="h5" component="h3" sx={{ fontSize: '1.15rem' }}>
            {project.title}
          </Typography>
        </div>
        <Typography variant="body2" sx={{ color: '#ccd6f6', mb: 1.5 }}>
          {project.outcome}
        </Typography>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 12 }}>
          {project.technologies.map((tech) => (
            <span key={tech} className="project-tech-chip">
              {tech}
            </span>
          ))}
        </div>
        <Typography
          variant="caption"
          sx={{ fontFamily: 'monospace', color: '#8892b0', display: 'block', mb: 1 }}
        >
          {project.date}
        </Typography>
        <Collapse in={expanded}>
          <ul style={{ paddingLeft: 20, margin: '8px 0' }}>
            {project.highlights.map((highlight, index) => (
              <Typography key={index} component="li" variant="body2" sx={{ mb: 0.75 }}>
                {highlight}
              </Typography>
            ))}
          </ul>
        </Collapse>
        <button
          type="button"
          className="project-detail-toggle"
          onClick={() => setExpanded((prev) => !prev)}
          aria-expanded={expanded}
        >
          {expanded ? 'Hide details' : 'View details'}
          <ExpandMoreIcon
            fontSize="small"
            sx={{ transform: expanded ? 'rotate(180deg)' : 'none', transition: 'transform 0.3s' }}
          />
        </button>
      </div>
    </div>
  );
};

export default AnimatedProjectCard;
