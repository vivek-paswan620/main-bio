import React from 'react';
import { X, Download, Printer, ExternalLink, Mail, Phone, MapPin, CheckCircle2 } from 'lucide-react';
import { profileData, skillsData, educationData, projectsData } from '../data/portfolioData';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadTxt = () => {
    const resumeText = `
======================================================
VIVEK PASWAN - FULL STACK WEB DEVELOPER
Email: ${profileData.email} | Phone: ${profileData.phone}
Location: ${profileData.location}
GitHub: https://github.com/vivek-paswan620
LinkedIn: https://www.linkedin.com/in/vivek-paswan-212935350/
======================================================

PROFESSIONAL SUMMARY
${profileData.bio.join('\n\n')}

TECHNICAL SKILLS
- Frontend: HTML5, CSS3, JavaScript (ES6+), React.js, TypeScript, Tailwind CSS
- Backend: Node.js, Express.js, RESTful APIs, Python, Django
- Databases: MongoDB, PostgreSQL, SQL, Mongoose
- Tools: Git, GitHub, Linux, Vite, Netlify, Postman

EDUCATION
1. Bachelor Of Science in Computer Science (BSc. CS) | 2024 - 2028
   Ananda Mohan College of Kolkata
   Core: DSA, DBMS, OOP (C/C++, Java, Python), Computer Networks, OS

2. Inter Of Science (I.Sc.) | 2022 - 2024
   Inter Science College of Ghaghra
   Core: Advanced Mathematics, Physics, Logic

FEATURED PROJECTS
${projectsData.map(p => `• ${p.title} (${p.category.toUpperCase()})
  Tech: ${p.tags.join(', ')}
  Summary: ${p.summary}
  Features:
  - ${p.features.join('\n  - ')}
`).join('\n')}
======================================================
`.trim();

    const blob = new Blob([resumeText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Vivek_Paswan_FullStack_Resume.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-3xl max-h-[92vh] overflow-y-auto bg-[#1a1a1a] border border-[#3a3a3a] rounded-2xl shadow-2xl flex flex-col print:max-h-none print:border-none print:bg-white print:text-black"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Controls Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between px-6 py-4 bg-[#222222] border-b border-[#333333] print:hidden">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-[#ffbf00]"></span>
            <h3 className="font-bold text-white text-base">Curriculum Vitae (CV)</h3>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleDownloadTxt}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-[#2e2e2e] hover:bg-[#3e3e3e] text-[#e0e0e0] hover:text-[#ffbf00] border border-[#444444] transition-colors"
              title="Download ATS Text File"
            >
              <Download className="w-3.5 h-3.5" />
              Download .TXT
            </button>
            <button
              onClick={handlePrint}
              className="flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-bold rounded-lg bg-[#ffbf00] hover:bg-[#ffbf00]/90 text-[#141414] transition-colors shadow-sm"
              title="Print or Save as PDF"
            >
              <Printer className="w-3.5 h-3.5" />
              Print / Save PDF
            </button>
            <button
              onClick={onClose}
              className="p-1.5 text-[#888888] hover:text-white rounded-lg hover:bg-[#2e2e2e] transition-colors ml-2"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Resume Sheet */}
        <div className="p-8 sm:p-10 space-y-8 print:p-0 print:text-black">
          {/* Header */}
          <div className="border-b border-[#333333] pb-6 print:border-black">
            <h1 className="text-3xl font-extrabold text-white print:text-black">
              {profileData.name}
            </h1>
            <p className="text-base font-semibold text-[#ffbf00] print:text-gray-800 mt-1">
              {profileData.title}
            </p>
            
            <div className="mt-4 flex flex-wrap gap-4 text-xs text-[#a0a0a0] print:text-gray-700">
              <span className="flex items-center gap-1">
                <Mail className="w-3.5 h-3.5 text-[#ffbf00]" /> {profileData.email}
              </span>
              <span className="flex items-center gap-1">
                <Phone className="w-3.5 h-3.5 text-[#ffbf00]" /> {profileData.phone}
              </span>
              <span className="flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-[#ffbf00]" /> {profileData.location}
              </span>
            </div>
          </div>

          {/* Summary */}
          <div>
            <h2 className="text-xs font-bold text-[#ffbf00] uppercase tracking-wider mb-2 print:text-black">
              Professional Summary
            </h2>
            <p className="text-xs sm:text-sm text-[#cfcfcf] print:text-gray-800 leading-relaxed text-justify">
              {profileData.bio.join(' ')}
            </p>
          </div>

          {/* Education */}
          <div>
            <h2 className="text-xs font-bold text-[#ffbf00] uppercase tracking-wider mb-3 print:text-black">
              Education
            </h2>
            <div className="space-y-4">
              {educationData.map(edu => (
                <div key={edu.id} className="text-xs sm:text-sm">
                  <div className="flex items-center justify-between font-bold text-white print:text-black">
                    <span>{edu.degree}</span>
                    <span className="text-[#ffbf00] print:text-gray-800 font-mono text-xs">{edu.period}</span>
                  </div>
                  <div className="text-xs text-[#ffbf00]/80 print:text-gray-700 italic">
                    {edu.institution}
                  </div>
                  <p className="text-xs text-[#a0a0a0] print:text-gray-600 mt-1">
                    {edu.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Skills */}
          <div>
            <h2 className="text-xs font-bold text-[#ffbf00] uppercase tracking-wider mb-3 print:text-black">
              Technical Proficiencies
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
              {skillsData.map(s => (
                <div key={s.id} className="p-2 bg-[#222222] print:bg-gray-100 rounded-lg border border-[#333333] print:border-gray-300">
                  <span className="font-semibold text-white print:text-black">{s.name}</span>
                  <span className="block text-[10px] text-[#888888] print:text-gray-600">{s.experience} ({s.proficiency}%)</span>
                </div>
              ))}
            </div>
          </div>

          {/* Selected Projects */}
          <div>
            <h2 className="text-xs font-bold text-[#ffbf00] uppercase tracking-wider mb-3 print:text-black">
              Key Projects
            </h2>
            <div className="space-y-3">
              {projectsData.slice(0, 4).map(proj => (
                <div key={proj.id} className="p-3 bg-[#222222] print:bg-gray-50 rounded-xl border border-[#333333] print:border-gray-200 text-xs">
                  <div className="flex items-center justify-between font-bold text-white print:text-black">
                    <span>{proj.title}</span>
                    <span className="text-[#ffbf00] font-mono text-[11px]">{proj.category}</span>
                  </div>
                  <p className="text-[#a0a0a0] print:text-gray-700 mt-1">{proj.summary}</p>
                  <div className="mt-2 flex flex-wrap gap-1">
                    {proj.tags.map((t, idx) => (
                      <span key={idx} className="text-[10px] px-2 py-0.5 rounded bg-[#141414] text-[#cfcfcf] print:text-black border border-[#333333]">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
