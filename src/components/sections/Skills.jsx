import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SectionHeading } from '../ui/SectionHeading';
import { Database, Monitor, Server, BrainCircuit, Wrench, Code } from 'lucide-react';

export const Skills = () => {
  const [activeCategory, setActiveCategory] = useState(null);

  const categories = [
    {
      id: "frontend",
      title: "Frontend Development",
      description: "Building responsive and interactive user interfaces using modern web technologies with focus on clean design and smooth user experience.",
      icon: <Monitor size={24} />,
      color: "#06b6d4",
      skills: ["HTML5", "CSS3", "JavaScript", "React.js", "Tailwind CSS", "Responsive Web Design"]
    },
    {
      id: "backend",
      title: "Backend Development",
      description: "Developing basic server-side applications and APIs with focus on functionality, data handling, and application logic.",
      icon: <Server size={24} />,
      color: "#10b981",
      skills: ["Flask", "Node.js Basics", "REST API Basics"]
    },
    {
      id: "database",
      title: "Database Management",
      description: "Working with databases for storing, managing, and retrieving application data efficiently.",
      icon: <Database size={24} />,
      color: "#f59e0b",
      skills: ["MySQL", "MongoDB"]
    },
    {
      id: "ai",
      title: "AI & Data Analytics",
      description: "Exploring Machine Learning, NLP, and data analysis techniques to build intelligent and data-driven applications.",
      icon: <BrainCircuit size={24} />,
      color: "#ec4899",
      skills: ["Machine Learning Basics", "NLP Basics", "Pandas", "NumPy", "Data Visualization", "Power BI"]
    },
    {
      id: "tools",
      title: "Development Tools",
      description: "Using modern development tools for coding, version control, analytics, and project management.",
      icon: <Wrench size={24} />,
      color: "#3b82f6",
      skills: ["GitHub", "VS Code", "Databricks", "Postman"]
    }
  ];

  return (
    <section id="skills" className="py-24 relative z-10 overflow-hidden min-h-[90vh] flex flex-col justify-center bg-ai-black">
      {/* Subtle Background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-ai-purple/5 via-ai-black to-ai-black pointer-events-none z-0" />
      
      <div className="container mx-auto px-6 relative z-10">
        <SectionHeading 
          title="Tech Stack" 
          subtitle="A comprehensive overview of my technical expertise, tools, and technologies."
          gradient="from-cyan-400 to-purple-500"
        />

        <div className="mt-16 max-w-6xl mx-auto flex flex-col items-center relative">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full relative z-10">
            {categories.map((category, idx) => (
              <motion.div 
                key={category.id} 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.5 }}
                className="group relative"
              >
                {/* Subtle Glow effect behind card */}
                <div 
                  className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-500" 
                  style={{ backgroundColor: category.color }} 
                />
                
                {/* Card Container */}
                <div 
                  className="relative glass-card bg-ai-black/80 backdrop-blur-xl border border-white/5 p-8 rounded-2xl h-full flex flex-col transition-all duration-300 group-hover:-translate-y-2 group-hover:bg-ai-black/90"
                  style={{ boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)' }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = `${category.color}40`;
                    e.currentTarget.style.boxShadow = `0 8px 30px rgba(0, 0, 0, 0.2)`;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = 'rgba(255,255,255,0.05)';
                    e.currentTarget.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.1)';
                  }}
                >
                  
                  <div className="flex items-start gap-4 mb-5">
                    <div 
                      className="w-12 h-12 shrink-0 rounded-2xl bg-white/10 flex items-center justify-center border border-white/20 transition-all duration-300 group-hover:scale-105 shadow-inner"
                      style={{ color: category.color }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.borderColor = `${category.color}50`;
                        e.currentTarget.style.backgroundColor = `${category.color}20`;
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)';
                        e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.1)';
                      }}
                    >
                      <div className="relative z-10">{category.icon}</div>
                    </div>
                    <div className="flex flex-col pt-1 w-full">
                      <h3 className="text-2xl font-extrabold tracking-wider text-transparent bg-clip-text drop-shadow-[0_0_8px_rgba(255,255,255,0.2)] mb-2"
                          style={{ backgroundImage: `linear-gradient(to right, #ffffff, ${category.color})` }}
                      >
                        {category.title.toUpperCase()}
                      </h3>
                      <div className="h-0.5 w-16 rounded-full opacity-80" style={{ backgroundColor: category.color, boxShadow: `0 0 10px ${category.color}` }} />
                    </div>
                  </div>

                  <p className="text-sm text-slate-300 leading-relaxed mb-8 flex-grow mt-2">
                    {category.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mt-auto">
                    {category.skills.map((skill, skillIdx) => (
                      <span 
                        key={skillIdx}
                        className="px-3.5 py-1.5 text-[13px] font-semibold rounded-full bg-ai-black/60 border border-white/10 text-white/90 transition-all duration-300 hover:-translate-y-0.5 cursor-default shadow-sm backdrop-blur-md"
                        onMouseEnter={(e) => {
                          e.currentTarget.style.borderColor = `${category.color}80`;
                          e.currentTarget.style.color = '#fff';
                          e.currentTarget.style.backgroundColor = `${category.color}30`;
                          e.currentTarget.style.boxShadow = `0 0 10px ${category.color}40`;
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)';
                          e.currentTarget.style.color = 'rgba(255,255,255,0.9)';
                          e.currentTarget.style.backgroundColor = 'rgba(0,0,0,0.6)';
                          e.currentTarget.style.boxShadow = 'none';
                        }}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
