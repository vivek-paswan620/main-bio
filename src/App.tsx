import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Sidebar } from './components/Sidebar';
import { AboutSection } from './components/AboutSection';
import { SkillsSection } from './components/SkillsSection';
import { EducationSection } from './components/EducationSection';
import { PortfolioSection } from './components/PortfolioSection';
import { ContactSection } from './components/ContactSection';
import { MarqueeRibbon } from './components/MarqueeRibbon';
import { ProjectModal } from './components/ProjectModal';
import { ResumeModal } from './components/ResumeModal';
import { NetlifyGuideModal } from './components/NetlifyGuideModal';
import { ProjectItem } from './types';
import { ArrowUp, Heart, Sparkles, Rocket } from 'lucide-react';
import { profileData } from './data/portfolioData';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('about');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [isNetlifyGuideOpen, setIsNetlifyGuideOpen] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);

  // Monitor scroll for Back to Top and Active Tab tracking
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowBackToTop(true);
      } else {
        setShowBackToTop(false);
      }

      const sections = ['about', 'skills', 'education', 'portfolio', 'contact'];
      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 200 && rect.bottom >= 150) {
            setActiveTab(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigateToPortfolio = () => {
    setActiveTab('portfolio');
    const el = document.getElementById('portfolio');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleOpenContact = () => {
    setActiveTab('contact');
    const el = document.getElementById('contact');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#141414] text-[#a0a0a0] selection:bg-[#ffbf00]/20 selection:text-[#ffbf00] relative">
      {/* Background Ambience Glow */}
      <div className="fixed top-0 left-1/4 w-[500px] h-[500px] bg-[#ffbf00]/5 blur-[140px] pointer-events-none rounded-full"></div>
      <div className="fixed bottom-0 right-1/4 w-[600px] h-[600px] bg-[#ffbf00]/3 blur-[160px] pointer-events-none rounded-full"></div>

      {/* Main Layout Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10">
        <div className="flex flex-col lg:flex-row gap-8 items-start">
          {/* Sticky Profile Sidebar */}
          <Sidebar 
            onOpenResume={() => setIsResumeOpen(true)}
            onOpenContact={handleOpenContact}
          />

          {/* Main Content Area */}
          <main className="flex-1 w-full min-w-0">
            {/* Top Navigation Bar */}
            <Navbar 
              activeTab={activeTab}
              setActiveTab={setActiveTab}
              onOpenResume={() => setIsResumeOpen(true)}
              onOpenNetlifyGuide={() => setIsNetlifyGuideOpen(true)}
            />

            {/* Content Container Card */}
            <div className="bg-[#1e1e1e] border border-[#2f2f2f] rounded-2xl p-6 sm:p-10 shadow-2xl space-y-12">
              {/* About Section */}
              <AboutSection 
                onNavigateToPortfolio={handleNavigateToPortfolio}
                onOpenContact={handleOpenContact}
              />

              {/* Dynamic Tech Marquee Ribbon */}
              <div className="pt-2">
                <MarqueeRibbon />
              </div>

              <div className="h-px bg-[#2a2a2a]"></div>

              {/* Skills Section */}
              <SkillsSection />

              <div className="h-px bg-[#2a2a2a]"></div>

              {/* Education Section */}
              <EducationSection />

              <div className="h-px bg-[#2a2a2a]"></div>

              {/* Portfolio Section */}
              <PortfolioSection 
                onSelectProject={(project) => setSelectedProject(project)}
              />

              <div className="h-px bg-[#2a2a2a]"></div>

              {/* Contact Section */}
              <ContactSection />
            </div>

            {/* Footer */}
            <footer className="mt-8 px-6 py-6 bg-[#1e1e1e] border border-[#2f2f2f] rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#888888]">
              <div className="flex items-center gap-2">
                <span>© {new Date().getFullYear()} Vivek Paswan.</span>
                <span>•</span>
                <span className="text-[#ffbf00] font-medium">Full Stack Web Developer</span>
              </div>

              <div className="flex items-center gap-4">
                <button
                  onClick={() => setIsNetlifyGuideOpen(true)}
                  className="flex items-center gap-1.5 text-[#a0a0a0] hover:text-[#ffbf00] transition-colors"
                >
                  <Rocket className="w-3.5 h-3.5 text-[#ffbf00]" />
                  Netlify Deploy Guide
                </button>
                <button
                  onClick={() => setIsResumeOpen(true)}
                  className="hover:text-white transition-colors"
                >
                  Curriculum Vitae
                </button>
              </div>
            </footer>
          </main>
        </div>
      </div>

      {/* Floating Back to Top Button */}
      {showBackToTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 p-3 rounded-full bg-[#ffbf00] text-[#141414] hover:bg-[#ffbf00]/90 shadow-xl transition-all duration-300 transform hover:scale-110 active:scale-95 z-30"
          title="Scroll to Top"
        >
          <ArrowUp className="w-5 h-5 stroke-[2.5]" />
        </button>
      )}

      {/* Project Detail Modal */}
      <ProjectModal 
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      {/* Interactive Resume CV Modal */}
      <ResumeModal 
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
      />

      {/* Netlify Step-by-Step Guide Modal */}
      <NetlifyGuideModal 
        isOpen={isNetlifyGuideOpen}
        onClose={() => setIsNetlifyGuideOpen(false)}
      />
    </div>
  );
}
