import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Download, FileText, X } from 'lucide-react';
import { Button } from './Button';

export const ResumeModal = ({ isOpen, onClose }) => {
  const [isDownloading, setIsDownloading] = useState(false);

  const handleDownload = () => {
    setIsDownloading(true);
    setTimeout(() => {
      // Simulate download link click
      const link = document.createElement('a');
      link.href = '/resume-placeholder.pdf'; // Must be replaced by actual file
      link.download = 'Muthukavi_Dharshini_Resume.pdf';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      
      setIsDownloading(false);
      onClose();
    }, 1500);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[200] bg-ai-black/80 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ scale: 0.9, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.9, y: 20 }}
            className="w-full max-w-4xl h-[80vh] glass-card flex flex-col overflow-hidden relative glow-border bg-ai-black"
          >
            <div className="flex justify-between items-center p-4 border-b border-ai-glass-border bg-ai-black/50">
              <div className="flex items-center gap-3">
                <FileText className="text-ai-blue" />
                <h3 className="text-xl font-bold text-white">Resume Preview</h3>
              </div>
              <button onClick={onClose} className="text-slate-400 hover:text-white transition-colors">
                <X size={24} />
              </button>
            </div>

            {/* Simulated Resume Preview */}
            <div className="flex-grow p-8 overflow-y-auto bg-ai-black relative flex items-center justify-center">
              <div className="absolute inset-0 bg-gradient-to-br from-ai-blue/5 to-ai-purple/5" />
              <div className="w-full max-w-2xl bg-white/5 rounded-lg border border-ai-glass-border shadow-2xl p-8 text-center backdrop-blur-md">
                <FileText size={64} className="mx-auto text-ai-blue/50 mb-4" />
                <h2 className="text-2xl font-bold text-white mb-2">MUTHUKAVI DHARSHINI M</h2>
                <p className="text-slate-400 mb-6">Software Engineer | AI Enthusiast</p>
                <div className="h-px w-full bg-ai-glass-border mb-6" />
                <div className="space-y-4 text-left text-slate-300">
                  <div className="h-4 bg-ai-glass-border/30 rounded w-3/4"></div>
                  <div className="h-4 bg-ai-glass-border/30 rounded w-full"></div>
                  <div className="h-4 bg-ai-glass-border/30 rounded w-5/6"></div>
                  <div className="h-4 bg-ai-glass-border/30 rounded w-full"></div>
                  <div className="h-4 bg-ai-glass-border/30 rounded w-4/5"></div>
                </div>
                <div className="mt-12 text-sm text-ai-purple font-mono">
                  [ Resume Document Preview Placeholder ]
                </div>
              </div>
            </div>

            {/* Footer / Actions */}
            <div className="p-4 border-t border-ai-glass-border bg-ai-black/50 flex justify-end gap-4">
              <Button variant="secondary" onClick={onClose}>
                Cancel
              </Button>
              <Button variant="primary" onClick={handleDownload} disabled={isDownloading}>
                {isDownloading ? (
                  <span className="flex items-center gap-2">
                    <span className="w-4 h-4 rounded-full border-2 border-ai-navy border-t-transparent animate-spin" />
                    Downloading...
                  </span>
                ) : (
                  <>
                    <Download size={20} />
                    Download PDF
                  </>
                )}
              </Button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export const FloatingResumeButton = ({ onClick }) => {
  return (
    <motion.button
      initial={{ opacity: 0, x: 100 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 2.5, duration: 0.5, type: "spring" }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className="fixed right-0 top-1/2 -translate-y-1/2 z-50 bg-gradient-to-b from-ai-blue to-ai-purple text-ai-navy font-bold py-4 px-2 rounded-l-xl shadow-[-5px_0_20px_rgba(0,240,255,0.4)] flex flex-col items-center gap-2 group"
    >
      <FileText size={20} className="group-hover:animate-bounce" />
      <span className="writing-vertical-rl text-sm uppercase tracking-widest font-mono">Resume</span>
    </motion.button>
  );
};
