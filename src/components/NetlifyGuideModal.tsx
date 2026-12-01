import React, { useState } from 'react';
import { X, Rocket, CheckCircle2, Copy, Check, Terminal, Globe, Github, ExternalLink } from 'lucide-react';

interface NetlifyGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const NetlifyGuideModal: React.FC<NetlifyGuideModalProps> = ({ isOpen, onClose }) => {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleCopy = (code: string, id: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(id);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-[#1e1e1e] border border-[#ffbf00]/40 rounded-2xl shadow-2xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 bg-[#252525] border-b border-[#3a3a3a]">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-[#ffbf00]/20 text-[#ffbf00] border border-[#ffbf00]/40">
              <Rocket className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-white text-base">Netlify Pe Live Kaise Karein</h3>
              <p className="text-xs text-[#a0a0a0]">Step-by-step Netlify Live Deployment Guide</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-[#888888] hover:text-white hover:bg-[#333333] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 sm:p-8 space-y-6 text-xs sm:text-sm">
          {/* Pre-configured notice */}
          <div className="p-4 bg-[#ffbf00]/10 border border-[#ffbf00]/30 rounded-xl flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-[#ffbf00] shrink-0 mt-0.5" />
            <div>
              <h4 className="font-bold text-white">Already Configured for Netlify!</h4>
              <p className="mt-1 text-xs text-[#cfcfcf]">
                Aapke is portfolio me <code className="text-[#ffbf00]">netlify.toml</code> aur <code className="text-[#ffbf00]">public/_redirects</code> files already create kardi gayi hain. Isse Netlify par 404 error kabhi nahi aayega!
              </p>
            </div>
          </div>

          {/* Method 1: Git & Netlify (Recommended) */}
          <div className="bg-[#141414] border border-[#333333] rounded-xl p-5 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-[#ffbf00] flex items-center gap-1.5">
                <Github className="w-4 h-4" /> Tarika 1: GitHub Se Netlify Connect (Best)
              </span>
              <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400">
                Recommended
              </span>
            </div>

            <ol className="space-y-3 text-xs text-[#c0c0c0] list-decimal list-inside leading-relaxed">
              <li>
                <strong className="text-white">GitHub Repo Banayein:</strong> Is code ko apne GitHub account (<strong>vivek-paswan620</strong>) par push karein:
                <div className="mt-1.5 p-2.5 bg-[#1c1c1c] border border-[#333333] rounded-lg font-mono text-[11px] flex items-center justify-between">
                  <span className="text-emerald-400 truncate">git add . && git commit -m "Portfolio update" && git push</span>
                  <button 
                    onClick={() => handleCopy("git add . && git commit -m 'Portfolio update' && git push", 'git')}
                    className="p-1 hover:text-[#ffbf00]"
                  >
                    {copiedCode === 'git' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </li>
              <li>
                <strong className="text-white">Netlify Login:</strong> <a href="https://app.netlify.com" target="_blank" rel="noopener noreferrer" className="text-[#ffbf00] underline inline-flex items-center gap-0.5">app.netlify.com <ExternalLink className="w-3 h-3" /></a> par jayein aur "Add new site" → "Import an existing project" chunein.
              </li>
              <li>
                <strong className="text-white">Settings Confirm Karein:</strong>
                <ul className="mt-1 ml-4 list-disc text-[#a0a0a0] space-y-1">
                  <li>Build command: <code className="text-[#ffbf00]">npm run build</code></li>
                  <li>Publish directory: <code className="text-[#ffbf00]">dist</code></li>
                </ul>
              </li>
              <li>
                <strong className="text-white">"Deploy Site" par click karein!</strong> Netlify 1 minute me aapka live portfolio link generate kar dega (e.g. <code className="text-[#ffbf00]">vivek-portfolio.netlify.app</code>).
              </li>
            </ol>
          </div>

          {/* Method 2: Netlify Drag and Drop */}
          <div className="bg-[#141414] border border-[#333333] rounded-xl p-5 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-[#ffbf00] flex items-center gap-1.5">
                <Globe className="w-4 h-4" /> Tarika 2: Netlify Drop (Bina Git ke Direct Upload)
              </span>
              <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-[#2a2a2a] text-[#a0a0a0]">
                Instant
              </span>
            </div>

            <ol className="space-y-2.5 text-xs text-[#c0c0c0] list-decimal list-inside leading-relaxed">
              <li>
                Apne terminal me run karein:
                <div className="mt-1.5 p-2 bg-[#1c1c1c] border border-[#333333] rounded-lg font-mono text-[11px] flex items-center justify-between">
                  <span className="text-emerald-400">npm run build</span>
                  <button 
                    onClick={() => handleCopy("npm run build", 'build')}
                    className="p-1 hover:text-[#ffbf00]"
                  >
                    {copiedCode === 'build' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </li>
              <li>
                Yeh command aapke project me ek <strong className="text-white">`dist`</strong> folder bana degi.
              </li>
              <li>
                Browser me <a href="https://app.netlify.com/drop" target="_blank" rel="noopener noreferrer" className="text-[#ffbf00] underline inline-flex items-center gap-0.5">app.netlify.com/drop <ExternalLink className="w-3 h-3" /></a> kholein.
              </li>
              <li>
                Us <strong className="text-white">`dist`</strong> folder ko drag karke Netlify drop zone me daal dein.
              </li>
              <li>Aapki website turant live ho jayegi!</li>
            </ol>
          </div>

          {/* Footer actions */}
          <div className="pt-2 flex items-center justify-between flex-wrap gap-3">
            <a
              href="https://app.netlify.com"
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 bg-[#ffbf00] hover:bg-[#ffbf00]/90 text-[#141414] font-bold rounded-xl text-xs flex items-center gap-2 shadow-md transition-transform active:scale-95"
            >
              Open Netlify Dashboard
              <ExternalLink className="w-3.5 h-3.5" />
            </a>

            <button
              onClick={onClose}
              className="px-4 py-2 bg-[#2a2a2a] hover:bg-[#333333] text-white rounded-xl text-xs font-semibold"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
