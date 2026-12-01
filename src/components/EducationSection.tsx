import React from 'react';
import { GraduationCap, Calendar, MapPin, CheckCircle2, Award, BookOpen } from 'lucide-react';
import { educationData } from '../data/portfolioData';

export const EducationSection: React.FC = () => {
  return (
    <section id="education" className="space-y-8 animate-in fade-in duration-300">
      {/* Section Header */}
      <div>
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <h2 className="text-2xl font-extrabold text-white tracking-tight font-heading">
              Academic Background
            </h2>
            <div className="w-12 h-1 bg-[#ffbf00] rounded-full mt-1.5"></div>
          </div>
          <span className="text-xs font-semibold px-3 py-1 rounded-lg bg-[#161616] text-[#ffbf00] border border-[#ffbf00]/30 flex items-center gap-1.5">
            <BookOpen className="w-3.5 h-3.5" />
            Computer Science & Technology
          </span>
        </div>
        <p className="mt-2 text-xs text-[#8e8e8e]">
          Formal academic training emphasizing algorithms, data structures, full stack software development, and systems design.
        </p>
      </div>

      {/* Timeline Container */}
      <div className="relative pl-6 sm:pl-8 space-y-6 before:absolute before:left-2 sm:before:left-3 before:top-3 before:bottom-3 before:w-0.5 before:bg-[#2e2e2e]">
        {educationData.map((edu, idx) => (
          <div key={edu.id} className="relative group">
            {/* Timeline Node Point */}
            <div className="absolute -left-6 sm:-left-8 top-1.5 w-5 h-5 rounded-full bg-[#161616] border-2 border-[#ffbf00] flex items-center justify-center transition-all group-hover:scale-125 group-hover:bg-[#ffbf00] shadow-[0_0_10px_rgba(255,191,0,0.3)]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#ffbf00] group-hover:bg-[#161616]"></span>
            </div>

            {/* Card Content */}
            <div className="bg-[#1e1e1e] border border-[#2f2f2f] group-hover:border-[#ffbf00]/50 rounded-2xl p-5 sm:p-6 transition-all duration-300 group-hover:shadow-xl">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 pb-3 border-b border-[#2e2e2e]">
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-0.5 rounded-full bg-[#161616] text-[#ffbf00] border border-[#ffbf00]/30">
                    <Calendar className="w-3 h-3" />
                    {edu.period}
                  </span>
                  {idx === 0 && (
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                      Ongoing Degree
                    </span>
                  )}
                </div>
                <div className="text-xs text-[#888888] flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-[#ffbf00]" />
                  {edu.institution.includes('Kolkata') ? 'Kolkata, West Bengal' : 'Jharkhand, India'}
                </div>
              </div>

              <h3 className="mt-3.5 text-lg font-extrabold text-white group-hover:text-[#ffbf00] transition-colors font-heading">
                {edu.degree}
              </h3>

              <div className="mt-1 text-xs font-semibold text-[#ffbf00]/90 italic flex items-center gap-1.5">
                <GraduationCap className="w-4 h-4 text-[#ffbf00]" />
                {edu.institution}
              </div>

              <p className="mt-3 text-xs text-[#a0a0a0] leading-relaxed text-justify">
                {edu.description}
              </p>

              {/* Course topics / skills tags */}
              <div className="mt-4 pt-3 border-t border-[#2e2e2e]">
                <div className="text-[10px] font-semibold text-[#888888] uppercase tracking-wider mb-2 flex items-center gap-1.5">
                  <Award className="w-3 h-3 text-[#ffbf00]" />
                  Core Focus & Coursework
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {edu.skillsAcquired.map((skill, sIdx) => (
                    <span
                      key={sIdx}
                      className="text-[11px] font-medium px-2.5 py-0.5 rounded-lg bg-[#161616] text-[#cfcfcf] border border-[#2e2e2e] hover:border-[#ffbf00]/40 transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
