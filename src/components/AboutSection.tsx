import React from 'react';
import { 
  Code2, 
  Server, 
  Database, 
  Layers, 
  GraduationCap, 
  CheckCircle2,
  ArrowRight,
  Sparkles,
  Cloud
} from 'lucide-react';
import { profileData } from '../data/portfolioData';

interface AboutSectionProps {
  onNavigateToPortfolio: () => void;
  onOpenContact: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({
  onNavigateToPortfolio,
  onOpenContact
}) => {
  const highlights = [
    {
      icon: <Code2 className="w-5 h-5 text-[#ffbf00]" />,
      title: "Frontend Engineering",
      description: "Crafting modern, responsive, fluid user interfaces with React 19, TypeScript, Tailwind CSS, and buttery micro-animations."
    },
    {
      icon: <Server className="w-5 h-5 text-[#ffbf00]" />,
      title: "Backend & RESTful APIs",
      description: "Architecting modular server-side logic, routing controllers, security middleware, and auth pipelines with Node.js, Express, and Python."
    },
    {
      icon: <Database className="w-5 h-5 text-[#ffbf00]" />,
      title: "Databases & System Design",
      description: "Designing structured relational schemas with PostgreSQL and flexible NoSQL document storage with MongoDB & Mongoose."
    },
    {
      icon: <Cloud className="w-5 h-5 text-[#ffbf00]" />,
      title: "DevOps & Live Deployment",
      description: "Git version workflows, SPA routing rules, CI/CD builds, and 1-click zero-downtime hosting on Netlify and cloud servers."
    }
  ];

  return (
    <section id="about" className="space-y-10 animate-in fade-in duration-300">
      {/* Hero Welcome Banner */}
      <div className="relative overflow-hidden bg-gradient-to-br from-[#242424] via-[#1e1e1e] to-[#181818] border border-[#2f2f2f] rounded-2xl p-6 sm:p-8">
        <div className="absolute top-0 right-0 w-64 h-64 bg-[#ffbf00]/5 rounded-full blur-3xl pointer-events-none"></div>

        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 relative z-10">
          <div className="max-w-xl space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#161616] border border-[#ffbf00]/30 rounded-full text-xs font-semibold text-[#ffbf00]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Full Stack Developer & CS Scholar</span>
            </div>

            <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight font-heading leading-tight">
              Hi, I'm <span className="text-[#ffbf00]">Vivek Paswan</span>
            </h1>

            <p className="text-base text-[#c4c4c4] font-editorial italic text-lg leading-relaxed pt-1">
              "Crafting scalable, high-performance web applications with engineering precision and clean design."
            </p>
          </div>

          <div className="flex flex-row md:flex-col gap-2.5 sm:min-w-[170px]">
            <button
              onClick={onNavigateToPortfolio}
              className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 bg-[#ffbf00] hover:bg-[#ffbf00]/90 text-[#161616] font-extrabold text-xs rounded-xl shadow-lg transition-all active:scale-95"
            >
              <span>Explore Projects</span>
              <ArrowRight className="w-3.5 h-3.5 stroke-[2.5]" />
            </button>
            <button
              onClick={onOpenContact}
              className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 bg-[#262626] hover:bg-[#303030] text-white font-bold text-xs rounded-xl border border-[#3a3a3a] hover:border-[#ffbf00] hover:text-[#ffbf00] transition-colors"
            >
              <span>Get In Touch</span>
            </button>
          </div>
        </div>
      </div>

      {/* Numerical Stats Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
        {profileData.stats.map((stat, idx) => (
          <div 
            key={idx} 
            className="bg-[#1e1e1e] border border-[#2f2f2f] hover:border-[#ffbf00]/50 rounded-xl p-4 text-center transition-all duration-200 hover:-translate-y-1 hover:shadow-lg"
          >
            <div className="text-2xl sm:text-3xl font-extrabold text-[#ffbf00] tracking-tight font-heading">
              {stat.value}
            </div>
            <div className="text-xs text-[#8e8e8e] mt-1 font-semibold uppercase tracking-wider">
              {stat.label}
            </div>
          </div>
        ))}
      </div>

      {/* About Description */}
      <div className="space-y-4">
        <div className="flex items-center justify-between flex-wrap gap-4 pb-2 border-b border-[#2e2e2e]">
          <div>
            <h2 className="text-2xl font-extrabold text-white tracking-tight font-heading">
              About Vivek
            </h2>
            <div className="w-12 h-1 bg-[#ffbf00] rounded-full mt-1.5"></div>
          </div>

          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            Open for Internships & Full-Time Roles
          </span>
        </div>

        <div className="space-y-3.5 text-sm text-[#c0c0c0] leading-relaxed">
          {profileData.bio.map((paragraph, index) => (
            <p key={index}>
              {paragraph}
            </p>
          ))}
        </div>
      </div>

      {/* What I Do / Core Pillars */}
      <div>
        <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2 font-heading">
          <Layers className="w-5 h-5 text-[#ffbf00]" />
          What I Do & Core Specializations
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {highlights.map((item, index) => (
            <div 
              key={index}
              className="bg-[#1e1e1e] border border-[#2f2f2f] hover:border-[#ffbf00]/50 rounded-xl p-5 transition-all duration-300 hover:shadow-xl group"
            >
              <div className="w-10 h-10 rounded-xl bg-[#161616] border border-[#2e2e2e] group-hover:border-[#ffbf00]/40 flex items-center justify-center mb-3.5 transition-colors">
                {item.icon}
              </div>
              <h4 className="text-sm font-bold text-white group-hover:text-[#ffbf00] transition-colors font-heading">
                {item.title}
              </h4>
              <p className="mt-1.5 text-xs text-[#9a9a9a] leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Education Quick Banner */}
      <div className="bg-[#1e1e1e] border border-[#2f2f2f] rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="p-3 bg-[#ffbf00]/15 rounded-xl border border-[#ffbf00]/30 text-[#ffbf00]">
            <GraduationCap className="w-6 h-6" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-white font-heading">
              BSc. in Computer Science (2024–2028)
            </h4>
            <p className="text-xs text-[#8e8e8e]">
              Ananda Mohan College, Kolkata • Specializing in Software Engineering & Data Structures
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <button
            onClick={onNavigateToPortfolio}
            className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 px-4 py-2 bg-[#ffbf00] hover:bg-[#ffbf00]/90 text-[#161616] font-extrabold text-xs rounded-xl shadow-md transition-transform active:scale-95"
          >
            View Projects
            <ArrowRight className="w-3.5 h-3.5 stroke-[2.5]" />
          </button>
          <button
            onClick={onOpenContact}
            className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 px-4 py-2 bg-[#262626] hover:bg-[#303030] text-white font-bold text-xs rounded-xl border border-[#3a3a3a] hover:text-[#ffbf00] transition-colors"
          >
            Contact
          </button>
        </div>
      </div>
    </section>
  );
};
