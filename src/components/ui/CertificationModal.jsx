import { motion, AnimatePresence } from 'framer-motion';
import { X, Award, CheckCircle2, ExternalLink, Star } from 'lucide-react';
import { Button } from './Button';

export const CertificationModal = ({ cert, isOpen, onClose }) => {
  if (!cert) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[200] bg-ai-black/90 backdrop-blur-md flex items-center justify-center p-4 md:p-6"
        >
          <motion.div
            initial={{ scale: 0.9, y: 20, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.9, y: 20, opacity: 0 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="w-full max-w-2xl max-h-[90vh] glass-card flex flex-col overflow-hidden relative glow-border bg-ai-black"
          >
            {/* Header */}
            <div className="flex justify-between items-center p-6 border-b border-ai-glass-border bg-gradient-to-r from-pink-500/10 to-blue-500/10">
              <div className="flex items-center gap-3">
                <Award className="text-pink-500" size={28} />
                <h3 className="text-xl font-bold text-white">Certification Details</h3>
              </div>
              <button 
                onClick={onClose} 
                className="text-slate-400 hover:text-white transition-colors"
              >
                <X size={24} />
              </button>
            </div>

            {/* Body */}
            <div className="flex-grow p-6 md:p-8 overflow-y-auto">
              
              <div className="text-center mb-8">
                <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-ai-black border-2 border-pink-500/50 shadow-[0_0_20px_rgba(236,72,153,0.3)] mb-4">
                  <Star size={40} className="text-pink-400" />
                </div>
                <h2 className="text-2xl md:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-blue-500 mb-2">
                  {cert.title}
                </h2>
                <div className="flex items-center justify-center gap-2 text-slate-400">
                  <CheckCircle2 size={16} className="text-blue-400" />
                  <span className="font-medium">{cert.issuer}</span>
                </div>
              </div>

              {/* Skills Learned */}
              <div className="mb-8">
                <h4 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-3">Skills Acquired</h4>
                <div className="flex flex-wrap gap-2">
                  {cert.skills.map((skill, idx) => (
                    <span key={idx} className="text-sm font-medium px-3 py-1.5 rounded-full bg-ai-glass border border-ai-glass-border text-slate-200">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Certificate Document Preview */}
              <div>
                <h4 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-3">Certificate Document</h4>
                <div className="w-full aspect-[1.4/1] bg-ai-black border border-ai-glass-border rounded-xl relative overflow-hidden group">
                  {cert.image && (
                    <iframe 
                      src={`${cert.image}#toolbar=0`} 
                      title={cert.title}
                      className="w-full h-full relative z-10 border-0 pointer-events-auto"
                      onError={(e) => {
                        e.target.style.display = 'none';
                        if (e.target.nextElementSibling) {
                          e.target.nextElementSibling.style.display = 'flex';
                        }
                      }}
                    />
                  )}
                  
                  {/* Fallback Placeholder / Error Message */}
                  <div className={`absolute inset-0 bg-gradient-to-br from-pink-500/5 to-blue-500/5 flex flex-col items-center justify-center border-4 border-double border-ai-glass-border/30 m-4 p-8 text-center ${cert.image ? 'hidden' : ''}`}>
                    <Award size={48} className="text-pink-500/30 mb-2" />
                    <h5 className="text-lg font-serif text-slate-300">Certificate of Completion</h5>
                    <p className="text-sm text-slate-500 mt-2 font-mono">This certifies that Muthukavi Dharshini has successfully completed {cert.title}.</p>
                    {cert.image && (
                      <p className="text-xs text-red-400 mt-4 font-mono">
                        Document not found. Please save your certificate to:<br />
                        <span className="font-bold text-white">public{cert.image}</span>
                      </p>
                    )}
                  </div>
                  
                  {/* Hover effect to view original */}
                  {cert.image && (
                    <a href={cert.image} target="_blank" rel="noopener noreferrer" className="absolute top-4 right-4 bg-ai-black/80 backdrop-blur-sm px-4 py-2 rounded-full border border-ai-glass-border opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity duration-300 z-20 cursor-pointer shadow-lg hover:bg-ai-black text-white hover:text-cyan-400">
                      <ExternalLink size={16} className="mr-2" /> View Full PDF
                    </a>
                  )}
                </div>
              </div>

            </div>

            {/* Footer */}
            <div className="p-6 border-t border-ai-glass-border bg-ai-black/50 flex justify-end gap-4">
              <Button variant="secondary" onClick={onClose}>
                Close
              </Button>
              <Button variant="primary" className="shadow-[0_0_15px_rgba(236,72,153,0.4)] from-pink-500 to-blue-500" onClick={() => alert("Verification link would open here.")}>
                <CheckCircle2 size={18} /> Verify Credential
              </Button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
