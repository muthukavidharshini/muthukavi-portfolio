import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Cpu, Activity, Database, Lock, Zap, Server, Network } from 'lucide-react';

export const WorkspaceIllustration = () => {
  return (
    <div className="relative w-full max-w-md aspect-square flex items-center justify-center">
      {/* Background glow & effects */}
      <div className="absolute inset-0 bg-gradient-to-tr from-ai-blue/20 via-transparent to-ai-purple/20 rounded-full blur-3xl animate-pulse [animation-duration:4s]" />
      
      {/* Central Monitor */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }}
        className="relative z-10 w-[85%] h-[75%] glass-card border border-ai-blue/30 rounded-2xl overflow-hidden shadow-[0_0_50px_rgba(0,240,255,0.15)] flex flex-col bg-[#050505]/80 backdrop-blur-xl"
      >
        {/* Browser Top Bar */}
        <div className="h-8 bg-white/5 border-b border-white/10 flex items-center px-4 gap-2">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-red-500/80 shadow-[0_0_10px_rgba(239,68,68,0.5)]" />
            <div className="w-3 h-3 rounded-full bg-yellow-500/80 shadow-[0_0_10px_rgba(234,179,8,0.5)]" />
            <div className="w-3 h-3 rounded-full bg-green-500/80 shadow-[0_0_10px_rgba(34,197,94,0.5)]" />
          </div>
          <div className="mx-auto px-4 py-0.5 rounded-full bg-white/5 border border-white/10 text-[10px] text-slate-400 font-mono tracking-wider flex items-center gap-2">
            <Lock size={10} className="text-ai-blue" />
            ai-workspace.dev
          </div>
        </div>

        {/* Dashboard Content */}
        <div className="flex-1 p-4 flex gap-4 h-full relative overflow-hidden">
          {/* Left Sidebar - Code Editor */}
          <div className="w-[60%] flex flex-col gap-3">
            <div className="flex items-center gap-2 text-ai-blue text-xs font-mono mb-1">
              <Code2 size={14} /> main.py
            </div>
            <div className="flex-1 bg-black/40 rounded-lg border border-white/5 p-3 font-mono text-[10px] sm:text-xs leading-relaxed text-slate-400 relative overflow-hidden">
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.5, duration: 1 }}
              >
                <span className="text-pink-500">import</span> tensorflow <span className="text-pink-500">as</span> tf<br/>
                <span className="text-pink-500">import</span> numpy <span className="text-pink-500">as</span> np<br/>
                <br/>
                <span className="text-ai-blue">class</span> <span className="text-yellow-300">NeuralNet</span>(tf.keras.Model):<br/>
                &nbsp;&nbsp;<span className="text-pink-500">def</span> <span className="text-blue-400">__init__</span>(self):<br/>
                &nbsp;&nbsp;&nbsp;&nbsp;super().<span className="text-blue-400">__init__</span>()<br/>
                &nbsp;&nbsp;&nbsp;&nbsp;self.dense1 = tf.keras.layers.Dense(<span className="text-purple-400">128</span>)<br/>
                &nbsp;&nbsp;&nbsp;&nbsp;self.dense2 = tf.keras.layers.Dense(<span className="text-purple-400">64</span>)<br/>
                <br/>
                &nbsp;&nbsp;@tf.function<br/>
                &nbsp;&nbsp;<span className="text-pink-500">def</span> <span className="text-blue-400">call</span>(self, inputs):<br/>
                &nbsp;&nbsp;&nbsp;&nbsp;x = self.dense1(inputs)<br/>
                &nbsp;&nbsp;&nbsp;&nbsp;<span className="text-pink-500">return</span> self.dense2(x)
              </motion.div>
              {/* Animated cursor */}
              <motion.div 
                animate={{ opacity: [1, 0] }}
                transition={{ repeat: Infinity, duration: 0.8 }}
                className="w-2 h-3.5 sm:h-4 bg-ai-blue mt-1"
              />
            </div>
          </div>

          {/* Right Sidebar - Analytics & System */}
          <div className="w-[40%] flex flex-col gap-3">
            {/* System Status */}
            <div className="bg-ai-blue/5 border border-ai-blue/20 rounded-lg p-3">
              <div className="flex items-center justify-between mb-3">
                <span className="text-[10px] font-mono text-ai-blue flex items-center gap-1.5"><Cpu size={12}/> SYSTEM LOAD</span>
                <span className="text-[10px] text-ai-blue animate-pulse">LIVE</span>
              </div>
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between text-[9px] text-slate-400 mb-1 font-mono">
                    <span>CPU</span>
                    <span>84%</span>
                  </div>
                  <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: "0%" }}
                      animate={{ width: "84%" }}
                      transition={{ duration: 2, ease: "easeOut" }}
                      className="h-full bg-gradient-to-r from-ai-blue to-cyan-300"
                    />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-[9px] text-slate-400 mb-1 font-mono">
                    <span>MEM</span>
                    <span>62%</span>
                  </div>
                  <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: "0%" }}
                      animate={{ width: "62%" }}
                      transition={{ duration: 2, delay: 0.2, ease: "easeOut" }}
                      className="h-full bg-gradient-to-r from-ai-purple to-pink-500"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Neural Network Mini Widget */}
            <div className="flex-1 bg-ai-purple/5 border border-ai-purple/20 rounded-lg p-3 relative overflow-hidden flex flex-col justify-center items-center">
               <span className="absolute top-2 left-2 text-[10px] font-mono text-ai-purple flex items-center gap-1.5"><Network size={12}/> AI MODEL</span>
               <div className="flex items-center gap-4 mt-3">
                  <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 8, ease: "linear" }} className="relative">
                    <div className="w-10 h-10 rounded-full border-2 border-dashed border-ai-purple/50"></div>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-5 h-5 rounded-full bg-ai-purple shadow-[0_0_15px_rgba(138,43,226,0.8)]"></div>
                    </div>
                  </motion.div>
                  <div className="flex flex-col gap-1.5">
                    {[1,2,3].map(i => (
                      <motion.div 
                        key={i}
                        animate={{ width: [15, 35, 15] }}
                        transition={{ repeat: Infinity, duration: 1.5, delay: i * 0.2 }}
                        className="h-1.5 bg-ai-purple/60 rounded-full shadow-[0_0_10px_rgba(138,43,226,0.5)]"
                      />
                    ))}
                  </div>
               </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Floating Cards / Widgets */}
      <motion.div 
        animate={{ y: [-10, 10, -10] }}
        transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
        className="absolute -top-4 right-0 md:-right-4 z-20 glass-card p-3 flex items-center gap-3 border border-ai-blue/30 shadow-[0_0_20px_rgba(0,240,255,0.2)] bg-black/60 backdrop-blur-xl"
      >
        <div className="w-10 h-10 rounded-full bg-ai-blue/20 flex items-center justify-center text-ai-blue shadow-[0_0_15px_rgba(0,240,255,0.4)]">
          <Zap size={18} />
        </div>
        <div>
          <div className="text-[10px] text-slate-400 font-mono mb-0.5">LATENCY</div>
          <div className="text-sm font-bold text-white flex items-center gap-2">
            12ms <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse shadow-[0_0_8px_rgba(34,197,94,0.8)]"></span>
          </div>
        </div>
      </motion.div>

      <motion.div 
        animate={{ y: [10, -10, 10] }}
        transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
        className="absolute -bottom-8 left-0 md:-left-4 z-20 glass-card p-3 flex items-center gap-3 border border-ai-purple/30 shadow-[0_0_20px_rgba(138,43,226,0.2)] bg-black/60 backdrop-blur-xl"
      >
        <div className="w-10 h-10 rounded-full bg-ai-purple/20 flex items-center justify-center text-ai-purple shadow-[0_0_15px_rgba(138,43,226,0.4)]">
          <Database size={18} />
        </div>
        <div>
          <div className="text-[10px] text-slate-400 font-mono mb-0.5">DATA SYNC</div>
          <div className="text-sm font-bold text-white">99.9%</div>
        </div>
      </motion.div>
      
      <motion.div 
        animate={{ y: [-8, 8, -8] }}
        transition={{ repeat: Infinity, duration: 4.5, ease: "easeInOut", delay: 1 }}
        className="absolute top-1/3 -left-6 z-20 glass-card p-2 flex items-center gap-2 border border-pink-500/30 shadow-[0_0_20px_rgba(236,72,153,0.2)] bg-black/60 backdrop-blur-xl"
      >
        <div className="text-[10px] text-pink-400 font-mono flex items-center gap-1.5">
          <Activity size={14} className="animate-pulse" /> ACTIVE
        </div>
      </motion.div>

      {/* Background Particles/Nodes */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            animate={{ 
              y: [Math.random() * 30 - 15, Math.random() * -30 + 15],
              x: [Math.random() * 30 - 15, Math.random() * -30 + 15],
              opacity: [0.1, 0.6, 0.1]
            }}
            transition={{ 
              repeat: Infinity, 
              duration: Math.random() * 3 + 2, 
              ease: "linear" 
            }}
            className="absolute rounded-full"
            style={{
              width: Math.random() * 4 + 2 + 'px',
              height: Math.random() * 4 + 2 + 'px',
              top: Math.random() * 100 + '%',
              left: Math.random() * 100 + '%',
              backgroundColor: i % 3 === 0 ? 'var(--color-ai-blue)' : i % 3 === 1 ? 'var(--color-ai-purple)' : '#ec4899',
              boxShadow: `0 0 10px ${i % 3 === 0 ? 'rgba(0,240,255,0.8)' : i % 3 === 1 ? 'rgba(138,43,226,0.8)' : 'rgba(236,72,153,0.8)'}`
            }}
          />
        ))}
      </div>
    </div>
  );
};
