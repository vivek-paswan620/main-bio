import React, { useState } from 'react';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Check, 
  Copy, 
  Download, 
  ExternalLink, 
  Github, 
  Linkedin, 
  Twitter, 
  Instagram, 
  Facebook,
  Sparkles
} from 'lucide-react';
import { profileData } from '../data/portfolioData';

interface SidebarProps {
  onOpenResume: () => void;
  onOpenContact: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ onOpenResume, onOpenContact }) => {
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const handleCopy = (text: string, fieldName: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(fieldName);
    setTimeout(() => {
      setCopiedField(null);
    }, 2000);
  };

  const renderSocialIcon = (iconName: string) => {
    switch (iconName.toLowerCase()) {
      case 'github':
        return <Github className="w-5 h-5" />;
      case 'linkedin':
        return <Linkedin className="w-5 h-5" />;
      case 'twitter':
        return <Twitter className="w-5 h-5" />;
      case 'instagram':
        return <Instagram className="w-5 h-5" />;
      case 'facebook':
        return <Facebook className="w-5 h-5" />;
      default:
        return <ExternalLink className="w-5 h-5" />;
    }
  };

  return (
    <aside className="w-full lg:w-[340px] bg-[#1e1e1e] border border-[#2f2f2f] rounded-2xl p-6 lg:p-7 flex flex-col shadow-2xl lg:sticky lg:top-8 self-start transition-all">
      {/* Profile Header */}
      <div className="flex flex-col items-center text-center">
        <div className="relative group">
          <div className="w-32 h-32 rounded-full overflow-hidden border-2 border-[#ffbf00] p-1 bg-[#161616] shadow-xl transition-all duration-300 group-hover:scale-105 group-hover:shadow-[0_0_25px_rgba(255,191,0,0.3)]">
            <img 
              src={profileData.avatarUrl} 
              alt={profileData.name} 
              className="w-full h-full object-cover rounded-full"
              onError={(e) => {
                (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80";
              }}
            />
          </div>
          <div className="absolute bottom-1 right-2 bg-[#161616] p-1 rounded-full border border-[#333333] shadow-md">
            <span className="flex h-3.5 w-3.5 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-emerald-500"></span>
            </span>
          </div>
        </div>

        <h2 className="mt-4 text-2xl font-extrabold text-white tracking-tight font-heading">
          {profileData.name}
        </h2>
        
        <div className="mt-2 inline-flex items-center gap-1.5 px-3 py-1 bg-[#161616] border border-[#ffbf00]/30 rounded-lg">
          <Sparkles className="w-3.5 h-3.5 text-[#ffbf00]" />
          <span className="text-xs font-bold text-[#ffbf00] tracking-wide">
            {profileData.title}
          </span>
        </div>

        <div className="mt-2.5 text-xs text-emerald-400 font-semibold flex items-center gap-1.5 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
          Available for Hire & Freelance
        </div>
      </div>

      {/* Quick Action CTAs */}
      <div className="grid grid-cols-2 gap-2.5 mt-6 pt-5 border-t border-[#2e2e2e]">
        <button
          onClick={onOpenContact}
          className="flex items-center justify-center gap-1.5 py-2.5 px-3 bg-[#ffbf00] hover:bg-[#ffbf00]/90 text-[#161616] font-extrabold text-xs rounded-xl transition-all shadow-md active:scale-95"
        >
          <Mail className="w-3.5 h-3.5 stroke-[2.5]" />
          Hire Me
        </button>
        <button
          onClick={onOpenResume}
          className="flex items-center justify-center gap-1.5 py-2.5 px-3 bg-[#262626] hover:bg-[#303030] text-white font-bold text-xs rounded-xl border border-[#3a3a3a] transition-all active:scale-95 hover:border-[#ffbf00] hover:text-[#ffbf00]"
        >
          <Download className="w-3.5 h-3.5 text-[#ffbf00]" />
          Get CV
        </button>
      </div>

      {/* Contact Details with 1-Click Copy */}
      <div className="mt-6 pt-5 border-t border-[#2e2e2e] space-y-3.5">
        {/* Email */}
        <div className="group bg-[#161616] p-3 rounded-xl border border-[#2e2e2e] hover:border-[#ffbf00]/50 transition-colors">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#888888] uppercase tracking-wider">
              <Mail className="w-3.5 h-3.5 text-[#ffbf00]" />
              Email
            </div>
            <button
              onClick={() => handleCopy(profileData.email, 'email')}
              className="text-[#888888] hover:text-[#ffbf00] p-1 rounded transition-colors"
              title="Copy email to clipboard"
            >
              {copiedField === 'email' ? (
                <span className="text-[10px] text-emerald-400 font-bold flex items-center gap-0.5">
                  <Check className="w-3 h-3" /> Copied!
                </span>
              ) : (
                <Copy className="w-3.5 h-3.5" />
              )}
            </button>
          </div>
          <a
            href={`mailto:${profileData.email}`}
            className="mt-1 block text-xs font-medium text-[#e0e0e0] hover:text-[#ffbf00] truncate transition-colors font-mono"
          >
            {profileData.email}
          </a>
        </div>

        {/* Phone */}
        <div className="group bg-[#161616] p-3 rounded-xl border border-[#2e2e2e] hover:border-[#ffbf00]/50 transition-colors">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#888888] uppercase tracking-wider">
              <Phone className="w-3.5 h-3.5 text-[#ffbf00]" />
              Phone
            </div>
            <button
              onClick={() => handleCopy(profileData.phone, 'phone')}
              className="text-[#888888] hover:text-[#ffbf00] p-1 rounded transition-colors"
              title="Copy phone number"
            >
              {copiedField === 'phone' ? (
                <span className="text-[10px] text-emerald-400 font-bold flex items-center gap-0.5">
                  <Check className="w-3 h-3" /> Copied!
                </span>
              ) : (
                <Copy className="w-3.5 h-3.5" />
              )}
            </button>
          </div>
          <a
            href={`tel:${profileData.phone.replace(/[^0-9+]/g, '')}`}
            className="mt-1 block text-xs font-medium text-[#e0e0e0] hover:text-[#ffbf00] transition-colors font-mono"
          >
            {profileData.phone}
          </a>
        </div>

        {/* Location */}
        <div className="bg-[#161616] p-3 rounded-xl border border-[#2e2e2e]">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#888888] uppercase tracking-wider">
            <MapPin className="w-3.5 h-3.5 text-[#ffbf00]" />
            Location
          </div>
          <p className="mt-1 text-xs font-medium text-[#d0d0d0] leading-relaxed">
            {profileData.location}
          </p>
        </div>
      </div>

      {/* Social Media Links */}
      <div className="mt-6 pt-5 border-t border-[#2e2e2e]">
        <h3 className="text-xs font-semibold text-[#888888] uppercase tracking-wider text-center mb-3">
          Social Links
        </h3>
        <div className="flex items-center justify-center gap-2 flex-wrap">
          {profileData.socials.map((social) => (
            <a
              key={social.name}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 bg-[#161616] hover:bg-[#ffbf00] text-[#a0a0a0] hover:text-[#161616] rounded-xl border border-[#2e2e2e] hover:border-[#ffbf00] transition-all transform hover:-translate-y-1 hover:shadow-md"
              title={social.name}
            >
              {renderSocialIcon(social.icon)}
            </a>
          ))}
        </div>
      </div>
    </aside>
  );
};
