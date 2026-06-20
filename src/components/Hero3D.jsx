import React, { useState, useEffect, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { PointMaterial, Points, Float } from '@react-three/drei';
import * as THREE from 'three';

// Particle Field Reacting to Mouse
function ParticleField({ mouseRef }) {
  const ref = useRef();
  
  const [positions] = useState(() => {
    const coords = new Float32Array(900 * 3);
    for (let i = 0; i < 900; i++) {
      const u = Math.random();
      const v = Math.random();
      const theta = u * 2.0 * Math.PI;
      const phi = Math.acos(2.0 * v - 1.0);
      const r = 2.5 + Math.random() * 5.5; // spherical shell
      coords[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      coords[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      coords[i * 3 + 2] = r * Math.cos(phi);
    }
    return coords;
  });

  useFrame((state, delta) => {
    if (ref.current) {
      // Constant background spin
      ref.current.rotation.z += delta * 0.015;
      
      // Sway based on mouse pointer coordinates
      const targetX = mouseRef.current.x * 0.25;
      const targetY = -mouseRef.current.y * 0.25;
      
      ref.current.rotation.x = THREE.MathUtils.lerp(ref.current.rotation.x, targetY, 0.05);
      ref.current.rotation.y = THREE.MathUtils.lerp(ref.current.rotation.y, targetX, 0.05);
    }
  });

  return (
    <Points ref={ref} positions={positions} stride={3} frustumCulled={false}>
      <PointMaterial
        transparent
        color="#00f2fe"
        size={0.055}
        sizeAttenuation={true}
        depthWrite={false}
        opacity={0.65}
      />
    </Points>
  );
}

// Glowing subject nodes
function SubjectNode({ position, color, title, onNodeClick }) {
  const meshRef = useRef();
  const [hovered, setHover] = useState(false);

  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * (hovered ? 1.6 : 0.45);
      meshRef.current.rotation.x += delta * (hovered ? 0.9 : 0.22);
    }
  });

  return (
    <Float speed={2.5} rotationIntensity={0.6} floatIntensity={1.2} floatingRange={[-0.3, 0.3]}>
      <mesh
        position={position}
        ref={meshRef}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHover(true);
        }}
        onPointerOut={() => setHover(false)}
        onClick={() => onNodeClick(title)}
      >
        <octahedronGeometry args={[hovered ? 0.52 : 0.42, 0]} />
        <meshStandardMaterial
          color={hovered ? '#ffffff' : color}
          emissive={color}
          emissiveIntensity={hovered ? 2.5 : 1.2}
          wireframe
          roughness={0.1}
          metalness={0.9}
        />
      </mesh>
    </Float>
  );
}

// Subcomponents Group responding to Cursor
function InteractiveGroup({ mouseRef, onNodeClick, positionX }) {
  const groupRef = useRef();

  useFrame((state, delta) => {
    if (groupRef.current) {
      const targetX = mouseRef.current.x * 0.4;
      const targetY = -mouseRef.current.y * 0.4;

      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetX, 0.05);
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetY, 0.05);
    }
  });

  return (
    <group ref={groupRef} position={[positionX, 0, 0]}>
      {/* Central Core */}
      <Float speed={1.2} floatIntensity={0.4}>
        <mesh>
          <dodecahedronGeometry args={[0.65, 0]} />
          <meshStandardMaterial
            color="#0d0d1e"
            emissive="#9d4edd"
            emissiveIntensity={0.4}
            roughness={0.2}
            metalness={0.8}
          />
        </mesh>
      </Float>

      {/* Outer Floating Subject Nodes */}
      <SubjectNode position={[-1.7, 0.7, 0]} color="#00f2fe" title="Coding" onNodeClick={onNodeClick} />
      <SubjectNode position={[1.7, 0.7, 0.4]} color="#c084fc" title="Science" onNodeClick={onNodeClick} />
      <SubjectNode position={[-1.2, -0.9, 0.3]} color="#ff9e00" title="Math" onNodeClick={onNodeClick} />
      <SubjectNode position={[1.2, -0.9, -0.3]} color="#ff007f" title="Literature" onNodeClick={onNodeClick} />
    </group>
  );
}

export default function Hero3D() {
  const [webGlError, setWebGlError] = useState(false);
  const mouseRef = useRef({ x: 0, y: 0 });
  const [positionX, setPositionX] = useState(1.4);

  // Monitor Window Pointer events
  useEffect(() => {
    const handleMouseMove = (e) => {
      // Normalize values between -1 and 1
      mouseRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouseRef.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener('mousemove', handleMouseMove);

    const handleResize = () => {
      setPositionX(window.innerWidth > 968 ? 1.4 : 0);
    };
    handleResize();
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const handleNodeClick = (subject) => {
    // Scroll to the course catalog section
    const catalogElement = document.getElementById('courses-catalog');
    if (catalogElement) {
      catalogElement.scrollIntoView({ behavior: 'smooth' });
    }
    // Dispatch catalog filter events
    const filterEvent = new CustomEvent('setCourseFilter', { detail: subject.toLowerCase() });
    window.dispatchEvent(filterEvent);
  };

  if (webGlError) {
    return null; // Silent render collapse in transparent background mode
  }

  return (
    <div className="hero-3d-container" style={{ width: '100%', height: '100%', pointerEvents: 'auto' }}>
      <Canvas
        camera={{ position: [0, 0, 4.2], fov: 60 }}
        gl={{ alpha: true, antialias: true }}
        onCreated={({ gl }) => {
          if (!gl) setWebGlError(true);
        }}
        onError={() => setWebGlError(true)}
      >
        <ambientLight intensity={0.25} />
        <pointLight position={[0, 0, 1.5]} intensity={1.8} color="#9d4edd" />
        <directionalLight position={[2, 3, 2]} intensity={1} color="#00f2fe" />
        
        <ParticleField mouseRef={mouseRef} />
        <InteractiveGroup mouseRef={mouseRef} onNodeClick={handleNodeClick} positionX={positionX} />
      </Canvas>
    </div>
  );
}
