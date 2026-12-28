"use client";

import { useEffect, useRef, useState } from 'react';
import { Typography } from '@mui/material';
import CloudIcon from '@mui/icons-material/Cloud';
import TravelExploreIcon from '@mui/icons-material/TravelExplore';
import BarChartIcon from '@mui/icons-material/BarChart';
import PeopleIcon from '@mui/icons-material/People';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import SectionHeading from './SectionHeading';
import CareerStreamBackdrop from './three/CareerStreamBackdropLazy';
import FadeBackdrop from './FadeBackdrop';
import { workExperience, WorkExperience } from '../data/portfolioData';

const ROLE_ICONS: Record<WorkExperience['icon'], React.ElementType> = {
  'ai-cloud': CloudIcon,
  copilot: TravelExploreIcon,
  data: BarChartIcon,
  people: PeopleIcon,
};

// One role. Layout is pure CSS: a single column on phones (details behind a
// toggle) and an alternating timeline with everything visible on wide screens.
const RoleCard = ({ job, index }: { job: WorkExperience; index: number }) => {
  const [open, setOpen] = useState(false);
  const [inView, setInView] = useState(false);
  const ref = useRef<HTMLLIElement | null>(null);
  const Icon = ROLE_ICONS[job.icon];
  const detailsId = `role-details-${index}`;

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.05 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <li ref={ref} className={`role${inView ? ' in-view' : ''}`}>
      <span className="role-dot" aria-hidden>
        <Icon sx={{ fontSize: 16, color: 'primary.main' }} />
      </span>
      <div className="timeline-card">
        <Typography variant="h6" component="h3" sx={{ fontWeight: 'bold', color: 'text.primary', lineHeight: 1.35 }}>
          {job.title}
        </Typography>
        <Typography variant="subtitle1" component="p" sx={{ color: 'text.secondary' }}>
          {job.company}
        </Typography>
        <Typography variant="body2" sx={{ color: '#a8b2d1' }}>
          {job.date} · {Array.isArray(job.location) ? job.location.join(' & ') : job.location}
        </Typography>
        {job.focus && (
          <Typography variant="body2" sx={{ color: 'primary.main', mt: 1.5 }}>
            {job.focus}
          </Typography>
        )}
        <div id={detailsId} className={`role-details${open ? ' open' : ''}`}>
          <ul className="detail-list">
            {job.responsibilities.map((task) => (
              <Typography key={task} component="li" variant="body2">
                {task}
              </Typography>
            ))}
          </ul>
        </div>
        <button
          type="button"
          className="project-detail-toggle role-toggle"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-controls={detailsId}
          aria-label={`${open ? 'Hide' : 'View'} details: ${job.title}`}
        >
          {open ? 'Hide details' : 'View details'}
          <ExpandMoreIcon fontSize="small" sx={{ transform: open ? 'rotate(180deg)' : 'none' }} />
        </button>
      </div>
    </li>
  );
};

export default function WorkExperienceSection() {
  return (
    <div className="experience-section">
      <FadeBackdrop>
        <CareerStreamBackdrop />
      </FadeBackdrop>
      <div style={{ position: 'relative', zIndex: 1 }}>
        <SectionHeading index="02" title="Experience" />
        <div className="role-timeline">
        <div className="signal-line" aria-hidden />
        <ol className="role-list">
          {workExperience.map((job, index) => (
            <RoleCard key={`${job.title}-${job.company}`} job={job} index={index} />
          ))}
        </ol>
        </div>
      </div>
    </div>
  );
}
