'use client';

import React, { useEffect } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { CarouselItem } from '@/data/portfolioData';
import { X, ExternalLink, Sparkles, Layers, Terminal } from 'lucide-react';
import { FaGithub } from 'react-icons/fa6';
import Image from 'next/image';

interface ProjectDetailModalProps {
  project: CarouselItem | null;
  isOpen: boolean;
  onClose: () => void;
}

export const ProjectDetailModal: React.FC<ProjectDetailModalProps> = ({
  project,
  isOpen,
  onClose,
}) => {
  const { lang } = useLanguage();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen || !project) return null;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/80 backdrop-blur-md transition-all"
      onClick={onClose}
    >
      <div 
        className="relative w-full max-w-2xl bg-slate-900/95 border border-cyan-400/50 rounded-2xl shadow-[0_0_35px_rgba(34,211,238,0.25)] overflow-hidden flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Holographic Header Bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-cyan-500/20 bg-slate-950/60">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-cyan-400" />
            <span className="font-mono text-xs font-semibold text-cyan-300 tracking-wider uppercase">
              PROJECT SPECIFICATION // {project.badge}
            </span>
          </div>
          <button
            onClick={onClose}
            aria-label="Close modal"
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800/80 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Scrollable Body */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-6">
          {/* Card Image Preview */}
          <div className="relative w-full aspect-video rounded-xl overflow-hidden border border-cyan-500/30 bg-slate-950 shadow-inner">
            <Image
              src={project.image}
              alt={project.title}
              fill
              className="object-cover"
              sizes="(max-w-768px) 100vw, 640px"
            />
            <div className="absolute top-3 right-3 px-2.5 py-1 rounded-md bg-slate-950/80 backdrop-blur-md border border-cyan-400/40 text-[10px] font-mono text-cyan-300 uppercase font-bold tracking-wider">
              {project.category}
            </div>
          </div>

          {/* Titles */}
          <div>
            <h3 className="font-orbitron font-bold text-xl sm:text-2xl text-white tracking-wide">
              {project.title}
            </h3>
            <p className="font-prompt text-sm text-cyan-400 font-medium mt-1">
              {lang === 'th' ? project.titleTh : project.subtitleEn}
            </p>
          </div>

          {/* Detailed Description */}
          <div className="p-4 rounded-xl bg-slate-950/50 border border-slate-800 text-slate-300 font-prompt text-xs sm:text-sm leading-relaxed">
            <div className="flex items-center gap-2 mb-2 text-slate-400 font-mono text-[11px] uppercase tracking-wider">
              <Terminal className="w-3.5 h-3.5 text-cyan-400" />
              <span>{lang === 'th' ? 'รายละเอียดสถาปัตยกรรม' : 'SYSTEM OVERVIEW'}</span>
            </div>
            {lang === 'th' ? project.descriptionTh : project.descriptionEn}
          </div>

          {/* Technology Stack Tags */}
          <div>
            <div className="flex items-center gap-2 mb-2 text-slate-400 font-mono text-[11px] uppercase tracking-wider">
              <Layers className="w-3.5 h-3.5 text-cyan-400" />
              <span>{lang === 'th' ? 'เทคโนโลยีที่ใช้' : 'TECHNOLOGY STACK'}</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag, idx) => (
                <span
                  key={idx}
                  className="px-2.5 py-1 rounded-lg text-xs font-mono text-cyan-300 bg-cyan-950/40 border border-cyan-500/30"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="px-6 py-4 border-t border-slate-800 bg-slate-950/80 flex flex-wrap items-center justify-between gap-3">
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-orbitron font-semibold text-slate-200 bg-slate-800/80 hover:bg-slate-700/80 border border-slate-700 hover:border-cyan-400/50 transition-all"
          >
            <FaGithub className="w-4 h-4" />
            <span>GITHUB REPOSITORY</span>
          </a>

          <div className="flex items-center gap-2">
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-orbitron font-bold tracking-wider text-slate-950 bg-gradient-to-r from-cyan-400 to-emerald-400 hover:from-cyan-300 hover:to-emerald-300 shadow-[0_0_15px_rgba(34,211,238,0.3)] transition-all"
              >
                <span>LIVE DEMO</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
            <button
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-xs font-prompt font-medium text-slate-400 hover:text-white transition-colors"
            >
              {lang === 'th' ? 'ปิด' : 'Close'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
