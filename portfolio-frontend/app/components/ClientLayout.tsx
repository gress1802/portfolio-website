"use client";

import { useEffect, useState } from 'react';
import { Container, Typography } from '@mui/material';
import CustomThemeProvider from './ThemeProvider';

const BUILD_YEAR = 2026;

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  // Set after mount: the page is pre-rendered at build time, so reading the
  // clock during render would mismatch once the year rolls over.
  const [year, setYear] = useState(BUILD_YEAR);
  useEffect(() => setYear(new Date().getFullYear()), []);

  return (
    <CustomThemeProvider>
      <Container
        component="main"
        maxWidth={false}
        sx={{
          backgroundColor: '#0a192f', // Navy blue background
          minHeight: '100vh',
          color: 'white',
          width: '100%',
          padding: 0,
        }}
      >
        {children}
      </Container>
      <footer>
        <Container
          maxWidth={false}
          sx={{
            py: 4,
            textAlign: 'center',
            backgroundColor: '#0a192f',
            color: 'white',
            width: '100%',
            padding: 0,
          }}
        >
          <Typography variant="body2" color="textSecondary">
            &copy; {year} Joseph Gress. All rights reserved.
          </Typography>
        </Container>
      </footer>
    </CustomThemeProvider>
  );
}