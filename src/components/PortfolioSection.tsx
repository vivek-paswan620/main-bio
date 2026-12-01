import React, { useState, useMemo } from 'react';
import { Search, ExternalLink, Github, Sparkles, Eye, ArrowUpRight } from 'lucide-react';
import { projectsData } from '../data/portfolioData';
import { ProjectItem } from '../types';

interface PortfolioSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

export const PortfolioSection: React.FC<PortfolioSectionProps> = ({ onSelectProject }) => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const filterTabs = [
    { id: 'all', label: 'All Projects', count: projectsData.length },
    { id: 'fullstack', label: 'Full Stack', count: projectsData.filter(p => p.category === 'fullstack').length },
    { id: 'frontend', label: 'Frontend', count: projectsData.filter(p => p.category === 'frontend').length },
    { id: 'mobile', label: 'Mobile App', count: projectsData.filter(p => p.category === 'mobile').length }
  ];

  const filteredProjects = useMemo(() => {
    return projectsData.filter((project) => {
      const matchesCategory = activeCategory === 'all' || project.category === activeCategory;
      const query = searchQuery.toLowerCase();
      const matchesSearch =
        project.title.toLowerCase().includes(query) ||
        project.summary.toLowerCase().includes(query) ||
        project.tags.some(tag => tag.toLowerCase().includes(query));
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  return (
    <section id="portfolio" className="space-y-8 animate-in fade-in duration-300">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold text-white tracking-tight font-heading">
            Featured Projects
          </h2>
          <div className="w-12 h-1 bg-[#ffbf00] rounded-full mt-1.5"></div>
        </div>

        {/* Live Search */}
        <div className="relative w-full sm:w-64">
          <Search className="w-4 h-4 text-[#888888] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search projects (e.g. React)..."
            className="w-full pl-9 pr-7 py-2 bg-[#161616] border border-[#2f2f2f] focus:border-[#ffbf00] rounded-xl text-xs text-white placeholder-[#777777] outline-none transition-colors"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-xs text-[#888888] hover:text-white"
            >
              ✕
            </button>
          )}
        </div>
      </div>

      {/* Category Pills & Count Bar */}
      <div className="flex items-center justify-between flex-wrap gap-3 pb-2 border-b border-[#2e2e2e]">
        <div className="flex items-center gap-2 overflow-x-auto scrollbar-none py-1">
          {filterTabs.map((tab) => {
            const isActive = activeCategory === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveCategory(tab.id)}
                className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all border ${
                  isActive
                    ? 'bg-[#ffbf00] text-[#161616] border-[#ffbf00] shadow-sm'
                    : 'bg-[#1e1e1e] text-[#a0a0a0] border-[#2f2f2f] hover:text-white hover:border-[#444444]'
                }`}
              >
                <span>{tab.label}</span>
                <span className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                  isActive ? 'bg-[#161616]/20 text-[#161616]' : 'bg-[#161616] text-[#888888]'
                }`}>
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>

        <span className="text-xs text-[#888888] font-medium">
          Showing <span className="text-[#ffbf00] font-bold">{filteredProjects.length}</span> of {projectsData.length} projects
        </span>
      </div>

      {/* 2-Column Responsive Project Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredProjects.map((project) => (
          <div
            key={project.id}
            className="group bg-[#1e1e1e] border border-[#2f2f2f] hover:border-[#ffbf00]/60 rounded-2xl overflow-hidden flex flex-col transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl relative"
          >
            {/* Image Preview Container */}
            <div className="relative h-48 sm:h-52 w-full overflow-hidden bg-[#161616]">
              <img
                src={project.imageUrl}
                alt={project.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80";
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1e1e1e] via-transparent to-transparent"></div>

              {/* Badges on image */}
              <div className="absolute top-3 left-3 flex items-center gap-2">
                <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md bg-[#161616]/90 text-[#ffbf00] border border-[#ffbf00]/40 backdrop-blur-sm">
                  {project.category}
                </span>
                {project.featured && (
                  <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-md bg-[#ffbf00] text-[#161616] shadow-sm">
                    ★ Featured
                  </span>
                )}
              </div>

              {/* Hover Overlay Button */}
              <button
                onClick={() => onSelectProject(project)}
                className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 text-xs font-bold text-white backdrop-blur-[2px]"
              >
                <span className="px-4 py-2 bg-[#ffbf00] text-[#161616] font-extrabold rounded-xl shadow-lg flex items-center gap-1.5 transform translate-y-2 group-hover:translate-y-0 transition-transform">
                  <Eye className="w-3.5 h-3.5 stroke-[2.5]" /> Quick View
                </span>
              </button>
            </div>

            {/* Content Details */}
            <div className="p-5 flex-1 flex flex-col justify-between">
              <div>
                <div className="flex items-start justify-between gap-2">
                  <h3 
                    onClick={() => onSelectProject(project)}
                    className="text-lg font-extrabold text-white group-hover:text-[#ffbf00] transition-colors cursor-pointer font-heading"
                  >
                    {project.title}
                  </h3>
                  <button
                    onClick={() => onSelectProject(project)}
                    className="p-1 text-[#888888] hover:text-[#ffbf00] transition-colors"
                    title="View project details"
                  >
                    <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
                  </button>
                </div>

                <p className="mt-2 text-xs text-[#a0a0a0] leading-relaxed line-clamp-3">
                  {project.summary}
                </p>
              </div>

              {/* Tech stack badges */}
              <div className="mt-4 pt-3 border-t border-[#2e2e2e]">
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {project.tags.map((tag, tIdx) => (
                    <span
                      key={tIdx}
                      className="text-[10px] font-semibold px-2.5 py-0.5 rounded-md bg-[#161616] text-[#ffbf00] border border-[#ffbf00]/25"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Footer action buttons */}
                <div className="flex items-center justify-between gap-2">
                  <button
                    onClick={() => onSelectProject(project)}
                    className="text-xs font-bold text-[#e0e0e0] hover:text-[#ffbf00] flex items-center gap-1 transition-colors"
                  >
                    Details & Specs →
                  </button>

                  <div className="flex items-center gap-2">
                    <a
                      href={project.githubUrl || "https://github.com/vivek-paswan620"}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-xl bg-[#161616] hover:bg-[#282828] text-[#a0a0a0] hover:text-[#ffbf00] border border-[#2f2f2f] transition-colors"
                      title="GitHub Repository"
                    >
                      <Github className="w-3.5 h-3.5" />
                    </a>
                    <a
                      href={project.liveUrl || "https://github.com/vivek-paswan620"}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#ffbf00]/15 hover:bg-[#ffbf00]/25 text-[#ffbf00] border border-[#ffbf00]/40 transition-colors text-xs font-bold"
                      title="Live Demo"
                    >
                      <span>Live</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredProjects.length === 0 && (
        <div className="bg-[#1e1e1e] border border-[#333333] rounded-2xl p-8 text-center">
          <p className="text-sm text-[#888888]">No projects found matching "{searchQuery}".</p>
          <button
            onClick={() => {
              setSearchQuery('');
              setActiveCategory('all');
            }}
            className="mt-3 text-xs text-[#ffbf00] font-semibold hover:underline"
          >
            Reset Filters
          </button>
        </div>
      )}
    </section>
  );
};
