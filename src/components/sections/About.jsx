import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { SectionHeading } from '../ui/SectionHeading';
import { Target, Brain, Code, Lightbulb } from 'lucide-react';
import { WorkspaceIllustration } from '../ui/WorkspaceIllustration';

const AdvancedParticles = () => {
  const [nodes, setNodes] = useState([]);
  const [edges, setEdges] = useState([]);

  useEffect(() => {
    // Generate random floating particles for the neural network effect
    const newNodes = Array.from({ length: 45 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      vx: (Math.random() - 0.5) * 10,
      vy: (Math.random() - 0.5) * 10,
      size: Math.random() * 3 + 1,
      color: Math.random() > 0.5 ? '#06b6d4' : '#8b5cf6', // cyan or purple
    }));
    setNodes(newNodes);
    
    // Connect nodes to form a neural network
    const newEdges = [];
    for(let i=0; i<newNodes.length; i++) {
      for(let j=i+1; j<newNodes.length; j++) {
         if (Math.random() > 0.94) {
           newEdges.push({ source: i, target: j });
         }
      }
    }
    setEdges(newEdges);
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-900/10 via-ai-black to-purple-900/10 opacity-60" />
      
      <svg className="absolute inset-0 w-full h-full opacity-30">
         {/* Animated Connections */}
         {edges.map((edge, i) => {
            const source = nodes[edge.source];
            const target = nodes[edge.target];
            if(!source || !target) return null;
            return (
              <motion.line
                 key={i}
                 x1={`${source.x}%`} y1={`${source.y}%`}
                 x2={`${target.x}%`} y2={`${target.y}%`}
                 stroke="url(#grad)"
                 strokeWidth="1.5"
                 strokeOpacity="0.3"
                 animate={{
                   x1: [`${source.x}%`, `${source.x + source.vx}%`, `${source.x}%`],
                   y1: [`${source.y}%`, `${source.y + source.vy}%`, `${source.y}%`],
                   x2: [`${target.x}%`, `${target.x + target.vx}%`, `${target.x}%`],
                   y2: [`${target.y}%`, `${target.y + target.vy}%`, `${target.y}%`]
                 }}
                 transition={{ duration: 15 + Math.random() * 10, repeat: Infinity, ease: "linear" }}
              />
            )
         })}
         
         <defs>
           <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
             <stop offset="0%" stopColor="#06b6d4" />
             <stop offset="100%" stopColor="#8b5cf6" />
           </linearGradient>
         </defs>

         {/* Glowing Dots */}
         {nodes.map((node) => (
            <motion.circle
              key={node.id}
              r={node.size}
              fill={node.color}
              className="drop-shadow-[0_0_8px_rgba(255,255,255,0.8)]"
              animate={{
                 cx: [`${node.x}%`, `${node.x + node.vx}%`, `${node.x}%`],
                 cy: [`${node.y}%`, `${node.y + node.vy}%`, `${node.y}%`],
                 opacity: [0.3, 1, 0.3]
              }}
              transition={{ 
                duration: 15 + Math.random() * 10, 
                repeat: Infinity, 
                ease: "linear",
                opacity: { duration: 3 + Math.random() * 3, repeat: Infinity, ease: "easeInOut" }
              }}
            />
         ))}
      </svg>
    </div>
  );
};

export const About = () => {
  const highlights = [
    {
      icon: <Target className="text-ai-blue" size={20} />,
      title: "AI & Machine Learning",
      description: "Deeply interested in Machine Learning, Neural Networks, and how data analytics can drive intelligent decision-making.",
      img: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=200&auto=format&fit=crop"
    },
    {
      icon: <Code className="text-ai-purple" size={20} />,
      title: "Web Development",
      description: "Strong foundation in full-stack development, algorithms, and writing clean, scalable, and efficient code.",
      img: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=200&auto=format&fit=crop"
    },
    {
      icon: <Brain className="text-ai-blue" size={20} />,
      title: "Data Analytics",
      description: "Extracting actionable insights from complex datasets to solve real-world business problems.",
      img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=200&auto=format&fit=crop"
    },
    {
      icon: <Lightbulb className="text-ai-purple" size={20} />,
      title: "Continuous Learning",
      description: "Always exploring new technologies and methodologies to stay at the forefront of the rapidly evolving tech landscape.",
      img: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=200&auto=format&fit=crop"
    }
  ];

  return (
    <section id="about" className="py-24 relative z-10 overflow-hidden">
      
      {/* Advanced AI Particle Background */}
      <AdvancedParticles />

      <div className="container mx-auto px-6 relative z-10">
        <SectionHeading 
          title="About Me" 
          subtitle="A glimpse into my professional journey and what drives me as a developer."
          gradient="from-cyan-400 to-blue-500"
        />

        <div className="flex flex-col lg:flex-row gap-12 items-center">
          
          {/* Content Side (LEFT) */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="w-full lg:w-[55%] order-2 lg:order-1"
          >
            <div className="glass-card p-8 md:p-10 glow-border relative bg-ai-black/80 backdrop-blur-xl border border-white/10">
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-purple-500/5 opacity-50 rounded-2xl pointer-events-none" />
              
              <h3 className="text-2xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500 relative z-10">
                Professional Summary
              </h3>
              <p className="text-slate-300 mb-8 leading-relaxed text-lg relative z-10">
                I am a dedicated and enthusiastic B.Tech CSBS student at V.S.B Engineering College. 
                My academic journey and personal projects have equipped me with a robust understanding of both 
                theoretical computer science and practical software engineering. I am particularly fascinated by the 
                intersection of artificial intelligence and web development, striving to build applications that are 
                not only functional but intelligent and user-centric.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 relative z-10">
                {highlights.map((item, index) => (
                  <motion.div 
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 0.4 + (index * 0.1) }}
                    className="flex flex-col sm:flex-row items-center sm:items-start gap-4 p-4 rounded-xl bg-ai-black/50 border border-white/5 hover:border-cyan-500/50 hover:bg-white/5 hover:-translate-y-1 hover:shadow-[0_10px_20px_rgba(34,211,238,0.15)] transition-all duration-300 group"
                  >
                    {/* Glowing Illustration Image */}
                    <div className="w-16 h-16 shrink-0 rounded-lg overflow-hidden border border-white/10 relative group-hover:border-cyan-400/50 transition-colors shadow-[0_0_10px_rgba(0,0,0,0.5)] group-hover:shadow-[0_0_20px_rgba(34,211,238,0.4)]">
                       <img 
                         src={item.img} 
                         alt={item.title} 
                         className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all duration-500" 
                       />
                       <div className="absolute inset-0 bg-gradient-to-tr from-ai-black/60 to-transparent pointer-events-none" />
                    </div>
                    
                    {/* Text Content */}
                    <div className="text-center sm:text-left">
                      <h4 className="text-white font-bold mb-1.5 flex items-center justify-center sm:justify-start gap-2">
                        {item.icon} {item.title}
                      </h4>
                      <p className="text-xs text-slate-400 leading-relaxed group-hover:text-slate-300 transition-colors">{item.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Animated Coding Workspace Side (RIGHT) */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="w-full lg:w-[45%] flex justify-center order-1 lg:order-2"
          >
            <WorkspaceIllustration />
          </motion.div>

        </div>
      </div>
    </section>
  );
};
