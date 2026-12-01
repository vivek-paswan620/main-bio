import React, { useState, useMemo } from 'react';
import { Search, Sparkles, Filter, Code, Terminal, Database, Wrench } from 'lucide-react';
import { skillsData } from '../data/portfolioData';

export const SkillsSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedSkillId, setSelectedSkillId] = useState<string | null>(null);

  const categories = [
    { id: 'all', label: 'All Tech Stack', icon: <Sparkles className="w-3.5 h-3.5" /> },
    { id: 'frontend', label: 'Frontend', icon: <Code className="w-3.5 h-3.5" /> },
    { id: 'backend', label: 'Backend', icon: <Terminal className="w-3.5 h-3.5" /> },
    { id: 'database', label: 'Databases', icon: <Database className="w-3.5 h-3.5" /> },
    { id: 'tools', label: 'Tools & DevOps', icon: <Wrench className="w-3.5 h-3.5" /> }
  ];

  const filteredSkills = useMemo(() => {
    return skillsData.filter((skill) => {
      const matchesCategory = activeCategory === 'all' || skill.category === activeCategory;
      const matchesSearch = 
        skill.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        skill.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  return (
    <section id="skills" className="space-y-8 animate-in fade-in duration-300">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold text-white tracking-tight font-heading">
            Technical Stack
          </h2>
          <div className="w-12 h-1 bg-[#ffbf00] rounded-full mt-1.5"></div>
        </div>

        {/* Live Search bar */}
        <div className="relative w-full sm:w-64">
          <Search className="w-4 h-4 text-[#888888] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search skills (e.g. React)..."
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

      {/* Category Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        {categories.map((cat) => {
          const isActive = activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all duration-200 border ${
                isActive
                  ? 'bg-[#ffbf00] text-[#161616] border-[#ffbf00] shadow-md'
                  : 'bg-[#1e1e1e] text-[#a0a0a0] border-[#2f2f2f] hover:text-white hover:border-[#444444]'
              }`}
            >
              {cat.icon}
              {cat.label}
            </button>
          );
        })}
      </div>

      {/* Skills Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredSkills.map((skill) => {
          const isSelected = selectedSkillId === skill.id;
          return (
            <div
              key={skill.id}
              onClick={() => setSelectedSkillId(isSelected ? null : skill.id)}
              className={`cursor-pointer bg-[#1e1e1e] border rounded-2xl p-5 transition-all duration-300 transform hover:-translate-y-1.5 hover:shadow-xl group relative overflow-hidden ${
                isSelected ? 'border-[#ffbf00] ring-1 ring-[#ffbf00]/50' : 'border-[#2f2f2f] hover:border-[#ffbf00]/50'
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-xl bg-[#161616] border border-[#2e2e2e] group-hover:border-[#ffbf00]/40 p-2.5 flex items-center justify-center transition-all group-hover:scale-105">
                    <img
                      src={skill.iconUrl}
                      alt={skill.name}
                      className="w-full h-full object-contain filter group-hover:brightness-110"
                      onError={(e) => {
                        (e.target as HTMLImageElement).style.display = 'none';
                      }}
                    />
                  </div>
                  <div>
                    <h3 className="font-bold text-sm text-white group-hover:text-[#ffbf00] transition-colors font-heading">
                      {skill.name}
                    </h3>
                    <span className="text-[10px] font-semibold text-[#888888] uppercase tracking-wider">
                      {skill.category}
                    </span>
                  </div>
                </div>

                <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-[#161616] text-[#ffbf00] border border-[#ffbf00]/30">
                  {skill.experience}
                </span>
              </div>

              {/* Proficiency Bar */}
              <div className="mt-4">
                <div className="flex items-center justify-between text-xs font-semibold text-[#888888] mb-1.5">
                  <span>Proficiency</span>
                  <span className="text-[#ffbf00] font-mono text-xs">{skill.proficiency}%</span>
                </div>
                <div className="w-full bg-[#161616] h-1.5 rounded-full overflow-hidden border border-[#2e2e2e]">
                  <div
                    className="bg-[#ffbf00] h-full rounded-full transition-all duration-700 ease-out shadow-[0_0_8px_rgba(255,191,0,0.4)]"
                    style={{ width: `${skill.proficiency}%` }}
                  ></div>
                </div>
              </div>

              {/* Description */}
              <p className="mt-3 text-xs text-[#9a9a9a] leading-relaxed">
                {skill.description}
              </p>
            </div>
          );
        })}
      </div>

      {filteredSkills.length === 0 && (
        <div className="bg-[#1e1e1e] border border-[#333333] rounded-2xl p-8 text-center">
          <p className="text-sm text-[#888888]">No skills found matching "{searchQuery}".</p>
          <button
            onClick={() => {
              setSearchQuery('');
              setActiveCategory('all');
            }}
            className="mt-3 text-xs text-[#ffbf00] font-semibold hover:underline"
          >
            Clear Filters
          </button>
        </div>
      )}
    </section>
  );
};
