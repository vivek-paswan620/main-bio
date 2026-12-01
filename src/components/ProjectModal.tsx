import React, { useEffect } from 'react';
import { X, ExternalLink, Github, CheckCircle2, Layers, Cpu, Sparkles } from 'lucide-react';
import { ProjectItem } from '../types';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (project) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'auto';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-[#1e1e1e] border border-[#3a3a3a] rounded-2xl shadow-2xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Image with close button */}
        <div className="relative h-56 sm:h-64 w-full overflow-hidden bg-[#141414] border-b border-[#333333]">
          <img
            src={project.imageUrl}
            alt={project.title}
            className="w-full h-full object-cover"
            onError={(e) => {
              (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80";
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1e1e1e] via-transparent to-black/50"></div>

          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full bg-[#141414]/80 hover:bg-[#ffbf00] text-white hover:text-[#141414] border border-[#3a3a3a] transition-colors"
            title="Close details"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="absolute bottom-4 left-6 right-6 flex items-center justify-between flex-wrap gap-2">
            <span className="text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-[#ffbf00] text-[#141414] shadow-md">
              {project.category.toUpperCase()}
            </span>
            {project.featured && (
              <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-black/60 text-[#ffbf00] border border-[#ffbf00]/40 flex items-center gap-1 backdrop-blur-sm">
                <Sparkles className="w-3 h-3" /> Featured Project
              </span>
            )}
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 space-y-6">
          <div>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              {project.title}
            </h3>
            <p className="mt-2 text-sm text-[#b5b5b5] leading-relaxed">
              {project.summary}
            </p>
          </div>

          {/* Architecture info */}
          {project.architecture && (
            <div className="bg-[#141414] border border-[#333333] rounded-xl p-4">
              <div className="text-xs font-bold text-[#ffbf00] uppercase tracking-wider flex items-center gap-1.5 mb-1.5">
                <Cpu className="w-4 h-4" />
                Technical Architecture
              </div>
              <p className="text-xs text-[#a0a0a0] leading-relaxed">
                {project.architecture}
              </p>
            </div>
          )}

          {/* Key Features */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-3 flex items-center gap-2">
              <Layers className="w-4 h-4 text-[#ffbf00]" />
              Core Capabilities & Highlights
            </h4>
            <div className="space-y-2">
              {project.features.map((feat, idx) => (
                <div key={idx} className="flex items-start gap-2.5 text-xs text-[#c4c4c4]">
                  <CheckCircle2 className="w-4 h-4 text-[#ffbf00] shrink-0 mt-0.5" />
                  <span>{feat}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Tech Stack Pills */}
          <div>
            <h4 className="text-xs font-bold text-[#888888] uppercase tracking-wider mb-2.5">
              Technologies Utilized
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag, tIdx) => (
                <span
                  key={tIdx}
                  className="text-xs font-medium px-3 py-1 rounded-lg bg-[#252525] text-[#ffbf00] border border-[#ffbf00]/30"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Modal Action Buttons */}
          <div className="pt-4 border-t border-[#333333] flex items-center justify-between flex-wrap gap-3">
            <div className="flex items-center gap-2">
              <a
                href={project.githubUrl || "https://github.com/vivek-paswan620"}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#2a2a2a] hover:bg-[#333333] text-white text-xs font-semibold border border-[#3a3a3a] hover:text-[#ffbf00] transition-colors"
              >
                <Github className="w-4 h-4" />
                GitHub Repo
              </a>
              <a
                href={project.liveUrl || "https://github.com/vivek-paswan620"}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#ffbf00] hover:bg-[#ffbf00]/90 text-[#141414] text-xs font-bold transition-transform active:scale-95 shadow-md"
              >
                <ExternalLink className="w-4 h-4" />
                Live Demo / Code
              </a>
            </div>

            <button
              onClick={onClose}
              className="text-xs text-[#888888] hover:text-white underline font-medium px-2 py-1"
            >
              Close Window
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
