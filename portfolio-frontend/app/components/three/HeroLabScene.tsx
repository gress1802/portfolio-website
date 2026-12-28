"use client";

import { useMemo, useRef, useState } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Html, Line } from '@react-three/drei';
import * as THREE from 'three';
import ProjectArtifact, { CYAN, LIGHT, MUTED } from './ProjectArtifact';
import AzureArtifact from './artifacts/AzureArtifact';
import CancerArtifact from './artifacts/CancerArtifact';
import BertArtifact from './artifacts/BertArtifact';
import JobSearchArtifact from './artifacts/JobSearchArtifact';
import SalesCopilotArtifact from './artifacts/SalesCopilotArtifact';
import { useLab } from '../LabContext';
import { scrollToId } from '../../lib/scroll';
import type { ProjectId } from '../../data/portfolioData';
import { projects } from '../../data/portfolioData';

interface HeroLabSceneProps {
  reducedMotion: boolean;
  mobile: boolean;
}

const ORBIT_RADIUS = 2.5;

interface ArtifactSlot {
  id: ProjectId;
  position: [number, number, number];
  Component: React.ComponentType<{ reducedMotion: boolean }>;
}

const buildSlots = (): ArtifactSlot[] => {
  const components: Record<ProjectId, React.ComponentType<{ reducedMotion: boolean }>> = {
    'ai-platform': AzureArtifact,
    'floor-plan-ai': CancerArtifact,
    'servicenow-chatbot': BertArtifact,
    'copilot-search': JobSearchArtifact,
    'sales-copilot': SalesCopilotArtifact,
  };
  const heights = [0.5, -0.3, 0.35, -0.45, 0.1];
  return projects.map((project, i) => {
    const angle = (i / projects.length) * Math.PI * 2 - Math.PI / 2;
    return {
      id: project.id,
      position: [
        Math.cos(angle) * ORBIT_RADIUS,
        heights[i % heights.length],
        Math.sin(angle) * ORBIT_RADIUS,
      ] as [number, number, number],
      Component: components[project.id],
    };
  });
};

// Central artifact representing Joseph: glass cube with wireframe edges,
// internal particles, and orbit rings.
const CentralCube = ({ reducedMotion }: { reducedMotion: boolean }) => {
  const cubeRef = useRef<THREE.Group>(null);
  const innerRef = useRef<THREE.Points>(null);
  const [hovered, setHovered] = useState(false);

  const innerParticles = useMemo(() => {
    const positions = new Float32Array(40 * 3);
    for (let i = 0; i < positions.length; i++) {
      positions[i] = (Math.random() - 0.5) * 0.7;
    }
    return positions;
  }, []);

  useFrame((state, delta) => {
    if (reducedMotion) return;
    if (cubeRef.current) {
      cubeRef.current.rotation.y += delta * 0.25;
      cubeRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.3) * 0.1;
    }
    if (innerRef.current) {
      innerRef.current.rotation.y -= delta * 0.5;
    }
  });

  return (
    <group
      onClick={(event) => {
        event.stopPropagation();
        scrollToId('introduction-section');
      }}
      onPointerOver={(event) => {
        event.stopPropagation();
        setHovered(true);
        document.body.style.cursor = 'pointer';
      }}
      onPointerOut={() => {
        setHovered(false);
        document.body.style.cursor = 'auto';
      }}
    >
      {/* Invisible hitbox covering the cube and its rings for stable hover */}
      <mesh>
        <sphereGeometry args={[1.15, 12, 12]} />
        <meshBasicMaterial transparent opacity={0} depthWrite={false} colorWrite={false} />
      </mesh>
      <group ref={cubeRef} scale={hovered ? 1.1 : 1}>
        <mesh>
          <boxGeometry args={[0.9, 0.9, 0.9]} />
          <meshPhysicalMaterial
            color={CYAN}
            transparent
            opacity={0.08}
            roughness={0.1}
            metalness={0}
            depthWrite={false}
          />
        </mesh>
        <lineSegments>
          <edgesGeometry args={[new THREE.BoxGeometry(0.9, 0.9, 0.9)]} />
          <lineBasicMaterial color={CYAN} transparent opacity={0.9} />
        </lineSegments>
        <points ref={innerRef}>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              args={[innerParticles, 3]}
            />
          </bufferGeometry>
          <pointsMaterial color={CYAN} size={0.03} transparent opacity={0.9} sizeAttenuation />
        </points>
      </group>
      <mesh rotation={[Math.PI / 2.4, 0, 0.4]}>
        <torusGeometry args={[0.85, 0.006, 8, 64]} />
        <meshBasicMaterial color={CYAN} transparent opacity={0.35} />
      </mesh>
      <mesh rotation={[Math.PI / 1.8, 0.5, -0.4]}>
        <torusGeometry args={[1.05, 0.004, 8, 64]} />
        <meshBasicMaterial color={MUTED} transparent opacity={0.3} />
      </mesh>
      {hovered && (
        <Html center position={[0, 1.1, 0]} style={{ pointerEvents: 'none' }} zIndexRange={[10, 0]}>
          <div
            style={{
              background: 'rgba(17, 34, 64, 0.9)',
              border: `1px solid ${CYAN}`,
              borderRadius: 6,
              padding: '6px 12px',
              whiteSpace: 'nowrap',
              textAlign: 'center',
              fontFamily: 'monospace',
            }}
          >
            <div style={{ color: LIGHT, fontSize: 13, fontWeight: 700 }}>Joseph Gress</div>
            <div style={{ color: CYAN, fontSize: 10, marginTop: 2 }}>
              AI • Cloud • ML • Platform
            </div>
          </div>
        </Html>
      )}
    </group>
  );
};

const ParticleField = ({ count, reducedMotion }: { count: number; reducedMotion: boolean }) => {
  const pointsRef = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const array = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const radius = 2 + Math.random() * 3;
      const theta = Math.random() * Math.PI * 2;
      const y = (Math.random() - 0.5) * 4;
      array[i * 3] = Math.cos(theta) * radius;
      array[i * 3 + 1] = y;
      array[i * 3 + 2] = Math.sin(theta) * radius;
    }
    return array;
  }, [count]);

  useFrame((_, delta) => {
    if (reducedMotion || !pointsRef.current) return;
    pointsRef.current.rotation.y += delta * 0.02;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial color={MUTED} size={0.02} transparent opacity={0.5} sizeAttenuation />
    </points>
  );
};

const HeroLabScene = ({ reducedMotion, mobile }: HeroLabSceneProps) => {
  const orbitRef = useRef<THREE.Group>(null);
  const speedRef = useRef(0.08);
  const { activeSection, hoveredProjectId, selectedProjectId } = useLab();
  const slots = useMemo(buildSlots, []);
  // Shrink the scene on narrow canvases so orbiting artifacts aren't cut off.
  const viewportWidth = useThree((state) => state.viewport.width);
  const sceneScale = Math.min(1, viewportWidth / 7.4);

  useFrame((_, delta) => {
    if (reducedMotion || !orbitRef.current) return;
    // Freeze the orbit while an artifact is hovered/selected so it doesn't
    // slide out from under the cursor; ease back up afterwards.
    const target =
      hoveredProjectId || selectedProjectId ? 0 : activeSection === 'hero' ? 0.08 : 0.03;
    speedRef.current += (target - speedRef.current) * Math.min(delta * 6, 1);
    orbitRef.current.rotation.y += delta * speedRef.current;
  });

  return (
    <>
      <ambientLight intensity={0.6} />
      <directionalLight position={[4, 6, 4]} intensity={1.2} color="#ffffff" />
      <pointLight position={[0, 0, 0]} color={CYAN} intensity={3} distance={6} decay={2} />

      <group scale={sceneScale}>
      <CentralCube reducedMotion={reducedMotion} />

      <group ref={orbitRef}>
        {slots.map((slot, i) => {
          const project = projects[i];
          return (
            <group key={slot.id}>
              <Line
                points={[[0, 0, 0], slot.position]}
                color={CYAN}
                transparent
                opacity={0.12}
                lineWidth={1}
              />
              <ProjectArtifact
                projectId={slot.id}
                label={project.artifactLabel}
                subLabel={project.artifactSubLabel}
                position={slot.position}
                floatOffset={i * 1.3}
                reducedMotion={reducedMotion}
                extraHighlight={slot.id === 'ai-platform' && activeSection === 'experience'}
              >
                <slot.Component reducedMotion={reducedMotion} />
              </ProjectArtifact>
            </group>
          );
        })}
      </group>

      </group>

      <ParticleField count={mobile ? 60 : 160} reducedMotion={reducedMotion} />
    </>
  );
};

export default HeroLabScene;
