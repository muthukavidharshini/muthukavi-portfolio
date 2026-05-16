import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, X, Send } from 'lucide-react';

export const ChatbotButton = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <motion.button
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 2, duration: 0.5, type: "spring" }}
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 w-14 h-14 rounded-full bg-gradient-to-r from-ai-blue to-ai-purple text-ai-black flex items-center justify-center shadow-[0_0_20px_rgba(138,43,226,0.6)] hover:shadow-[0_0_30px_rgba(0,240,255,0.8)] z-50 hover:scale-110 transition-all duration-300 group"
      >
        <MessageSquare size={24} className="group-hover:animate-pulse text-white" />
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            className="fixed bottom-24 right-6 w-80 glass-card border border-ai-blue/30 shadow-[0_10px_40px_rgba(0,0,0,0.5)] z-50 flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-ai-blue/20 to-ai-purple/20 p-4 border-b border-ai-glass-border flex justify-between items-center">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                <span className="text-white font-semibold">MD Assistant</span>
              </div>
              <button onClick={() => setIsOpen(false)} className="text-slate-400 hover:text-white transition-colors">
                <X size={20} />
              </button>
            </div>

            {/* Body */}
            <div className="p-4 h-64 bg-ai-black/80 flex flex-col gap-3 overflow-y-auto">
              <div className="bg-ai-glass-border w-fit max-w-[85%] rounded-2xl rounded-tl-sm p-3 text-sm text-slate-200">
                Hi! I'm an AI assistant placeholder. In the future, I can help answer questions about Muthukavi Dharshini's portfolio and experience!
              </div>
            </div>

            {/* Input */}
            <div className="p-3 border-t border-ai-glass-border bg-ai-black/90 flex gap-2">
              <input 
                type="text" 
                placeholder="Type a message..." 
                className="flex-grow bg-ai-black border border-ai-glass-border rounded-full px-4 py-2 text-sm text-white focus:outline-none focus:border-ai-blue transition-colors"
              />
              <button className="w-10 h-10 rounded-full bg-ai-blue text-ai-black flex items-center justify-center hover:bg-ai-purple hover:text-white transition-colors">
                <Send size={16} className="-ml-0.5" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
