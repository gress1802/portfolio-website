"use client";

import { createContext, useCallback, useContext, useMemo, useRef, useState } from 'react';
import type { ProjectId } from '../data/portfolioData';
import { scrollToElement } from '../lib/scroll';

export type ActiveSection = 'hero' | 'introduction' | 'projects' | 'experience' | 'contact';

interface LabState {
  hoveredProjectId: ProjectId | null;
  selectedProjectId: ProjectId | null;
  activeSection: ActiveSection;
  setHoveredProjectId: (id: ProjectId | null) => void;
  selectProject: (id: ProjectId) => void;
  setActiveSection: (section: ActiveSection) => void;
}

const LabContext = createContext<LabState | null>(null);

export function LabProvider({ children }: { children: React.ReactNode }) {
  const [hoveredProjectId, setHoveredProjectId] = useState<ProjectId | null>(null);
  const [selectedProjectId, setSelectedProjectId] = useState<ProjectId | null>(null);
  const [activeSection, setActiveSection] = useState<ActiveSection>('hero');
  const clearTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Selecting an artifact scrolls to its card and highlights it for 1.5s.
  const selectProject = useCallback((id: ProjectId) => {
    setSelectedProjectId(id);
    scrollToElement(document.getElementById(`project-card-${id}`), 'center');
    if (clearTimer.current) clearTimeout(clearTimer.current);
    clearTimer.current = setTimeout(() => setSelectedProjectId(null), 1500);
  }, []);

  const value = useMemo(
    () => ({
      hoveredProjectId,
      selectedProjectId,
      activeSection,
      setHoveredProjectId,
      selectProject,
      setActiveSection,
    }),
    [hoveredProjectId, selectedProjectId, activeSection, selectProject]
  );

  return <LabContext.Provider value={value}>{children}</LabContext.Provider>;
}

export function useLab(): LabState {
  const ctx = useContext(LabContext);
  if (!ctx) {
    throw new Error('useLab must be used within a LabProvider');
  }
  return ctx;
}
