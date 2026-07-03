"use client";

import AnimatedProjectCard from './AnimatedProjectCard';
import SectionHeading from './SectionHeading';
import { projects } from '../data/portfolioData';

const ProjectSection = () => {
  return (
    <div className="project-section">
      <SectionHeading index="02" title="Project Artifacts" />
      <div className="project-grid">
        {projects.map((project, index) => (
          <AnimatedProjectCard key={project.id} project={project} isLeftAligned={index % 2 === 0} />
        ))}
      </div>
    </div>
  );
};

export default ProjectSection;
