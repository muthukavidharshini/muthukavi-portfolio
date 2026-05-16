import { motion } from 'framer-motion';
import { FolderGit2, Briefcase, Code2, ChevronUp } from 'lucide-react';

export const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative z-10 border-t border-ai-glass-border bg-ai-black/80 backdrop-blur-md pt-16 pb-8">
      <div className="container mx-auto px-6">
        
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-12">
          
          {/* Logo / Name */}
          <div className="text-center md:text-left">
            <a href="#home" className="text-3xl font-bold font-sans tracking-tighter inline-block mb-2">
              <span className="text-white">MD</span>
              <span className="text-ai-blue">.</span>
            </a>
            <p className="text-slate-400 text-sm max-w-xs">
              Building intelligent, scalable, and beautifully designed digital experiences.
            </p>
          </div>

          {/* Scroll to top button */}
          <button 
            onClick={scrollToTop}
            className="w-12 h-12 rounded-full glass-card flex items-center justify-center text-ai-blue hover:text-white hover:bg-ai-blue hover:shadow-[0_0_20px_rgba(0,240,255,0.5)] transition-all duration-300 group"
            aria-label="Scroll to top"
          >
            <ChevronUp size={24} className="group-hover:-translate-y-1 transition-transform" />
          </button>

          {/* CONNECT PANEL */}
          <div className="flex items-center gap-6">
            {[
              { icon: <Briefcase size={22} />, label: "LinkedIn", href: "https://linkedin.com", color: "from-blue-400 to-cyan-500", shadow: "rgba(6,182,212,0.6)" },
              { icon: <FolderGit2 size={22} />, label: "GitHub", href: "https://github.com", color: "from-slate-400 to-white", shadow: "rgba(255,255,255,0.6)" },
              { icon: <Code2 size={22} />, label: "LeetCode", href: "https://leetcode.com", color: "from-yellow-400 to-orange-500", shadow: "rgba(245,158,11,0.6)" }
            ].map((social, index) => (
              <a 
                key={index} 
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative flex items-center justify-center w-12 h-12 rounded-full border border-white/10 bg-ai-black/50 overflow-hidden hover:w-36 transition-all duration-500 ease-out shadow-lg"
              >
                <div className={`absolute inset-0 bg-gradient-to-r ${social.color} opacity-0 group-hover:opacity-20 transition-opacity duration-300`} />
                <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-[inset_0_0_20px_${social.shadow}] rounded-full`} />
                
                <div className="flex items-center justify-center absolute left-0 w-12 h-12 group-hover:text-white transition-colors z-10" style={{ textShadow: `0 0 10px ${social.shadow}` }}>
                  {social.icon}
                </div>
                
                <span className="opacity-0 translate-x-4 group-hover:opacity-100 group-hover:translate-x-3 text-sm font-bold tracking-wider text-white whitespace-nowrap transition-all duration-500 z-10">
                  {social.label}
                </span>
              </a>
            ))}
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="border-t border-ai-glass-border/50 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-500 text-sm">
            © {new Date().getFullYear()} Muthukavi Dharshini. All rights reserved.
          </p>
          <p className="text-slate-500 text-sm flex items-center gap-1">
            Designed & Developed with <span className="text-ai-purple animate-pulse">❤</span> in React
          </p>
        </div>
        
      </div>
    </footer>
  );
};
