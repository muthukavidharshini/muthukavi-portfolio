import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import heroImage from '../../assets/hero.png';

export const LoadingScreen = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const safeProgress = Math.min(progress, 100);
  const bootStages = [
    'Preparing welcome screen',
    'Loading portfolio highlights',
    'Syncing projects and skills',
    'Almost ready',
    'Welcome'
  ];
  const stageIndex = Math.min(
    bootStages.length - 1,
    Math.floor((safeProgress / 100) * bootStages.length)
  );

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(onComplete, 500); // Wait a bit before completing
          return 100;
        }
        return prev + Math.floor(Math.random() * 15) + 5;
      });
    }, 150);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 1 }}
        exit={{ opacity: 0, y: -50 }}
        transition={{ duration: 0.8, ease: "easeInOut" }}
        className="fixed inset-0 z-[100] bg-ai-black flex flex-col items-center justify-center overflow-hidden px-6"
      >
        <div className="absolute -top-24 -left-16 h-72 w-72 rounded-full bg-ai-blue/15 blur-3xl" />
        <div className="absolute -bottom-24 -right-16 h-72 w-72 rounded-full bg-ai-purple/20 blur-3xl" />

        <div className="w-full max-w-5xl grid gap-8 items-center md:grid-cols-[1fr_1fr] relative">
          <div className="text-center md:text-left">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="mb-8 relative"
            >
              <p className="text-ai-blue/80 font-mono text-xs tracking-[0.35em] uppercase mb-3">
                Welcome Screen
              </p>
              <h1 className="text-5xl md:text-6xl font-bold font-sans tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-ai-blue via-cyan-200 to-ai-purple glow-text">
                Welcome to
              </h1>
              <h2 className="text-5xl md:text-6xl font-bold font-sans tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-ai-purple via-ai-blue to-cyan-200 glow-text">
                MD Portfolio
              </h2>
              <p className="text-slate-300 font-mono text-sm mt-3 tracking-widest uppercase">
                {bootStages[stageIndex]}
              </p>
            </motion.div>

            <div className="w-full max-w-sm mx-auto md:mx-0 h-1.5 bg-ai-glass-border rounded-full overflow-hidden relative">
              <motion.div
                className="absolute top-0 left-0 h-full bg-gradient-to-r from-ai-blue to-ai-purple shadow-[0_0_12px_rgba(0,240,255,0.75)]"
                initial={{ width: "0%" }}
                animate={{ width: `${safeProgress}%` }}
                transition={{ ease: "linear", duration: 0.2 }}
              />
            </div>
            
            <div className="mt-4 flex justify-between w-full max-w-sm mx-auto md:mx-0 text-xs font-mono text-ai-blue">
              <span>SYS_BOOT</span>
              <span>{safeProgress}%</span>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="mx-auto w-full max-w-md"
          >
            <div className="glass-card p-3 rounded-2xl border border-ai-blue/30 shadow-[0_0_40px_rgba(0,240,255,0.2)]">
              <img
                src={heroImage}
                alt="MD portfolio visual"
                className="w-full h-56 sm:h-64 object-cover rounded-xl"
              />
            </div>
          </motion.div>
        </div>

        <div className="absolute bottom-6 left-1/2 -translate-x-1/2">
          <div className="w-24 h-[2px] bg-ai-glass-border rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-ai-blue to-ai-purple"
              animate={{ x: ['-100%', '100%'] }}
              transition={{ duration: 1.4, repeat: Infinity, ease: 'linear' }}
            />
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};
