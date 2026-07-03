"use client";

import { Typography } from '@mui/material';
import { projects } from '../../data/portfolioData';

// Static fallback shown when WebGL is unavailable or reduced motion is
// preferred with no canvas: a simple panel listing the same project links.
const WebGLFallback = () => {
  const scrollToProject = (id: string) => {
    const card = document.getElementById(`project-card-${id}`);
    if (card) card.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  return (
    <div
      role="img"
      aria-label="Project lab overview. Project links are also available in the Projects section below."
      style={{
        width: '100%',
        height: '100%',
        minHeight: 320,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 12,
        borderRadius: 8,
        border: '1px solid rgba(100, 255, 218, 0.25)',
        background:
          'radial-gradient(circle at 50% 40%, rgba(100, 255, 218, 0.08), rgba(17, 34, 64, 0.4) 70%)',
        padding: 24,
      }}
    >
      <Typography variant="h5" sx={{ fontFamily: 'monospace', letterSpacing: 2 }}>
        [ JG ]
      </Typography>
      <Typography variant="body2" sx={{ color: '#8892b0', mb: 1 }}>
        AI • Cloud • ML • Platform
      </Typography>
      {projects.map((project) => (
        <Typography
          key={project.id}
          component="button"
          onClick={() => scrollToProject(project.id)}
          sx={{
            background: 'none',
            border: 'none',
            color: '#64ffda',
            cursor: 'pointer',
            fontFamily: 'monospace',
            fontSize: '0.8rem',
            '&:hover': { textDecoration: 'underline' },
          }}
        >
          {project.artifactLabel}
        </Typography>
      ))}
    </div>
  );
};

export default WebGLFallback;
