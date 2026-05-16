import { motion } from 'framer-motion';
import { SectionHeading } from '../ui/SectionHeading';
import { GraduationCap, MapPin, Calendar, Award } from 'lucide-react';

// SVG Roadmap Path component
const RoadmapPath = () => (
  <svg className="absolute inset-0 w-full h-full pointer-events-none hidden lg:block" preserveAspectRatio="none" viewBox="0 0 1000 800">
    <motion.path
      initial={{ pathLength: 0, opacity: 0 }}
      whileInView={{ pathLength: 1, opacity: 0.3 }}
      viewport={{ once: true }}
      transition={{ duration: 2, ease: "easeInOut" }}
      d="M 100 100 C 500 100, 500 400, 900 400 C 1300 400, 500 700, 900 700"
      fill="none"
      stroke="url(#gradient)"
      strokeWidth="4"
      strokeDasharray="10 10"
    />
    <defs>
      <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#8A2BE2" />
        <stop offset="50%" stopColor="#00F0FF" />
        <stop offset="100%" stopColor="#EC4899" />
      </linearGradient>
    </defs>
  </svg>
);

export const Education = () => {

  const educationData = [
    {
      degree: "B.Tech Computer Science and Business Systems",
      institution: "V.S.B Engineering College, Karur",
      score: "CGPA: 8.55",
      period: "2023 – 2027",
      status: "Pursuing",
      color: "from-blue-400 to-cyan-400",
      align: "lg:ml-[10%]",
      details: {
        achievements: ["Active Coding Club Member", "AI Workshop Organizer", "Top 10% in cohort"],
        subjects: ["Data Structures & Algorithms", "DBMS", "Machine Learning", "Software Engineering", "Business Analytics"]
      }
    },
    {
      degree: "Higher Secondary Certificate (HSC)",
      institution: "Government Model Higher Secondary School, Tirupur",
      score: "82%",
      period: "2022 – 2023",
      status: "Completed",
      color: "from-purple-400 to-pink-400",
      align: "lg:ml-[50%]",
      details: {
        achievements: ["School Topper in Computer Science", "Science Exhibition Winner"],
        subjects: ["Computer Science", "Mathematics", "Physics", "Chemistry"]
      }
    },
    {
      degree: "Secondary School Leaving Certificate (SSLC)",
      institution: "Government Model Higher Secondary School, Tirupur",
      period: "2020 – 2021",
      status: "Completed",
      color: "from-yellow-400 to-orange-400",
      align: "lg:ml-[20%]",
      details: {
        achievements: ["Distinction in Science and Math", "Debate Team Captain"],
        subjects: ["Mathematics", "Science", "English", "Social Science"]
      }
    }
  ];

  return (
    <section id="education" className="py-24 relative z-10 bg-ai-black/40 overflow-hidden">
      <div className="container mx-auto px-6">
        <SectionHeading 
          title="Academic Journey" 
          subtitle="My educational roadmap mapping out my foundational knowledge and growth."
          gradient="from-purple-500 to-pink-500"
        />

        <div className="relative mt-20 min-h-[600px] max-w-6xl mx-auto">
          <RoadmapPath />

          <div className="flex flex-col gap-16 relative z-10">
            {educationData.map((edu, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className={`w-full lg:w-[50%] ${edu.align} relative group`}
              >
                {/* Checkpoint Node (Hidden on Mobile, Visible on Desktop relative to path) */}
                <div className={`absolute -left-8 lg:-left-20 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-ai-black border-4 shadow-[0_0_20px_rgba(255,255,255,0.2)] flex items-center justify-center transition-all duration-300 group-hover:scale-125 z-20`} style={{ borderColor: 'var(--tw-gradient-from)' }}>
                  <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${edu.color}`} />
                </div>

                <div className="glass-card p-8 md:p-10 rounded-2xl hover:-translate-y-2 hover:shadow-[0_15px_30px_rgba(0,0,0,0.4)] transition-all duration-300 relative overflow-hidden border border-ai-glass-border hover:border-white/20">
                  <div className={`absolute inset-0 bg-gradient-to-br ${edu.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`} />
                  
                  <div className="flex justify-between items-start mb-6 relative z-10">
                    <div className={`p-3.5 rounded-xl bg-ai-black/60 border border-white/10 text-white group-hover:scale-110 transition-transform`}>
                      <GraduationCap size={28} />
                    </div>
                  </div>

                  <div className="flex flex-col gap-5 relative z-10">
                    <h3 className="text-2xl md:text-[1.75rem] font-bold text-white leading-tight">
                      {edu.degree}
                    </h3>
                    
                    <div className="flex flex-col gap-3.5 text-slate-300 text-sm md:text-base mt-2">
                      <div className="flex items-start gap-3">
                        <MapPin size={20} className="text-ai-blue shrink-0 mt-0.5" />
                        <span className="leading-snug">{edu.institution}</span>
                      </div>
                      
                      <div className="flex items-center gap-3">
                        <Calendar size={20} className="text-pink-400 shrink-0" />
                        <span className="font-medium tracking-wide">{edu.period}</span>
                      </div>
                      
                      {edu.score && (
                        <div className="flex items-center gap-3">
                          <Award size={20} className="text-yellow-400 shrink-0" />
                          <span className="font-bold text-white tracking-wide">{edu.score}</span>
                        </div>
                      )}
                    </div>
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
