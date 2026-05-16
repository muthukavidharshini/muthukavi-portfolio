import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export const LoadingScreen = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);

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
        className="fixed inset-0 z-[100] bg-ai-black flex flex-col items-center justify-center"
      >
        <div className="text-center">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="mb-8 relative"
          >
            <h1 className="text-5xl font-bold font-sans tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-ai-blue via-ai-purple to-ai-blue animate-gradient glow-text">
              MD.
            </h1>
            <p className="text-slate-400 font-mono text-sm mt-2 tracking-widest uppercase">Initializing System</p>
          </motion.div>

          <div className="w-64 h-1 bg-ai-glass-border rounded-full overflow-hidden relative">
            <motion.div
              className="absolute top-0 left-0 h-full bg-gradient-to-r from-ai-blue to-ai-purple shadow-[0_0_10px_rgba(0,240,255,0.8)]"
              initial={{ width: "0%" }}
              animate={{ width: `${Math.min(progress, 100)}%` }}
              transition={{ ease: "linear", duration: 0.2 }}
            />
          </div>
          
          <div className="mt-4 flex justify-between w-64 text-xs font-mono text-ai-blue">
            <span>SYS_BOOT</span>
            <span>{Math.min(progress, 100)}%</span>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};
