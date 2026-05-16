import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Award } from 'lucide-react';

const NetworkBackground = () => {
  const [nodes, setNodes] = useState([]);
  const [edges, setEdges] = useState([]);

  useEffect(() => {
    // Generate static nodes with animated target destinations
    const newNodes = Array.from({ length: 40 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      vx: (Math.random() - 0.5) * 20,
      vy: (Math.random() - 0.5) * 20,
    }));
    setNodes(newNodes);
    
    // Connect nodes that are close to each other
    const newEdges = [];
    for(let i=0; i<newNodes.length; i++) {
      for(let j=i+1; j<newNodes.length; j++) {
         if (Math.random() > 0.92) {
           newEdges.push({ source: i, target: j });
         }
      }
    }
    setEdges(newEdges);
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {/* Dark Cyberpunk Background */}
      <div className="absolute inset-0 bg-[#030712] bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-900/10 via-[#030712] to-[#030712]" />
      
      <svg className="absolute inset-0 w-full h-full opacity-40">
         {/* Animated Neon Connecting Lines */}
         {edges.map((edge, i) => {
            const source = nodes[edge.source];
            const target = nodes[edge.target];
            if(!source || !target) return null;
            return (
              <motion.line
                 key={i}
                 x1={`${source.x}%`} y1={`${source.y}%`}
                 x2={`${target.x}%`} y2={`${target.y}%`}
                 stroke="#06b6d4"
                 strokeWidth="1"
                 strokeOpacity="0.4"
                 animate={{
                   x1: [`${source.x}%`, `${source.x + source.vx}%`, `${source.x}%`],
                   y1: [`${source.y}%`, `${source.y + source.vy}%`, `${source.y}%`],
                   x2: [`${target.x}%`, `${target.x + target.vx}%`, `${target.x}%`],
                   y2: [`${target.y}%`, `${target.y + target.vy}%`, `${target.y}%`]
                 }}
                 transition={{ duration: 20 + Math.random() * 10, repeat: Infinity, ease: "easeInOut" }}
              />
            )
         })}
         
         {/* Cyan Glowing Nodes */}
         {nodes.map((node) => (
            <motion.circle
              key={node.id}
              r="2.5"
              fill="#06b6d4"
              className="drop-shadow-[0_0_8px_rgba(6,182,212,1)]"
              animate={{
                 cx: [`${node.x}%`, `${node.x + node.vx}%`, `${node.x}%`],
                 cy: [`${node.y}%`, `${node.y + node.vy}%`, `${node.y}%`],
              }}
              transition={{ duration: 20 + Math.random() * 10, repeat: Infinity, ease: "easeInOut" }}
            />
         ))}
      </svg>
    </div>
  );
};

export const Certifications = () => {
  const certifications = [
    { title: "Java Foundation Certification", issuer: "Infosys" },
    { title: "Programming in Java (Gold)", issuer: "NPTEL" },
    { title: "SQL (Basic)", issuer: "HackerRank" },
    { title: "SQL Intermediate", issuer: "HackerRank" },
    { title: "Cloud Computing Badges", issuer: "AWS" },
    { title: "Machine Learning Badges", issuer: "AWS" },
    { title: "Cyber Security Essentials", issuer: "NASSCOM" },
    { title: "Introduction to IoT", issuer: "Cisco" }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
    }
  };

  return (
    <section id="certifications" className="py-24 relative z-10 bg-[#030712] min-h-[80vh] flex flex-col justify-center overflow-hidden">
      <NetworkBackground />

      <div className="container mx-auto px-6 relative z-10 w-full max-w-[1400px]">
        
        {/* Left-Aligned Glowing Header */}
        <div className="mb-16 relative">
          <motion.h2 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl lg:text-[3.5rem] font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500 drop-shadow-[0_0_20px_rgba(34,211,238,0.5)] tracking-wide"
          >
            Certifications
          </motion.h2>
          
          <motion.div 
            initial={{ scaleX: 0, opacity: 0 }}
            whileInView={{ scaleX: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="h-[3px] w-24 bg-gradient-to-r from-cyan-400 to-purple-500 rounded-full shadow-[0_0_15px_rgba(34,211,238,0.8)] origin-left"
          />
        </div>

        {/* 3-Column Responsive Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8 md:gap-10 w-full"
        >
          {certifications.map((cert, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="group relative cursor-default"
            >
              {/* Horizontal Rectangular Glass Box */}
              <div 
                className="relative bg-[#060e1c]/80 backdrop-blur-xl border-[1px] border-cyan-500/40 p-5 md:p-6 rounded-[20px] flex items-center gap-5 transition-all duration-500 group-hover:-translate-y-2 h-[110px] md:h-[120px] z-10 overflow-hidden shadow-[0_0_15px_rgba(168,85,247,0.2)] group-hover:shadow-[0_0_30px_rgba(168,85,247,0.6)] group-hover:border-cyan-400 group-hover:bg-[#0a1428]/90"
              >
                {/* Inner Soft Glow Overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                {/* Left Side Circular Neon Icon */}
                <div className="w-12 h-12 md:w-14 md:h-14 shrink-0 rounded-full flex items-center justify-center border-[1.5px] border-cyan-400/60 bg-cyan-900/20 shadow-[0_0_15px_rgba(6,182,212,0.5)] group-hover:shadow-[0_0_25px_rgba(6,182,212,0.9)] transition-all duration-500 group-hover:bg-cyan-900/40 z-10">
                  <Award size={24} className="text-cyan-400 drop-shadow-[0_0_5px_rgba(6,182,212,1)]" />
                </div>
                
                {/* Title & Platform Alignment */}
                <div className="flex flex-col justify-center z-10">
                  <h3 className="text-lg md:text-xl font-bold text-white leading-tight mb-1 tracking-wide">
                    {cert.title}
                  </h3>
                  <div className="text-sm md:text-base font-medium text-slate-400">
                    {cert.issuer}
                  </div>
                </div>

                {/* Corner Accents for Tech Vibe */}
                <div className="absolute top-0 right-0 w-8 h-8 border-t border-r border-cyan-500/0 group-hover:border-cyan-400/50 rounded-tr-[20px] transition-all duration-500 pointer-events-none" />
                <div className="absolute bottom-0 left-0 w-8 h-8 border-b border-l border-cyan-500/0 group-hover:border-cyan-400/50 rounded-bl-[20px] transition-all duration-500 pointer-events-none" />

              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
