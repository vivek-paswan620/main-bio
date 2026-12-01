import React, { useState } from 'react';
import { Menu, X, Rocket, FileText, Send } from 'lucide-react';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onOpenResume: () => void;
  onOpenNetlifyGuide: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  onOpenResume,
  onOpenNetlifyGuide
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'about', label: 'About Me' },
    { id: 'skills', label: 'Skills' },
    { id: 'education', label: 'Education' },
    { id: 'portfolio', label: 'Portfolio' },
    { id: 'contact', label: 'Contact' }
  ];

  const handleNavClick = (id: string) => {
    setActiveTab(id);
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-[#1e1e1e]/95 backdrop-blur-md border border-[#2f2f2f] mb-8 rounded-2xl transition-all shadow-xl">
      <div className="flex items-center justify-between px-5 py-3.5">
        {/* Left Branding / Mini Profile */}
        <div className="flex items-center gap-3">
          <div className="relative">
            <img 
              src="/image.png" 
              alt="Vivek Paswan" 
              className="w-10 h-10 rounded-full object-cover border-2 border-[#ffbf00] shadow-sm"
              onError={(e) => {
                (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80";
              }}
            />
            <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 border-2 border-[#1e1e1e] rounded-full animate-pulse"></span>
          </div>
          <div className="cursor-pointer" onClick={() => handleNavClick('about')}>
            <h1 className="text-white font-extrabold text-base tracking-tight hover:text-[#ffbf00] transition-colors font-heading">
              Vivek Paswan
            </h1>
            <p className="text-[11px] text-[#ffbf00] font-semibold tracking-wide">Full Stack Developer</p>
          </div>
        </div>

        {/* Desktop Nav Items */}
        <nav className="hidden md:flex items-center gap-1 bg-[#161616] p-1.5 rounded-xl border border-[#2e2e2e]">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`relative px-4 py-2 text-xs font-bold rounded-lg transition-all duration-200 ${
                  isActive
                    ? 'text-[#161616] bg-[#ffbf00] shadow-sm'
                    : 'text-[#a0a0a0] hover:text-white hover:bg-[#252525]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Desktop Action Buttons */}
        <div className="hidden lg:flex items-center gap-2.5">
          <button
            onClick={onOpenResume}
            className="flex items-center gap-1.5 text-xs font-bold px-3 py-2 rounded-xl bg-[#262626] text-[#e0e0e0] hover:text-[#ffbf00] hover:bg-[#2f2f2f] border border-[#3a3a3a] transition-all"
            title="View or Download Vivek's Resume"
          >
            <FileText className="w-3.5 h-3.5 text-[#ffbf00]" />
            Resume CV
          </button>

          <button
            onClick={onOpenNetlifyGuide}
            className="flex items-center gap-1.5 text-xs font-bold px-3.5 py-2 rounded-xl bg-[#ffbf00] text-[#161616] hover:bg-[#ffbf00]/90 transition-all shadow-md active:scale-95"
            title="Step-by-step instructions to deploy this portfolio live on Netlify"
          >
            <Rocket className="w-3.5 h-3.5 stroke-[2.5]" />
            Netlify Live
          </button>
        </div>

        {/* Mobile menu trigger */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 rounded-lg bg-[#252525] text-[#e0e0e0] hover:text-[#ffbf00] border border-[#3a3a3a]"
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#3a3a3a] px-5 py-4 bg-[#1e1e1e] space-y-2 rounded-b-2xl animate-in fade-in slide-in-from-top-2 duration-200">
          <div className="grid grid-cols-2 gap-2 pb-2">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  activeTab === item.id
                    ? 'bg-[#ffbf00] text-[#141414] font-semibold'
                    : 'text-[#e0e0e0] bg-[#252525] hover:bg-[#333333]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="pt-2 border-t border-[#333333] flex flex-col gap-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenResume();
              }}
              className="flex items-center justify-center gap-2 w-full py-2.5 rounded-lg bg-[#252525] text-sm text-[#e0e0e0] font-medium border border-[#3a3a3a]"
            >
              <FileText className="w-4 h-4 text-[#ffbf00]" />
              View Resume / CV
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenNetlifyGuide();
              }}
              className="flex items-center justify-center gap-2 w-full py-2.5 rounded-lg bg-[#ffbf00] text-[#141414] text-sm font-bold shadow-md"
            >
              <Rocket className="w-4 h-4" />
              How to Live Deploy (Netlify Guide)
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
