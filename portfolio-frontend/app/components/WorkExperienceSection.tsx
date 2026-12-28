"use client";

import { useState, useEffect } from 'react';
import {
  Typography,
  useMediaQuery,
  useTheme,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Divider,
  Slide,
} from '@mui/material';
import { Timeline, TimelineItem, TimelineSeparator, TimelineConnector, TimelineContent, TimelineDot } from '@mui/lab';
import CloudIcon from '@mui/icons-material/Cloud';
import TravelExploreIcon from '@mui/icons-material/TravelExplore';
import BarChartIcon from '@mui/icons-material/BarChart';
import PeopleIcon from '@mui/icons-material/People';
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

interface WorkExperienceDialogProps {
  open: boolean;
  handleClose: () => void;
  job: WorkExperience | null;
}

function WorkExperienceDialog({ open, handleClose, job }: WorkExperienceDialogProps) {
  if (!job) return null;

  return (
    <Dialog open={open} onClose={handleClose}>
      <DialogTitle>{job.title}</DialogTitle>
      <DialogContent>
        <Typography variant="subtitle1">{job.company}</Typography>
        <Typography variant="subtitle2">
          {Array.isArray(job.location) ? job.location.join(' & ') : job.location}
        </Typography>
        <Typography variant="body2" color="text.secondary" mb={2}>
          {job.date}
        </Typography>
        {job.focus && (
          <Typography variant="body2" sx={{ color: 'primary.main', mb: 1 }}>
            {job.focus}
          </Typography>
        )}
        <ul className="detail-list">
          {job.responsibilities.map((task, idx) => (
            <li key={idx}>
              <Typography variant="body2">{task}</Typography>
            </li>
          ))}
        </ul>
      </DialogContent>
      <DialogActions>
        <Button onClick={handleClose} color="primary">
          Close
        </Button>
      </DialogActions>
    </Dialog>
  );
}

export default function WorkExperienceSection() {
  const [openDialog, setOpenDialog] = useState<boolean>(false);
  const [selectedJob, setSelectedJob] = useState<WorkExperience | null>(null);
  const [visibleItems, setVisibleItems] = useState<boolean[]>(new Array(workExperience.length).fill(false));
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  useEffect(() => {
    const handleScroll = () => {
      const elements = document.querySelectorAll('.timeline-item');
      elements.forEach((el, index) => {
        const rect = el.getBoundingClientRect();
        const isVisible = rect.top < window.innerHeight && rect.bottom > 0;

        setVisibleItems((prev) => {
          if (prev[index] === isVisible) return prev;
          const newState = [...prev];
          newState[index] = isVisible;
          return newState;
        });
      });
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const handleOpenDialog = (job: WorkExperience) => {
    setSelectedJob(job);
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
    setSelectedJob(null);
  };

  return (
    <div style={{ padding: '64px 0', textAlign: 'center', position: 'relative' }}>
      <FadeBackdrop>
        <CareerStreamBackdrop />
      </FadeBackdrop>
      <div style={{ position: 'relative', zIndex: 1 }}>
        <SectionHeading index="03" title="Experience" />
      </div>
      <div style={{ position: 'relative', zIndex: 1 }}>
        {/* Signal pulse behind the timeline's central axis */}
        <div className="signal-line" aria-hidden />
        <Timeline position="alternate" sx={{ padding: 0 }}>
          {workExperience.map((job, index) => {
            const Icon = ROLE_ICONS[job.icon];
            return (
              <TimelineItem
                key={index}
                position={isMobile ? (index % 2 === 0 ? 'right' : 'left') : (index % 2 === 0 ? 'left' : 'right')}
                className="timeline-item"
              >
                <TimelineSeparator>
                  <TimelineDot
                    color="primary"
                    variant="outlined"
                    sx={{ borderColor: 'primary.main', p: 0.75, backgroundColor: 'background.paper' }}
                  >
                    <Icon sx={{ fontSize: 16, color: 'primary.main' }} />
                  </TimelineDot>
                  {index < workExperience.length - 1 && (
                    <TimelineConnector sx={{ backgroundColor: 'rgba(100, 255, 218, 0.25)' }} />
                  )}
                </TimelineSeparator>
                <TimelineContent>
                  <Slide
                    direction={isMobile ? (index % 2 === 0 ? 'left' : 'right') : (index % 2 === 0 ? 'right' : 'left')}
                    in={visibleItems[index]}
                    timeout={600}
                  >
                    <div
                      className="timeline-card"
                      onClick={isMobile ? () => handleOpenDialog(job) : undefined}
                      onKeyDown={
                        isMobile
                          ? (event) => {
                              if (event.key === 'Enter' || event.key === ' ') {
                                event.preventDefault();
                                handleOpenDialog(job);
                              }
                            }
                          : undefined
                      }
                      role={isMobile ? 'button' : undefined}
                      tabIndex={isMobile ? 0 : undefined}
                      style={{
                        cursor: isMobile ? 'pointer' : 'default',
                        fontSize: isMobile ? '0.875rem' : 'inherit',
                      }}
                    >
                      <Typography variant={isMobile ? 'body1' : 'h6'} component="h3" sx={{ fontWeight: 'bold', color: 'text.primary' }}>
                        {job.title}
                      </Typography>
                      <Divider sx={{ my: 1 }} />
                      <Typography variant={isMobile ? 'body2' : 'subtitle1'}>{job.company}</Typography>
                      <Typography variant="body2" color="text.secondary" sx={{ fontStyle: 'italic' }}>
                        {job.date}
                      </Typography>
                      {isMobile && (
                        <Typography variant="body2" sx={{ color: 'primary.main', mt: 1, fontFamily: 'monospace' }}>
                          View details
                        </Typography>
                      )}
                      {job.focus && !isMobile && (
                        <Typography variant="body2" sx={{ color: 'primary.main', mt: 1 }}>
                          {job.focus}
                        </Typography>
                      )}
                      {!isMobile && (
                        <ul className="detail-list">
                          {job.responsibilities.map((task, idx) => (
                            <li key={idx}>
                              <Typography variant="body2">{task}</Typography>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </Slide>
                </TimelineContent>
              </TimelineItem>
            );
          })}
        </Timeline>
      </div>
      {selectedJob && (
        <WorkExperienceDialog open={openDialog} handleClose={handleCloseDialog} job={selectedJob} />
      )}
    </div>
  );
}
