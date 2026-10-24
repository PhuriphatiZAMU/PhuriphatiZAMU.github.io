'use client';

import React, { useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { PORTFOLIO_DATA, CarouselItem } from '@/data/portfolioData';
import { TouchCarousel } from './TouchCarousel';
import { ProjectDetailModal } from './ProjectDetailModal';
import { Sparkles, Layers, Rocket } from 'lucide-react';

export const Interests3DSection = () => {
  const { lang } = useLanguage();
  const { carouselItems } = PORTFOLIO_DATA;
  const [selectedProject, setSelectedProject] = useState<CarouselItem | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleSelectProject = (project: CarouselItem) => {
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  return (
    <section className="py-16 relative z-10" id="interests-3d">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-950/40 border border-sky-500/30 text-[11px] font-mono text-sky-400 mb-3 shadow-[0_0_15px_rgba(56,189,248,0.15)]">
            <Sparkles className="w-3.5 h-3.5 text-cyan-300 animate-pulse" />
            <span>FEATURED ENGINEERING // 3D FLAGSHIP SHOWCASE</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-black font-orbitron tracking-tight text-white uppercase">
            {lang === 'th' ? 'เกียรติยศและผลงานเด่น' : 'FLAGSHIP ENGINEERING'}{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 via-cyan-300 to-amber-300">
              {lang === 'th' ? '3D FLAGSHIP SHOWCASE' : '3D INTERACTIVE SHOWCASE'}
            </span>
          </h2>
          <p className="font-prompt text-xs sm:text-sm text-slate-300 mt-2 max-w-2xl leading-relaxed">
            {lang === 'th'
              ? 'จัดแสดงผลงานเด่นระดับเรือธงในรูปแบบ 3 มิติ ครอบคลุมทั้ง Full-Stack Web Development, ปัญญาประดิษฐ์ (AI & Computer Vision) และระบบโทรมาตร Internet of Things (IoT) หมุนสำรวจได้ 360° พร้อมคลิกดูรายละเอียดเชิงลึก'
              : 'Interactive 3D WebGL showcase featuring flagship engineering projects across Full-Stack Web Development, Artificial Intelligence (AI & Computer Vision), and IoT Telemetry Systems. Drag to revolve 360° and click to inspect technical details.'}
          </p>
          <div className="h-1 w-16 bg-gradient-to-r from-sky-400 via-cyan-400 to-amber-400 mt-3 rounded-full" />
        </div>

        {/* 3D Carousel Canvas Container */}
        <div className="max-w-4xl mx-auto">
          <TouchCarousel 
            items={carouselItems} 
            onSelect={handleSelectProject}
          />
          
          <div className="mt-4 flex flex-col sm:flex-row items-center justify-between text-[11px] font-mono text-slate-400 px-2 gap-2">
            <span className="flex items-center gap-1.5 text-sky-300">
              <Rocket className="w-3.5 h-3.5 text-cyan-400" />
              <span>FLAGSHIP REPOSITORIES: 6 DEPLOYED SHOWCASES // FULL-STACK • AI • IOT</span>
            </span>
            <span className="text-slate-400 flex items-center gap-1">
              <Layers className="w-3 h-3 text-slate-500" />
              <span>TOUCH & DRAG TO REVOLVE 360° // CLICK CARD TO INSPECT</span>
            </span>
          </div>
        </div>

        {/* Project Detail Pop-up Modal */}
        <ProjectDetailModal 
          project={selectedProject}
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
        />

      </div>
    </section>
  );
};
