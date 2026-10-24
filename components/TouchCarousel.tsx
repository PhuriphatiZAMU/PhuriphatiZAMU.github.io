'use client';

import React, { useRef, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Image } from '@react-three/drei';
import * as THREE from 'three';
import { EffectComposer, Bloom } from '@react-three/postprocessing';
import { CarouselItem } from '@/data/portfolioData';
import { useLanguage } from '@/contexts/LanguageContext';
import { ExternalLink, Sparkles } from 'lucide-react';

interface TouchCarouselProps {
  items: CarouselItem[];
  autoRotate?: boolean;
  autoRotateInterval?: number;
  onSelect?: (item: CarouselItem) => void;
}

function CarouselCard({ 
  item, 
  index, 
  total, 
  radius,
  onSelect
}: { 
  item: CarouselItem; 
  index: number; 
  total: number; 
  radius: number;
  onSelect?: (item: CarouselItem) => void;
}) {
  const angle = (index / total) * Math.PI * 2;
  const x = Math.sin(angle) * radius;
  const z = Math.cos(angle) * radius;

  return (
    <group 
      position={[x, 0, z]} 
      rotation={[0, angle, 0]}
      onClick={(e) => {
        e.stopPropagation();
        onSelect?.(item);
      }}
    >
      {/* Central Floating Image Card */}
      <Image 
        url={item.image}
        transparent 
        opacity={0.95}
        scale={[2.8, 1.58]}
        position={[0, 0, 0]}
      />
      
      {/* Holographic Wireframe Border */}
      <mesh position={[0, 0, 0.05]}>
        <planeGeometry args={[2.9, 1.68]} />
        <meshBasicMaterial color="#38bdf8" wireframe={true} transparent opacity={0.45} />
      </mesh>
    </group>
  );
}

function CarouselGroup({ 
  items, 
  rotationTarget,
  onSelect 
}: { 
  items: CarouselItem[]; 
  rotationTarget: number;
  onSelect?: (item: CarouselItem) => void;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);

  // Dynamically calculate radius to prevent overlapping cards
  const radius = Math.max(2.4, (items.length * 3.2) / (2 * Math.PI));

  useFrame((_, delta) => {
    if (groupRef.current) {
      // Smoothly interpolate rotation to the target
      groupRef.current.rotation.y = THREE.MathUtils.damp(
        groupRef.current.rotation.y,
        rotationTarget,
        4,
        delta
      );
    }
    if (coreRef.current) {
      // Constantly rotate the central holographic core
      coreRef.current.rotation.y -= delta * 0.2;
    }
  });

  return (
    // Shift the entire group backward by 'radius' so the front card is exactly at Z=0
    <group position={[0, 0, -radius]}>
      {/* Central Core Hologram Base */}
      <mesh ref={coreRef} position={[0, 0, 0]}>
        <cylinderGeometry args={[radius * 0.4, radius * 0.5, 4, 32]} />
        <meshBasicMaterial color="#38bdf8" wireframe={true} transparent opacity={0.12} />
      </mesh>

      <group ref={groupRef}>
        {items.map((item, i) => (
          <CarouselCard 
            key={item.id} 
            item={item} 
            index={i} 
            total={items.length} 
            radius={radius} 
            onSelect={onSelect}
          />
        ))}
      </group>
    </group>
  );
}

export const TouchCarousel = ({ 
  items, 
  autoRotate = true, 
  autoRotateInterval = 4500,
  onSelect
}: TouchCarouselProps) => {
  const { lang } = useLanguage();
  const [rotationTarget, setRotationTarget] = useState(0);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchStartY, setTouchStartY] = useState<number | null>(null);
  const [isInteracting, setIsInteracting] = useState(false);

  useEffect(() => {
    if (!autoRotate || isInteracting) return;
    
    const interval = setInterval(() => {
      setRotationTarget((r) => r - (Math.PI * 2) / items.length);
    }, autoRotateInterval);
    
    return () => clearInterval(interval);
  }, [autoRotate, autoRotateInterval, isInteracting, items.length]);

  const onPointerDown = (e: React.PointerEvent) => {
    e.stopPropagation();
    setIsInteracting(true);
    setTouchStart(e.clientX);
    setTouchStartY(e.clientY);
  };

  const onPointerMove = (e: React.PointerEvent) => {
    e.stopPropagation();
  };

  // Determine active item for HUD overlay
  const step = (Math.PI * 2) / items.length;
  const normalizedIndex = ((Math.round(-rotationTarget / step) % items.length) + items.length) % items.length;
  const activeItem = items[normalizedIndex];

  const onPointerUp = (e: React.PointerEvent) => {
    e.stopPropagation();
    setIsInteracting(false);
    if (touchStart === null) return;
    
    const distanceX = e.clientX - touchStart;
    const distanceY = touchStartY !== null ? e.clientY - touchStartY : 0;
    const distance = Math.hypot(distanceX, distanceY);
    const minSwipeDistance = 35;

    if (distance < 10) {
      // Tap / click without drag -> trigger item inspect
      if (activeItem) {
        onSelect?.(activeItem);
      }
    } else if (distanceX > minSwipeDistance) {
      // Swipe Right -> Rotate Left (previous card)
      setRotationTarget((r) => r + (Math.PI * 2) / items.length);
    } else if (distanceX < -minSwipeDistance) {
      // Swipe Left -> Rotate Right (next card)
      setRotationTarget((r) => r - (Math.PI * 2) / items.length);
    }
    setTouchStart(null);
    setTouchStartY(null);
  };

  const onPointerLeave = (e: React.PointerEvent) => {
    onPointerUp(e);
    setIsInteracting(false);
  };

  const onPointerEnter = () => {
    setIsInteracting(true);
  };

  return (
    <div 
      className="w-full h-84 sm:h-96 relative cursor-grab active:cursor-grabbing c-funnel-glow rounded-3xl overflow-hidden bg-slate-900/70 backdrop-blur-xl border border-sky-400/40 shadow-[0_0_25px_rgba(56,189,248,0.15)] group"
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerLeave={onPointerLeave}
      onPointerEnter={onPointerEnter}
      style={{ touchAction: 'none' }}
    >
      {/* Interactive 3D Canvas */}
      <Canvas camera={{ position: [0, 0, 3.2], fov: 45 }}>
        <ambientLight intensity={0.65} />
        <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={2.2} color="#38bdf8" />
        
        <CarouselGroup items={items} rotationTarget={rotationTarget} onSelect={onSelect} />
        
        {/* Post-processing Bloom for Sci-Fi Glow */}
        <EffectComposer>
          <Bloom 
            luminanceThreshold={0.1} 
            luminanceSmoothing={0.9} 
            height={300} 
            intensity={1.5} 
            mipmapBlur
          />
        </EffectComposer>
      </Canvas>

      {/* Swipe Overlay Instruction */}
      <div className="absolute top-4 left-1/2 -translate-x-1/2 pointer-events-none z-10 w-full text-center px-4">
        <p className="font-orbitron text-[8px] sm:text-[9px] text-sky-400 tracking-[0.25em] font-bold opacity-85 animate-pulse truncate">
          &lt; 3D FLAGSHIP PROJECTS // DRAG TO ROTATE 360° // CLICK TO INSPECT &gt;
        </p>
      </div>

      {/* Active Card HUD Info Overlay */}
      {activeItem && (
        <div className="absolute bottom-3 inset-x-3 sm:inset-x-6 flex items-center justify-between pointer-events-none z-10 gap-2">
          {/* Left pill: Badge, Title & Subtitle */}
          <div className="bg-slate-950/90 backdrop-blur-md px-3 sm:px-3.5 py-1.5 rounded-xl border border-sky-400/40 shadow-[0_0_20px_rgba(56,189,248,0.25)] flex items-center gap-2 max-w-[70%] sm:max-w-[75%] truncate">
            <span className="px-1.5 py-0.5 rounded bg-sky-500/20 text-sky-300 font-mono text-[9px] uppercase font-bold tracking-wider shrink-0 border border-sky-500/30">
              {activeItem.badge}
            </span>
            <span className="font-orbitron font-bold text-xs text-sky-300 shrink-0">
              {activeItem.title}
            </span>
            <span className="text-slate-600 font-mono text-[10px] shrink-0 hidden sm:inline">|</span>
            <span className="text-[11px] font-prompt text-slate-200 truncate hidden sm:inline">
              {lang === 'th' ? activeItem.subtitleTh : activeItem.subtitleEn}
            </span>
          </div>

          {/* Right pills: Inspect button & Slide counter */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onSelect?.(activeItem);
              }}
              className="pointer-events-auto px-2.5 sm:px-3 py-1.5 rounded-xl bg-gradient-to-r from-sky-500/30 to-cyan-500/30 hover:from-sky-500/50 hover:to-cyan-500/50 border border-sky-400/50 text-[10px] sm:text-xs font-orbitron font-bold text-sky-200 hover:text-white flex items-center gap-1.5 shadow-[0_0_15px_rgba(56,189,248,0.25)] transition-all cursor-pointer"
            >
              <Sparkles className="w-3 h-3 text-cyan-300" />
              <span>{lang === 'th' ? 'ดูข้อมูล' : 'INSPECT'}</span>
              <ExternalLink className="w-3 h-3 text-sky-300 hidden sm:inline" />
            </button>

            <div className="flex items-center gap-1.5 bg-slate-950/90 backdrop-blur-md px-2.5 sm:px-3 py-1.5 rounded-xl border border-sky-500/40 text-[10px] font-mono text-sky-300">
              <span>{normalizedIndex + 1} / {items.length}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
