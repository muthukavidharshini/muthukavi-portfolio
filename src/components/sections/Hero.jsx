import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Download, Rocket, Mail, Terminal, Database, Code, BrainCircuit, Sparkles, Laptop } from 'lucide-react';
import { Button } from '../ui/Button';

export const Hero = ({ onOpenResume }) => {
  const roles = [
    "AI Enthusiast",
    "Software Developer",
    "Creative Problem Solver",
    "Data Analytics Learner"
  ];
  
  const [currentRole, setCurrentRole] = useState(0);
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const timeout = setTimeout(() => {
      const fullText = roles[currentRole];
      if (!isDeleting) {
        setText(fullText.substring(0, text.length + 1));
        if (text === fullText) setTimeout(() => setIsDeleting(true), 2000);
      } else {
        setText(fullText.substring(0, text.length - 1));
        if (text === '') {
          setIsDeleting(false);
          setCurrentRole((prev) => (prev + 1) % roles.length);
        }
      }
    }, isDeleting ? 40 : 80);
    return () => clearTimeout(timeout);
  }, [text, isDeleting, currentRole]);

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative pt-20 overflow-hidden">
      {/* Centered Glowing Background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-tr from-ai-blue/10 via-ai-purple/10 to-transparent rounded-full blur-[120px] animate-pulse [animation-duration:6s] pointer-events-none" />

      <div className="container mx-auto px-6 z-10">
        <div className="flex flex-col items-center justify-center text-center">
          
          {/* Centered Content */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="w-full max-w-5xl flex flex-col items-center"
          >
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mb-6 flex items-center justify-center gap-2 text-slate-300 text-sm md:text-base font-medium tracking-[0.2em] uppercase drop-shadow-[0_0_8px_rgba(255,255,255,0.3)]"
            >
              <Sparkles size={16} className="text-ai-blue" />
              <span>Welcome to my portfolio</span>
            </motion.div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[4.5rem] font-bold mb-8 font-sans tracking-tight leading-tight flex flex-col items-center w-full">
              <span className="block text-lg sm:text-xl md:text-2xl lg:text-3xl text-slate-400 font-normal mb-4 tracking-wide">Hello, I am</span>
              <div className="flex justify-center items-end gap-2 md:gap-4 w-full whitespace-nowrap">
                <motion.span 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.6)]"
                >
                  MUTHUKAVI
                </motion.span>
                <motion.span 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 drop-shadow-[0_0_15px_rgba(0,240,255,0.4)]"
                >
                  DHARSHINI
                </motion.span>
                <motion.span 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="text-white drop-shadow-[0_0_20px_rgba(236,72,153,0.8)] border-b-4 border-pink-500 pb-1"
                >
                  M
                </motion.span>
              </div>
            </h1>
            
            <div className="h-12 md:h-16 mb-8 mt-4">
              <h2 className="text-2xl md:text-4xl lg:text-5xl font-semibold text-transparent bg-clip-text bg-gradient-to-r from-ai-blue via-ai-purple to-pink-500 tracking-wide drop-shadow-[0_0_10px_rgba(138,43,226,0.3)]">
                &gt; {text}
                <span className="animate-pulse inline-block w-1 md:w-1.5 h-8 md:h-10 bg-ai-purple ml-2 align-middle"></span>
              </h2>
            </div>

            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="text-slate-300 text-lg md:text-xl max-w-3xl mb-12 leading-relaxed"
            >
              Passionate about building intelligent digital solutions using AI, Machine Learning, and modern web technologies. Focused on creating scalable applications, interactive user experiences, and innovative software solutions.
            </motion.p>

            {/* Animated Tech Badges */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="flex flex-wrap justify-center gap-4 mb-14"
            >
              {['Java', 'React', 'AI', 'Python', 'Data Analytics', 'ML'].map((tech, idx) => (
                <motion.span 
                  key={idx}
                  whileHover={{ scale: 1.1, y: -5 }}
                  className="px-6 py-2 rounded-full bg-ai-purple/10 text-sm md:text-base font-medium text-slate-200 border border-ai-purple/50 shadow-[0_0_15px_rgba(138,43,226,0.3)] hover:border-ai-blue hover:text-cyan-300 hover:shadow-[0_0_25px_rgba(0,240,255,0.6)] hover:bg-ai-blue/10 cursor-default transition-all"
                >
                  {tech}
                </motion.span>
              ))}
            </motion.div>

            {/* Glowing CTA Buttons */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-6 w-full max-w-3xl"
            >
              <a href="/Muthukavi_resume.pdf" target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto">
                <Button variant="primary" className="w-full shadow-[0_0_20px_rgba(0,240,255,0.4)] hover:shadow-[0_0_30px_rgba(0,240,255,0.6)] py-3 px-8 text-base">
                  <Download size={20} className="mr-2" /> Download Resume
                </Button>
              </a>
              <a href="#projects" className="w-full sm:w-auto">
                <Button variant="secondary" className="w-full border border-ai-purple/50 hover:bg-ai-purple/10 hover:shadow-[0_0_20px_rgba(138,43,226,0.4)] py-3 px-8 text-base">
                  <Rocket size={20} className="mr-2 text-ai-purple" /> Explore Projects
                </Button>
              </a>
              <a href="#contact" className="w-full sm:w-auto">
                <Button variant="outline" className="w-full border-slate-700 hover:border-white hover:shadow-[0_0_15px_rgba(255,255,255,0.2)] py-3 px-8 text-base">
                  <Mail size={20} className="mr-2" /> Contact Me
                </Button>
              </a>
            </motion.div>

          </motion.div>
        </div>
      </div>
    </section>
  );
};
