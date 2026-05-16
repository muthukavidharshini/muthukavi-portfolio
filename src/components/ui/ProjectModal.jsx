import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, FolderGit2, CheckCircle2, AlertTriangle, Lightbulb, GitBranch, Hand } from 'lucide-react';
import { Button } from './Button';

export const ProjectModal = ({ project, isOpen, onClose }) => {
  const [isFlipped, setIsFlipped] = useState(false);

  if (!project) return null;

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
            initial={{ scale: 0.95, y: 30, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.95, y: 30, opacity: 0 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="w-full max-w-5xl max-h-[90vh] glass-card flex flex-col overflow-hidden relative glow-border bg-ai-black"
          >
            {/* Modal Header */}
            <div className="flex justify-between items-center p-6 border-b border-ai-glass-border bg-ai-black/80 sticky top-0 z-20">
              <h3 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-purple-500">
                {project.title}
              </h3>
              <button 
                onClick={onClose} 
                className="w-10 h-10 rounded-full bg-ai-black/50 border border-ai-glass-border flex items-center justify-center text-slate-400 hover:text-white hover:border-ai-blue hover:shadow-[0_0_15px_rgba(0,240,255,0.3)] transition-all"
              >
                <X size={20} />
              </button>
            </div>

            {/* Modal Scrollable Body */}
            <div className="flex-grow overflow-y-auto p-6 md:p-8 relative">
              <div className="absolute inset-0 bg-gradient-to-br from-orange-500/5 to-purple-500/5 pointer-events-none" />
              
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 relative z-10">
                
                {/* Left Column (Main Details & Workflow) */}
                <div className="lg:col-span-2 space-y-8">
                  
                  {/* Problem & Outcome */}
                  <div className="glass-card p-6 border-l-4 border-l-orange-500 bg-ai-black/40">
                    <h4 className="text-lg font-bold text-white mb-2 flex items-center gap-2">
                      <AlertTriangle className="text-orange-500" size={20} /> Problem Statement
                    </h4>
                    <p className="text-slate-300 text-sm leading-relaxed mb-6">{project.details.problem}</p>
                    
                    <h4 className="text-lg font-bold text-white mb-2 flex items-center gap-2">
                      <Lightbulb className="text-yellow-400" size={20} /> Outcomes & Results
                    </h4>
                    <p className="text-slate-300 text-sm leading-relaxed">{project.details.outcome}</p>
                  </div>

                  {/* UI / Graph Mockup Placeholder */}
                  <div className="rounded-xl border border-ai-glass-border bg-ai-black/60 p-4 overflow-hidden relative group min-h-[250px] flex flex-col">
                    <div className="absolute top-2 left-2 flex gap-1.5 z-10">
                      <div className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                      <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
                      <div className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
                    </div>
                    
                    <div className="mt-6 flex-grow rounded border border-ai-glass-border/50 bg-gradient-to-br from-ai-black to-ai-glass relative overflow-hidden flex flex-col items-center justify-center p-4">
                      
                      {project.title.includes("Fake News") && (
                        <div className="w-full h-full flex flex-col items-center justify-center gap-4 relative">
                          <h5 className="text-cyan-400 font-mono text-sm tracking-wider w-full text-left absolute top-0 left-0">AI PREDICTION & ACCURACY</h5>
                          
                          <div className="flex w-full h-full gap-4 pt-6">
                            {/* Model Accuracy Graph */}
                            <div className="w-1/2 flex flex-col justify-end gap-2 p-2 bg-ai-black/40 rounded border border-slate-700">
                              <span className="text-[10px] text-cyan-400">Epoch Training Accuracy</span>
                              <div className="flex items-end gap-1 h-24 w-full">
                                {[40, 55, 68, 75, 84, 91, 95].map((val, i) => (
                                  <motion.div key={i} initial={{ height: 0 }} whileInView={{ height: `${val}%` }} transition={{ duration: 0.5, delay: i * 0.1 }} className="flex-1 bg-cyan-500/50 rounded-t relative group hover:bg-cyan-400 cursor-pointer">
                                    <span className="absolute -top-5 left-1/2 -translate-x-1/2 text-[10px] text-white opacity-0 group-hover:opacity-100">{val}%</span>
                                  </motion.div>
                                ))}
                              </div>
                            </div>
                            
                            {/* Confusion Matrix UI */}
                            <div className="w-1/2 flex flex-col bg-ai-black/40 rounded border border-slate-700 p-2">
                              <span className="text-[10px] text-purple-400 mb-2">Confusion Matrix</span>
                              <div className="grid grid-cols-2 grid-rows-2 gap-1 h-full w-full">
                                <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.2 }} className="bg-green-500/20 border border-green-500/30 flex flex-col items-center justify-center rounded shadow-[0_0_10px_rgba(34,197,94,0.2)]">
                                  <span className="text-lg font-bold text-green-400">945</span>
                                  <span className="text-[8px] text-slate-400">True Pos</span>
                                </motion.div>
                                <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.3 }} className="bg-red-500/20 border border-red-500/30 flex flex-col items-center justify-center rounded shadow-[0_0_10px_rgba(239,68,68,0.2)]">
                                  <span className="text-lg font-bold text-red-400">42</span>
                                  <span className="text-[8px] text-slate-400">False Pos</span>
                                </motion.div>
                                <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.4 }} className="bg-orange-500/20 border border-orange-500/30 flex flex-col items-center justify-center rounded shadow-[0_0_10px_rgba(249,115,22,0.2)]">
                                  <span className="text-lg font-bold text-orange-400">18</span>
                                  <span className="text-[8px] text-slate-400">False Neg</span>
                                </motion.div>
                                <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.5 }} className="bg-green-500/20 border border-green-500/30 flex flex-col items-center justify-center rounded shadow-[0_0_10px_rgba(34,197,94,0.2)]">
                                  <span className="text-lg font-bold text-green-400">890</span>
                                  <span className="text-[8px] text-slate-400">True Neg</span>
                                </motion.div>
                              </div>
                            </div>
                          </div>
                        </div>
                      )}

                      {project.title.includes("Flashcard") && (
                        <div className="w-full h-full flex flex-col items-center justify-center relative perspective-[2000px]">
                          <h5 className="text-purple-400 font-mono text-sm tracking-wider mb-6 absolute top-2 left-2">INTERACTIVE FLASHCARDS</h5>
                          
                          <div className="flex items-center gap-2 mb-4 mt-4 text-xs text-slate-400 absolute top-2 right-2">
                            <Hand size={14} className="animate-pulse text-purple-400" /> Click card to flip
                          </div>
                          
                          {/* Stack Background Cards */}
                          <div className="absolute w-64 h-40 bg-ai-black/40 border border-slate-700 rounded-xl translate-y-3 translate-x-3 -z-20 group-hover:translate-y-4 group-hover:translate-x-4 transition-transform duration-500" />
                          <div className="absolute w-64 h-40 bg-ai-black/60 border border-slate-600 rounded-xl translate-y-1.5 translate-x-1.5 -z-10 group-hover:translate-y-2 group-hover:translate-x-2 transition-transform duration-500" />

                          <div className="relative w-64 h-40 group perspective-[2000px]">
                            <div className="relative w-full h-full preserve-3d transition-transform duration-700 group-hover:rotate-y-180 shadow-[0_10px_30px_rgba(168,85,247,0.3)] group-hover:shadow-[0_15px_40px_rgba(168,85,247,0.5)] rounded-xl cursor-pointer">
                              {/* Front of card */}
                              <div className="absolute inset-0 glass-card bg-ai-black border-purple-500/50 flex flex-col items-center justify-center p-6 backface-hidden rounded-xl">
                                <span className="text-xs text-purple-400 mb-2 uppercase tracking-widest">Question</span>
                                <p className="text-white text-center font-medium text-lg leading-snug">What is the capital of France?</p>
                                <div className="absolute bottom-3 left-1/2 -translate-x-1/2 w-8 h-1 rounded-full bg-slate-700" />
                              </div>
                              
                              {/* Back of card */}
                              <div className="absolute inset-0 glass-card bg-purple-900/60 border-purple-400 flex flex-col items-center justify-center p-6 backface-hidden rounded-xl shadow-inner [transform:rotateY(180deg)]">
                                <CheckCircle2 size={32} className="text-green-400 mb-3 drop-shadow-[0_0_8px_rgba(74,222,128,0.8)]" />
                                <p className="text-white text-2xl font-bold tracking-wide">Paris</p>
                                <span className="text-[10px] text-purple-300 mt-auto opacity-70">AI Verified Answer</span>
                              </div>
                            </div>
                          </div>
                          
                          <div className="flex gap-2 mt-8">
                            <div className="w-16 h-1.5 rounded-full bg-purple-500 shadow-[0_0_8px_rgba(168,85,247,0.8)]" />
                            <div className="w-16 h-1.5 rounded-full bg-slate-700 hover:bg-slate-500 transition-colors cursor-pointer" />
                            <div className="w-16 h-1.5 rounded-full bg-slate-700 hover:bg-slate-500 transition-colors cursor-pointer" />
                          </div>
                        </div>
                      )}

                      {project.title.includes("Banking") && (
                        <div className="w-full h-full flex flex-col gap-4">
                          <div className="flex justify-between items-center border-b border-slate-700 pb-2">
                            <h5 className="text-blue-400 font-mono text-sm tracking-wider">SECURE BANKING DASHBOARD</h5>
                            <span className="px-2 py-1 bg-green-500/20 text-green-400 text-[10px] rounded border border-green-500/30 shadow-[0_0_10px_rgba(34,197,94,0.3)]">Auth: Active</span>
                          </div>
                          
                          <div className="grid grid-cols-2 gap-4">
                            <div className="glass-card bg-ai-black p-3 border-blue-500/30 group">
                              <p className="text-[10px] text-slate-400 uppercase">Available Balance</p>
                              <p className="text-xl font-bold text-white tracking-widest mt-1 group-hover:text-blue-400 transition-colors">$45,289.00</p>
                              <div className="mt-2 h-10 flex items-end gap-1">
                                {[3, 5, 4, 7, 5, 8, 6].map((h, i) => (
                                  <motion.div key={i} initial={{ height: 0 }} whileInView={{ height: `${h * 10}%` }} className="flex-1 bg-gradient-to-t from-blue-600 to-blue-400 rounded-t" />
                                ))}
                              </div>
                            </div>
                            <div className="glass-card bg-ai-black p-3 border-red-500/30 flex flex-col justify-between">
                              <p className="text-[10px] text-slate-400 uppercase">Recent Transactions</p>
                              <ul className="text-xs space-y-2 mt-2">
                                <li className="flex justify-between"><span className="text-slate-300">Amazon</span><span className="text-red-400">-$120</span></li>
                                <li className="flex justify-between"><span className="text-slate-300">Salary</span><span className="text-green-400">+$4,500</span></li>
                                <li className="flex justify-between"><span className="text-slate-300">Netflix</span><span className="text-red-400">-$15</span></li>
                              </ul>
                            </div>
                          </div>
                        </div>
                      )}

                      {project.title.includes("Summarizer") && (
                        <div className="w-full h-full flex flex-col gap-4 relative">
                          <h5 className="text-orange-400 font-mono text-[10px] tracking-wider absolute top-0 left-0">NLP PROCESSING FLOW</h5>
                          
                          <div className="flex gap-4 pt-4 h-full">
                            {/* Live Transcript Stream */}
                            <div className="w-1/3 flex flex-col gap-2">
                              <div className="flex-grow bg-ai-black/60 border border-slate-700 rounded p-2 text-[10px] text-slate-400 overflow-hidden relative">
                                <motion.div animate={{ y: [20, -50] }} transition={{ duration: 10, repeat: Infinity, ease: "linear" }} className="space-y-2">
                                  <p><span className="text-blue-400 font-bold">U1:</span> We need to finalize the API docs.</p>
                                  <p><span className="text-green-400 font-bold">U2:</span> I'll have them done by tomorrow.</p>
                                  <p><span className="text-blue-400 font-bold">U1:</span> Great, let's deploy on Friday.</p>
                                </motion.div>
                                <div className="absolute bottom-0 left-0 right-0 h-10 bg-gradient-to-t from-ai-black/90 to-transparent" />
                              </div>
                            </div>
                            
                            {/* NLP Pipeline Visualizer */}
                            <div className="w-1/3 flex flex-col justify-center items-center gap-2 text-[10px] text-slate-300 relative">
                              <motion.div animate={{ opacity: [0.5, 1, 0.5] }} transition={{ duration: 2, repeat: Infinity }} className="glass-card w-full py-1.5 text-center border-orange-500/30">Tokenization</motion.div>
                              <div className="text-orange-500/50">↓</div>
                              <motion.div animate={{ opacity: [0.5, 1, 0.5] }} transition={{ duration: 2, delay: 0.5, repeat: Infinity }} className="glass-card w-full py-1.5 text-center border-purple-500/30">Entity Extraction</motion.div>
                              <div className="text-purple-500/50">↓</div>
                              <motion.div animate={{ opacity: [0.5, 1, 0.5] }} transition={{ duration: 2, delay: 1, repeat: Infinity }} className="glass-card w-full py-1.5 text-center border-blue-500/30">Abstractive Summary</motion.div>
                            </div>

                            {/* AI Output Dashboard */}
                            <div className="w-1/3 flex flex-col gap-2">
                              <div className="flex-grow glass-card bg-purple-500/10 border-purple-500/30 p-2 text-[10px] flex flex-col gap-2">
                                <span className="text-purple-300 font-bold border-b border-purple-500/30 pb-1">AI INSIGHTS</span>
                                <div className="bg-ai-black/60 rounded p-1.5 border border-slate-700 shadow-inner flex-grow">
                                  <strong className="text-white text-[9px]">Action Items:</strong>
                                  <ul className="pl-3 mt-1 list-disc text-slate-300 space-y-1">
                                    <li>Finish docs (Tomorrow)</li>
                                    <li>Deploy system (Friday)</li>
                                  </ul>
                                </div>
                                <div className="flex gap-1 overflow-hidden">
                                  <span className="bg-purple-500/30 text-purple-300 px-1 py-0.5 rounded text-[8px] whitespace-nowrap">API Docs</span>
                                  <span className="bg-blue-500/30 text-blue-300 px-1 py-0.5 rounded text-[8px] whitespace-nowrap">Deploy</span>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      )}

                    </div>
                  </div>

                  {/* Project Images Gallery */}
                  {project.images && project.images.length > 0 && (
                    <div className="mt-12">
                      <h4 className="text-xl font-bold text-white mb-6 flex items-center gap-2 border-b border-ai-glass-border pb-2">
                        <Lightbulb className="text-orange-400" size={24} /> UI Showcase
                      </h4>
                      
                      {/* Main Featured Image */}
                      <div className="relative group overflow-hidden rounded-xl glass-card border border-white/5 aspect-video mb-4 cursor-pointer bg-ai-black shadow-[0_8px_30px_rgba(0,0,0,0.4)] hover:shadow-[0_8px_30px_rgba(249,115,22,0.15)] transition-all duration-500">
                        <div className="absolute inset-0 bg-gradient-to-t from-ai-black/90 via-transparent to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-500 z-10" />
                        <img 
                          src={project.images[0].src} 
                          alt={project.images[0].alt} 
                          className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-in-out opacity-90 group-hover:opacity-100" 
                          onError={(e) => { e.target.src = "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1000&auto=format&fit=crop" }}
                        />
                        <div className="absolute bottom-0 left-0 right-0 p-5 z-20 translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                          <p className="text-sm font-medium text-white drop-shadow-md">{project.images[0].alt}</p>
                        </div>
                        {/* Soft Glow overlay */}
                        <div className="absolute inset-0 border-2 border-white/0 group-hover:border-white/10 rounded-xl transition-all duration-500 z-20 pointer-events-none" />
                      </div>

                      {/* Secondary Images Grid */}
                      {project.images.length > 1 && (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {project.images.slice(1).map((img, idx) => (
                            <div key={idx} className="relative group overflow-hidden rounded-xl glass-card border border-white/5 aspect-video cursor-pointer bg-ai-black shadow-[0_4px_15px_rgba(0,0,0,0.3)] hover:shadow-[0_4px_20px_rgba(168,85,247,0.15)] transition-all duration-500">
                              <div className="absolute inset-0 bg-gradient-to-t from-ai-black/90 via-transparent to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-500 z-10" />
                              <img 
                                src={img.src} 
                                alt={img.alt} 
                                className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-in-out opacity-80 group-hover:opacity-100" 
                                onError={(e) => { e.target.src = "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1000&auto=format&fit=crop" }}
                              />
                              <div className="absolute bottom-0 left-0 right-0 p-4 z-20 translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                                <p className="text-xs font-medium text-white drop-shadow-md">{img.alt}</p>
                              </div>
                              <div className="absolute inset-0 border-2 border-white/0 group-hover:border-white/10 rounded-xl transition-all duration-500 z-20 pointer-events-none" />
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  )}

                  {/* Workflow / AI Process */}
                  <div>
                    <h4 className="text-xl font-bold text-white mb-4 flex items-center gap-2 border-b border-ai-glass-border pb-2">
                      <GitBranch className="text-purple-400" size={24} /> Architecture & AI Process
                    </h4>
                    <div className="space-y-4 relative before:absolute before:inset-0 before:ml-4 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-orange-500 before:to-purple-500">
                      {project.details.workflow.map((step, idx) => (
                        <div key={idx} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group">
                          <div className="flex items-center justify-center w-8 h-8 rounded-full border-2 border-orange-500 bg-ai-black text-white shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10 shadow-[0_0_10px_rgba(249,115,22,0.4)]">
                            {idx + 1}
                          </div>
                          <div className="w-[calc(100%-3rem)] md:w-[calc(50%-2rem)] p-4 glass-card text-sm text-slate-300">
                            {step}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>

                {/* Right Column (Sidebar details) */}
                <div className="space-y-6">
                  
                  {/* Tech Stack */}
                  <div className="glass-card p-5">
                    <h4 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-3">Technologies</h4>
                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((tech, idx) => (
                        <span key={idx} className="text-xs font-mono px-3 py-1.5 rounded-md bg-ai-black border border-ai-glass-border text-ai-blue shadow-inner">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Features */}
                  <div className="glass-card p-5">
                    <h4 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-3">Key Features</h4>
                    <ul className="space-y-3">
                      {project.features.map((feature, idx) => (
                        <li key={idx} className="text-sm text-slate-300 flex items-start gap-2">
                          <CheckCircle2 size={16} className="text-green-400 shrink-0 mt-0.5" />
                          <span className="leading-tight">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Challenges */}
                  <div className="glass-card p-5 border border-red-500/20 bg-red-500/5">
                    <h4 className="text-sm font-bold text-red-400 uppercase tracking-wider mb-3">Challenges Faced</h4>
                    <p className="text-sm text-slate-300 leading-relaxed">
                      {project.details.challenges}
                    </p>
                  </div>

                </div>
              </div>
            </div>

            {/* Modal Footer removed as requested */}

          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
