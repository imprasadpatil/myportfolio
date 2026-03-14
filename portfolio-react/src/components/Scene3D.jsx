import { useRef, useEffect, useState, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Stars, RoundedBox, Sphere, Grid, Float, Cylinder, Cone, Plane } from '@react-three/drei';
import { useTheme } from '../context/ThemeContext';
import * as THREE from 'three';

// --- Shared Mouse Interaction Wrapper ---
const MouseInteractiveGroup = ({ children, factor = 0.05 }) => {
  const groupRef = useRef();
  const mouse = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useFrame(() => {
    if (groupRef.current) {
        const targetX = (mouse.current.y * Math.PI) / 8;
        const targetY = (mouse.current.x * Math.PI) / 8;
        groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetX, factor);
        groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetY, factor);
    }
  });

  return <group ref={groupRef}>{children}</group>;
};

// --- Bg 1: Ocean Deepwater ---
const OceanDeepwater = ({ playing, isPro }) => {
  const bubblesRef = useRef();
  const raysRef = useRef();
  const dummy = useMemo(() => new THREE.Object3D(), []);
  
  const [bubbles] = useState(() => Array.from({ length: 400 }, () => ({
    x: (Math.random() - 0.5) * 40, y: (Math.random() - 0.5) * 40, z: (Math.random() - 0.5) * 20 - 2,
    speed: Math.random() * 0.02 + 0.005, wobbleSpeed: Math.random() * 2 + 1,
    wobbleFactor: Math.random() * 100, scale: Math.random() * 0.2 + 0.05,
  })));

  useFrame((state) => {
    if (!playing) return;
    const time = state.clock.getElapsedTime();
    
    if (bubblesRef.current) {
        bubbles.forEach((b, i) => {
          b.y += b.speed;
          if (b.y > 20) { b.y = -20; b.x = (Math.random() - 0.5) * 40; }
          const wX = Math.sin(time * b.wobbleSpeed + b.wobbleFactor) * 0.5;
          const wZ = Math.cos(time * b.wobbleSpeed + b.wobbleFactor) * 0.5;
          dummy.position.set(b.x + wX, b.y, b.z + wZ);
          dummy.scale.setScalar(b.scale);
          dummy.updateMatrix();
          bubblesRef.current.setMatrixAt(i, dummy.matrix);
        });
        bubblesRef.current.instanceMatrix.needsUpdate = true;
    }

    if (raysRef.current) {
        raysRef.current.rotation.z = Math.sin(time * 0.2) * 0.1;
    }
  });

  return (
    <group>
      <fog attach="fog" args={[isPro ? '#002952' : '#60a5fa', 10, 40]} />
      <ambientLight intensity={isPro ? 0.4 : 0.6} color={isPro ? "#0066b2" : "#3b82f6"} />
      <directionalLight position={[0, 20, 0]} intensity={isPro ? 1.5 : 2} color="#38bdf8" />
      {/* Ocean Floor (Removed Plane to eliminate rectangle artifact) */}
      
      <instancedMesh ref={bubblesRef} args={[null, null, 400]}>
        <sphereGeometry args={[1, 16, 16]} />
        <meshPhysicalMaterial color="#93c5fd" transparent opacity={isPro ? 0.3 : 0.6} metalness={0.9} roughness={0} clearcoat={1} />
      </instancedMesh>
    </group>
  );
};

// --- Bg 2: Abstract Pebbles ---
const AbstractPebbles = ({ playing, isPro }) => {
    const meshRef = useRef();
    const dummy = useMemo(() => new THREE.Object3D(), []);
    const count = 150;
    
    const [pebbles] = useState(() => Array.from({ length: count }, (_, i) => ({
      x: (Math.random() - 0.5) * 30, y: (Math.random() - 0.5) * 30, z: (Math.random() - 0.5) * 30,
      scale: Math.random() * 1.5 + 0.5,
      color: i % 2 === 0 ? new THREE.Color("#d946ef") : new THREE.Color("#ffffff"), // Magenta and White
      floatSpeed: (Math.random() - 0.5) * 0.02,
      wobbleOffset: Math.random() * Math.PI * 2
    })));
  
    useFrame((state) => {
      if (!playing || !meshRef.current) return;
      const time = state.clock.getElapsedTime();
      
      pebbles.forEach((p, i) => {
        const yOff = Math.sin(time + p.wobbleOffset) * 0.5;
        dummy.position.set(p.x, p.y + yOff, p.z);
        dummy.scale.setScalar(p.scale);
        dummy.updateMatrix();
        meshRef.current.setMatrixAt(i, dummy.matrix);
        meshRef.current.setColorAt(i, p.color);
      });
      meshRef.current.instanceMatrix.needsUpdate = true;
      if (meshRef.current.instanceColor) meshRef.current.instanceColor.needsUpdate = true;
    });
  
    return (
      <group>
        <ambientLight intensity={0.8} />
        <directionalLight position={[10, 20, 10]} intensity={1.5} color="#ffffff" />
        <directionalLight position={[-10, -20, -10]} intensity={0.5} color="#fbcfe8" />
        <instancedMesh ref={meshRef} args={[null, null, count]}>
          <sphereGeometry args={[1, 64, 64]} />
          <meshPhysicalMaterial roughness={0.1} metalness={0.1} clearcoat={1} clearcoatRoughness={0.1} />
        </instancedMesh>
      </group>
    );
};

// --- Bg 3: Falling Astronaut ---
const FallingAstronaut = ({ playing, isPro }) => {
    const astronautRef = useRef();
    
    useFrame((state) => {
        if (!playing || !astronautRef.current) return;
        const time = state.clock.getElapsedTime();
        astronautRef.current.position.y = Math.sin(time * 0.5) * 2;
        astronautRef.current.rotation.x = time * 0.2;
        astronautRef.current.rotation.y = time * 0.3;
        astronautRef.current.rotation.z = time * 0.1;
    });

    return (
        <group>
            <ambientLight intensity={isPro ? 0.5 : 0.8} />
            <directionalLight position={[10, 20, 5]} intensity={isPro ? 2 : 1.5} color="#ffffff" />
            <pointLight position={[-5, -5, -5]} intensity={1} color={isPro ? "#60a5fa" : "#cbd5e1"} />
            
            <Stars radius={50} depth={20} count={3000} factor={6} saturation={0} fade speed={playing ? 1 : 0} />
            <Stars radius={15} depth={5} count={500} factor={8} saturation={0.5} fade speed={playing ? 2 : 0} />
            
            <group ref={astronautRef} position={[0, 0, -10]} scale={1.5}>
                {/* Torso */}
                <RoundedBox args={[1.5, 2, 1]} radius={0.2} position={[0, 0, 0]}><meshStandardMaterial color="#ffffff" roughness={0.5} /></RoundedBox>
                {/* Helmet */}
                <Sphere args={[0.8, 32, 32]} position={[0, 1.8, 0]}><meshStandardMaterial color="#ffffff" roughness={0.2} /></Sphere>
                {/* Visor */}
                <Sphere args={[0.65, 32, 32]} position={[0, 1.8, 0.3]}><meshStandardMaterial color="#111111" roughness={0.1} metalness={0.9} envMapIntensity={2}/></Sphere>
                {/* Arms */}
                <RoundedBox args={[0.5, 1.5, 0.5]} radius={0.2} position={[-1.2, 0.5, 0]} rotation={[0,0,0.5]}><meshStandardMaterial color="#ffffff" /></RoundedBox>
                <RoundedBox args={[0.5, 1.5, 0.5]} radius={0.2} position={[1.2, 0.5, 0]} rotation={[0,0,-0.5]}><meshStandardMaterial color="#ffffff" /></RoundedBox>
                {/* Legs */}
                <RoundedBox args={[0.6, 1.8, 0.6]} radius={0.2} position={[-0.5, -1.5, 0]} rotation={[0.2,0,0.1]}><meshStandardMaterial color="#ffffff" /></RoundedBox>
                <RoundedBox args={[0.6, 1.8, 0.6]} radius={0.2} position={[0.5, -1.5, 0]} rotation={[-0.2,0,-0.1]}><meshStandardMaterial color="#ffffff" /></RoundedBox>
                {/* Backpack */}
                <RoundedBox args={[1.2, 1.8, 0.5]} radius={0.1} position={[0, 0, -0.6]}><meshStandardMaterial color="#94a3b8" /></RoundedBox>
            </group>
        </group>
    );
};

// --- Bg 4: Techno-Link ---
const TechnoLink = ({ playing, isPro }) => {
    const meshRef = useRef();
    const dummy = useMemo(() => new THREE.Object3D(), []);
    const count = 400;
    
    const [lines] = useState(() => Array.from({ length: count }, () => ({
        x: (Math.random() - 0.5) * 60, y: (Math.random() - 0.5) * 60, z: (Math.random() - 0.5) * 40 - 10,
        speed: Math.random() * 0.4 + 0.1,
        isVertical: Math.random() > 0.5
    })));
  
    useFrame(() => {
        if (!playing || !meshRef.current) return;
        lines.forEach((l, i) => {
            if (l.isVertical) {
                l.y += l.speed;
                if (l.y > 30) l.y = -30;
            } else {
                l.x += l.speed;
                if (l.x > 30) l.x = -30;
            }
            dummy.position.set(l.x, l.y, l.z);
            dummy.rotation.set(0, 0, l.isVertical ? 0 : Math.PI / 2);
            dummy.scale.setScalar(1);
            dummy.updateMatrix();
            meshRef.current.setMatrixAt(i, dummy.matrix);
        });
        meshRef.current.instanceMatrix.needsUpdate = true;
    });

    return (
        <group>
            <ambientLight intensity={0.5} />
            <pointLight position={[0, 0, 0]} intensity={2} color="#3b82f6" />
            <Grid infiniteGrid fadeDistance={50} sectionColor="#60a5fa" cellColor="#1e3a8a" position={[0, -10, 0]} />
            <Grid infiniteGrid fadeDistance={50} sectionColor="#60a5fa" cellColor="#1e3a8a" position={[0, 10, 0]} rotation={[Math.PI, 0, 0]} />
            
            <instancedMesh ref={meshRef} args={[null, null, count]}>
                <boxGeometry args={[0.05, 4, 0.05]} />
                <meshBasicMaterial color="#60a5fa" transparent opacity={0.6} />
            </instancedMesh>
        </group>
    );
};

// --- Bg 5: Forest Landscape ---
const ForestLandscape = ({ playing, isPro }) => {
    const treesRef = useRef();
    const leavesRef = useRef();
    const dummy = useMemo(() => new THREE.Object3D(), []);
    const count = 50; // number of trees
    
    const [trees] = useState(() => Array.from({ length: count }, () => {
        const x = (Math.random() - 0.5) * 80;
        const z = -10 - Math.random() * 40;
        const scale = Math.random() * 0.5 + 0.5;
        // Keep trees away from center path
        return { x: Math.abs(x) < 5 ? x + 10 * Math.sign(x || 1) : x, y: 0, z, scale };
    }));

    useEffect(() => {
        trees.forEach((t, i) => {
            // Trunk
            dummy.position.set(t.x, 2 * t.scale, t.z);
            dummy.scale.set(t.scale, t.scale, t.scale);
            dummy.updateMatrix();
            if (treesRef.current) treesRef.current.setMatrixAt(i, dummy.matrix);
            
            // Leaves
            dummy.position.set(t.x, 5 * t.scale, t.z);
            dummy.updateMatrix();
            if (leavesRef.current) leavesRef.current.setMatrixAt(i, dummy.matrix);
        });
        if (treesRef.current) treesRef.current.instanceMatrix.needsUpdate = true;
        if (leavesRef.current) leavesRef.current.instanceMatrix.needsUpdate = true;
    }, [trees, dummy]);

    const sunRef = useRef();
    useFrame((state) => {
        if (!playing || !sunRef.current) return;
        const time = state.clock.getElapsedTime();
        sunRef.current.position.y = 10 + Math.sin(time * 0.2) * 2; // slow sun bobbing
    });

    return (
        <group>
            <fog attach="fog" args={[isPro ? '#0f172a' : '#fde047', 20, 80]} />
            <ambientLight intensity={isPro ? 0.6 : 0.4} color={isPro ? "#94a3b8" : "#fcd34d"} />
            <directionalLight position={[0, 20, -50]} intensity={isPro ? 1.5 : 2} color={isPro ? "#e2e8f0" : "#fef08a"} castShadow />
            
            {/* Ground */}
            <Plane args={[200, 200]} position={[0, 0, 0]} rotation={[-Math.PI / 2, 0, 0]}>
                <meshStandardMaterial color={isPro ? "#064e3b" : "#166534"} roughness={1} />
            </Plane>

            {/* River */}
            <Plane args={[10, 200]} position={[0, 0.1, 0]} rotation={[-Math.PI / 2, 0, 0]}>
                <meshStandardMaterial color={isPro ? "#1e3a8a" : "#3b82f6"} roughness={0.1} metalness={0.8} transparent opacity={0.8} />
            </Plane>

            {/* Sun/Moon Body */}
            <Sphere ref={sunRef} args={[8, 32, 32]} position={[0, 15, -60]}>
                <meshBasicMaterial color={isPro ? "#ffffff" : "#fbbf24"} />
            </Sphere>

            {/* Trees: Trunks */}
            <instancedMesh ref={treesRef} args={[null, null, count]}>
                <cylinderGeometry args={[0.4, 0.6, 4]} />
                <meshStandardMaterial color={isPro ? "#451a03" : "#78350f"} roughness={0.9} />
            </instancedMesh>

            {/* Trees: Leaves */}
            <instancedMesh ref={leavesRef} args={[null, null, count]}>
                <coneGeometry args={[2.5, 6]} />
                <meshStandardMaterial color={isPro ? "#065f46" : "#15803d"} roughness={0.8} />
            </instancedMesh>
        </group>
    );
};


// --- Main Switcher Component ---
export default function Scene3D() {
  const { bgOption, isAnimationPlaying, mode } = useTheme();
  const isPro = mode === 'professional';

  return (
    <div className="absolute inset-0 z-0 pointer-events-none bg-transparent">
      {/* Dynamic Overlay Logic for Atmosphere */}
      {bgOption === 1 && <div className={`absolute inset-0 ${isPro ? 'bg-slate-900 opacity-80 mix-blend-multiply' : 'bg-blue-200 opacity-30 mix-blend-overlay'} z-10 pointer-events-none`} />}
      {bgOption === 2 && <div className={`absolute inset-0 ${isPro ? 'bg-purple-900 opacity-40 mix-blend-multiply' : 'bg-white opacity-20 mix-blend-overlay'} z-10 pointer-events-none`} />}
      {bgOption === 3 && <div className={`absolute inset-0 ${isPro ? 'bg-slate-950 opacity-90 mix-blend-multiply' : 'bg-slate-400 opacity-80 mix-blend-multiply'} z-10 pointer-events-none`} />}
      {bgOption === 4 && <div className={`absolute inset-0 ${isPro ? 'bg-cyan-900 opacity-50 mix-blend-multiply' : 'bg-cyan-100 opacity-30 mix-blend-overlay'} z-10 pointer-events-none`} />}
      {bgOption === 5 && <div className={`absolute inset-0 ${isPro ? 'bg-indigo-950 opacity-80 mix-blend-multiply' : 'bg-yellow-900/10 mix-blend-multiply'} z-10 pointer-events-none`} />}

      <Canvas style={{ pointerEvents: 'none' }} camera={{ position: [0, 5, 15], fov: 45 }}>
        
        {bgOption === 1 && (
           <MouseInteractiveGroup factor={0.02}>
             <OceanDeepwater playing={isAnimationPlaying} isPro={isPro} />
           </MouseInteractiveGroup>
        )}

        {bgOption === 2 && (
           <MouseInteractiveGroup factor={0.015}>
             <AbstractPebbles playing={isAnimationPlaying} isPro={isPro} />
           </MouseInteractiveGroup>
        )}

        {bgOption === 3 && (
           <MouseInteractiveGroup factor={0.01}>
              <FallingAstronaut playing={isAnimationPlaying} isPro={isPro} />
           </MouseInteractiveGroup>
        )}

        {bgOption === 4 && (
           <MouseInteractiveGroup factor={0.03}>
              <TechnoLink playing={isAnimationPlaying} isPro={isPro} />
           </MouseInteractiveGroup>
        )}

        {bgOption === 5 && (
           <MouseInteractiveGroup factor={0.01}>
              <ForestLandscape playing={isAnimationPlaying} isPro={isPro} />
           </MouseInteractiveGroup>
        )}

      </Canvas>
    </div>
  );
}
