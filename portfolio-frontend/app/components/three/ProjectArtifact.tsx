"use client";

import { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';
import { useLab } from '../LabContext';
import type { ProjectId } from '../../data/portfolioData';

export const CYAN = '#64ffda';
export const NAVY = '#0a192f';
export const PAPER = '#112240';
export const MUTED = '#8892b0';
export const LIGHT = '#e6f1ff';

interface ProjectArtifactProps {
  projectId: ProjectId;
  label: string;
  subLabel: string;
  position: [number, number, number];
  floatOffset: number;
  reducedMotion: boolean;
  extraHighlight?: boolean;
  children: React.ReactNode;
}

const ProjectArtifact = ({
  projectId,
  label,
  subLabel,
  position,
  floatOffset,
  reducedMotion,
  extraHighlight = false,
  children,
}: ProjectArtifactProps) => {
  const groupRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);
  const { hoveredProjectId, selectedProjectId, selectProject, setHoveredProjectId } = useLab();

  const highlighted =
    hovered || hoveredProjectId === projectId || selectedProjectId === projectId || extraHighlight;
  const somethingElseActive =
    !highlighted && (hovered || hoveredProjectId !== null || selectedProjectId !== null);

  const bobAmplitude = useRef(0.1);

  useFrame((state, delta) => {
    const group = groupRef.current;
    if (!group) return;
    const targetScale = highlighted ? 1.25 : somethingElseActive ? 0.88 : 1;
    group.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.1);
    if (!reducedMotion) {
      // Settle the bobbing while highlighted so the hover target stays still.
      const targetAmp = highlighted ? 0 : 0.1;
      bobAmplitude.current += (targetAmp - bobAmplitude.current) * Math.min(delta * 6, 1);
      group.position.y =
        position[1] +
        Math.sin(state.clock.elapsedTime * 0.8 + floatOffset) * bobAmplitude.current;
    }
  });

  return (
    <group
      ref={groupRef}
      position={position}
      onClick={(event) => {
        event.stopPropagation();
        selectProject(projectId);
      }}
      onPointerOver={(event) => {
        event.stopPropagation();
        setHovered(true);
        setHoveredProjectId(projectId);
        document.body.style.cursor = 'pointer';
      }}
      onPointerOut={() => {
        setHovered(false);
        setHoveredProjectId(null);
        document.body.style.cursor = 'auto';
      }}
    >
      {/* Invisible hitbox: gives the whole artifact one large, stable pointer
          target instead of its thin moving meshes. */}
      <mesh>
        <sphereGeometry args={[0.65, 12, 12]} />
        <meshBasicMaterial transparent opacity={0} depthWrite={false} colorWrite={false} />
      </mesh>
      {children}
      {highlighted && <pointLight color={CYAN} intensity={4} distance={2.5} decay={2} />}
      {highlighted && (
        <Html center position={[0, 0.85, 0]} style={{ pointerEvents: 'none' }} zIndexRange={[10, 0]}>
          <div
            style={{
              background: 'rgba(17, 34, 64, 0.9)',
              border: `1px solid ${CYAN}`,
              borderRadius: 6,
              padding: '6px 12px',
              whiteSpace: 'nowrap',
              textAlign: 'center',
              fontFamily: 'monospace',
              backdropFilter: 'blur(4px)',
            }}
          >
            <div style={{ color: LIGHT, fontSize: 13, fontWeight: 700 }}>{label}</div>
            <div style={{ color: CYAN, fontSize: 10, marginTop: 2 }}>{subLabel}</div>
          </div>
        </Html>
      )}
    </group>
  );
};

export default ProjectArtifact;
