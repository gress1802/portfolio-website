"use client";

import { Typography } from '@mui/material';

interface SectionHeadingProps {
  index: string;
  title: string;
}

const SectionHeading = ({ index, title }: SectionHeadingProps) => (
  <div style={{ marginBottom: 32 }}>
    <Typography
      variant="h4"
      component="h2"
      sx={{ display: 'inline-flex', alignItems: 'baseline', gap: 1.5 }}
    >
      <span style={{ fontFamily: 'monospace', color: '#64ffda', fontSize: '1.2rem' }}>
        {index} /
      </span>
      {title}
    </Typography>
    <div
      style={{
        height: 2,
        width: 64,
        background: 'linear-gradient(90deg, #64ffda, transparent)',
        margin: '12px auto 0',
      }}
    />
  </div>
);

export default SectionHeading;
