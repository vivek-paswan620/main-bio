import React from 'react';
import { Sparkles, Code2, Cpu, Database, Globe, Layers, Terminal, Zap } from 'lucide-react';

export const MarqueeRibbon: React.FC = () => {
  const items = [
    { name: 'React 19', icon: <Code2 className="w-3.5 h-3.5 text-[#ffbf00]" /> },
    { name: 'TypeScript', icon: <Terminal className="w-3.5 h-3.5 text-[#ffbf00]" /> },
    { name: 'Node.js & Express', icon: <Cpu className="w-3.5 h-3.5 text-[#ffbf00]" /> },
    { name: 'Tailwind CSS', icon: <Zap className="w-3.5 h-3.5 text-[#ffbf00]" /> },
    { name: 'PostgreSQL', icon: <Database className="w-3.5 h-3.5 text-[#ffbf00]" /> },
    { name: 'MongoDB & Mongoose', icon: <Database className="w-3.5 h-3.5 text-[#ffbf00]" /> },
    { name: 'RESTful APIs', icon: <Globe className="w-3.5 h-3.5 text-[#ffbf00]" /> },
    { name: 'Netlify Cloud Deploy', icon: <Sparkles className="w-3.5 h-3.5 text-[#ffbf00]" /> },
    { name: 'Next.js & Vite', icon: <Layers className="w-3.5 h-3.5 text-[#ffbf00]" /> },
    { name: 'Git & GitHub Workflows', icon: <Code2 className="w-3.5 h-3.5 text-[#ffbf00]" /> },
  ];

  // Duplicate for seamless infinite loop
  const marqueeList = [...items, ...items, ...items];

  return (
    <div className="relative w-full overflow-hidden py-3 bg-[#1a1a1a]/80 border-y border-[#2e2e2e] my-8 rounded-xl backdrop-blur-sm">
      {/* Left/Right Gradients for soft fading */}
      <div className="absolute left-0 top-0 bottom-0 w-12 bg-gradient-to-r from-[#161616] to-transparent z-10 pointer-events-none"></div>
      <div className="absolute right-0 top-0 bottom-0 w-12 bg-gradient-to-l from-[#161616] to-transparent z-10 pointer-events-none"></div>

      <div className="flex w-max animate-marquee items-center gap-6">
        {marqueeList.map((item, idx) => (
          <div
            key={idx}
            className="flex items-center gap-2 text-xs font-semibold text-[#d4d4d4] tracking-wide uppercase px-3 py-1 bg-[#222222] border border-[#333333] rounded-lg select-none whitespace-nowrap hover:border-[#ffbf00]/50 transition-colors"
          >
            {item.icon}
            <span>{item.name}</span>
            <span className="text-[#ffbf00] font-black ml-1">✦</span>
          </div>
        ))}
      </div>
    </div>
  );
};
