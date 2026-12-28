"use client";

import { useRef, useState, useEffect } from 'react';
import { Collapse, Typography } from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { useLab } from './LabContext';
import CloudIcon from '@mui/icons-material/CloudOutlined';
import ArchitectureIcon from '@mui/icons-material/Architecture';
import SupportAgentIcon from '@mui/icons-material/SupportAgent';
import ManageSearchIcon from '@mui/icons-material/ManageSearch';
import QuestionAnswerIcon from '@mui/icons-material/QuestionAnswerOutlined';
import type { Project, ProjectId } from '../data/portfolioData';

const PROJECT_ICONS: Record<ProjectId, React.ElementType> = {
  'ai-platform': CloudIcon,
  'floor-plan-ai': ArchitectureIcon,
  'servicenow-chatbot': SupportAgentIcon,
  'copilot-search': ManageSearchIcon,
  'sales-copilot': QuestionAnswerIcon,
};

interface AnimatedProjectCardProps {
  project: Project;
  isLeftAligned: boolean;
}

const AnimatedProjectCard: React.FC<AnimatedProjectCardProps> = ({ project, isLeftAligned }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const cardRef = useRef<HTMLDivElement | null>(null);
  const { hoveredProjectId, selectedProjectId, setHoveredProjectId } = useLab();
  const Icon = PROJECT_ICONS[project.id];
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
          <span className="project-icon" aria-hidden>
            <Icon sx={{ fontSize: 22, color: 'primary.main' }} />
          </span>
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
          sx={{ fontFamily: 'monospace', color: '#a8b2d1', display: 'block', mb: 1 }}
        >
          {project.date}
        </Typography>
        <Collapse in={expanded}>
          <ul className="detail-list">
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
          aria-label={`${expanded ? 'Hide' : 'View'} details: ${project.title}`}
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
