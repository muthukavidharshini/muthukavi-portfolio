import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SectionHeading } from '../ui/SectionHeading';
import { Briefcase, Building2, TrendingUp, BarChart3, Database, PieChart, X, ChevronLeft, ChevronRight, Code, MonitorSmartphone, GitBranch, LayoutTemplate } from 'lucide-react';

export const Internship = () => {
  const [selectedInternship, setSelectedInternship] = useState(null);
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    if (selectedInternship) {
      setCurrentSlide(0);
    }
  }, [selectedInternship]);

  const internshipsData = [
    {
      id: 1,
      company: "Infosys",
      role: "Data Analyst Intern",
      project: "StreamScope – Netflix Content Strategy Analyzer",
      duration: "2024",
      location: "Remote / Infosys Springboard",
      overview: "Spearheaded comprehensive exploratory data analysis on 8,000+ Netflix titles, uncovering actionable business insights regarding global content strategies, release trends, and regional distributions using advanced data visualization.",
      tech: ["Python", "Pandas", "NumPy", "Streamlit", "Power BI"],
      iconColor: "text-cyan-400",
      gradientStart: "from-yellow-400",
      gradientEnd: "to-cyan-400",
      bgGradient: "from-yellow-400/20 to-cyan-400/20",
      shadowGlow: "rgba(34,211,238,0.2)",
      coverImage: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1000&auto=format&fit=crop",
      modal: {
        stats: [
          { icon: <Database className="text-cyan-400" size={20} />, label: "Netflix Titles Analyzed", value: "8,245" },
          { icon: <TrendingUp className="text-yellow-400" size={20} />, label: "Trend Reports", value: "15+" },
          { icon: <BarChart3 className="text-pink-400" size={20} />, label: "Interactive Dashboards", value: "3" }
        ],
        points: [
          "Utilized Python, Pandas, and NumPy for robust data preprocessing, handling missing values, and feature engineering.",
          "Performed in-depth genre analysis and release trend forecasting to uncover global viewing patterns.",
          "Designed and deployed interactive, high-fidelity dashboards to present findings to stakeholders."
        ],
        slidesTitle: "Analytics Dashboard Showcase",
        slidesIcon: <PieChart size={20} />,
        slides: [
          { src: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200&auto=format&fit=crop", title: "Main Overview Dashboard", desc: "Comprehensive view of Netflix titles, movie vs TV show shares, and top 10 countries." },
          { src: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1200&auto=format&fit=crop", title: "Content Trends & Map Distribution", desc: "Detailed analysis of content added per year, duration by genre, and global geographic distribution." },
          { src: "https://images.unsplash.com/photo-1543286386-2e659306cd6c?q=80&w=1200&auto=format&fit=crop", title: "Advanced Genre & Rating Analytics", desc: "In-depth breakdown of ratings by region, country vs type comparisons, and categorical genre distribution." }
        ]
      }
    },
    {
      id: 2,
      company: "Nordia InfoTech",
      role: "Full Stack Development Intern",
      project: "Responsive Full Stack Web Applications",
      duration: "2026",
      location: "Coimbatore",
      overview: "Assisted in developing responsive web applications using modern frontend and backend technologies. Worked on creating user-friendly UI components and improving website responsiveness.",
      tech: ["HTML5", "CSS3", "JavaScript", "React.js", "Node.js Basics", "MongoDB", "GitHub"],
      iconColor: "text-purple-400",
      gradientStart: "from-pink-400",
      gradientEnd: "to-purple-400",
      bgGradient: "from-pink-400/20 to-purple-400/20",
      shadowGlow: "rgba(168,85,247,0.2)",
      coverImage: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1000&auto=format&fit=crop",
      modal: {
        stats: [
          { icon: <Code className="text-purple-400" size={20} />, label: "UI Components Built", value: "20+" },
          { icon: <MonitorSmartphone className="text-pink-400" size={20} />, label: "Responsive Pages", value: "100%" },
          { icon: <GitBranch className="text-blue-400" size={20} />, label: "Commits & Merges", value: "50+" }
        ],
        points: [
          "Contributed to frontend development using HTML, CSS, JavaScript, and React.js to build user-friendly interfaces.",
          "Supported backend integration and basic API handling for dynamic web applications using Node.js and MongoDB.",
          "Collaborated with the development team to debug issues and improve application performance.",
          "Gained practical exposure to full stack development workflows, version control, and deployment concepts."
        ],
        slidesTitle: "Full Stack Development Workflows & UI",
        slidesIcon: <LayoutTemplate size={20} />,
        slides: [
          { src: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1200&auto=format&fit=crop", title: "Modern Web Application UI", desc: "Developing highly responsive and interactive user interfaces using React.js and modern CSS frameworks." },
          { src: "https://images.unsplash.com/photo-1618477388954-7852f32655cb?q=80&w=1200&auto=format&fit=crop", title: "Backend Integration & APIs", desc: "Implementing basic API endpoints and handling dynamic data flows with Node.js and MongoDB." },
          { src: "https://images.unsplash.com/photo-1555099962-4199c345e5dd?q=80&w=1200&auto=format&fit=crop", title: "Version Control & Debugging", desc: "Collaborating via GitHub, resolving complex UI bugs, and streamlining the deployment workflow." }
        ]
      }
    },
    {
      id: 3,
      company: "Let's GameTech",
      role: "Software Development Intern",
      project: "Software Development & UI Implementation",
      duration: "1 Month — 2024",
      location: "Remote",
      overview: "Assisted in software development and UI implementation tasks, focusing on frontend web technologies and responsive interface design. Collaborated on improving user experience and application functionality.",
      tech: ["HTML", "CSS", "JavaScript", "React.js", "GitHub"],
      iconColor: "text-emerald-400",
      gradientStart: "from-emerald-400",
      gradientEnd: "to-teal-400",
      bgGradient: "from-emerald-400/20 to-teal-400/20",
      shadowGlow: "rgba(52,211,153,0.2)",
      coverImage: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=1000&auto=format&fit=crop",
      modal: {
        stats: [
          { icon: <Code className="text-emerald-400" size={20} />, label: "UI Components", value: "Multiple" },
          { icon: <MonitorSmartphone className="text-teal-400" size={20} />, label: "Responsive Pages", value: "100%" },
          { icon: <GitBranch className="text-green-400" size={20} />, label: "Workflow", value: "Agile" }
        ],
        points: [
          "Assisted in software development and UI implementation tasks.",
          "Worked on frontend web technologies and responsive interface design.",
          "Collaborated on improving user experience and application functionality.",
          "Learned practical software development workflow and debugging techniques.",
          "Gained exposure to real-time project collaboration and development practices."
        ],
        slidesTitle: "UI Implementation Workflows",
        slidesIcon: <LayoutTemplate size={20} />,
        slides: [
          { src: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1200&auto=format&fit=crop", title: "Frontend Web Technologies", desc: "Working with HTML, CSS, JavaScript, and React.js to build dynamic user interfaces." },
          { src: "https://images.unsplash.com/photo-1618477388954-7852f32655cb?q=80&w=1200&auto=format&fit=crop", title: "Responsive Interface Design", desc: "Ensuring applications are fully responsive and provide an optimal user experience across all devices." },
          { src: "https://images.unsplash.com/photo-1555099962-4199c345e5dd?q=80&w=1200&auto=format&fit=crop", title: "Collaboration & Debugging", desc: "Learning practical software development workflow, debugging techniques, and real-time collaboration using GitHub." }
        ]
      }
    }
  ];

  const nextSlide = () => {
    if(selectedInternship) {
      setCurrentSlide((prev) => (prev + 1) % selectedInternship.modal.slides.length);
    }
  };
  const prevSlide = () => {
    if(selectedInternship) {
      setCurrentSlide((prev) => (prev - 1 + selectedInternship.modal.slides.length) % selectedInternship.modal.slides.length);
    }
  };

  return (
    <section id="internship" className="py-24 relative z-10">
      <div className="container mx-auto px-6">
        <SectionHeading 
          title="Professional Experience" 
          subtitle="Real-world industry exposure and hands-on development."
          gradient="from-yellow-400 to-purple-400"
        />

        <div className="max-w-7xl mx-auto mt-12 grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {internshipsData.map((intern, index) => (
            <motion.div 
              key={intern.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              onClick={() => setSelectedInternship(intern)}
              className="glass-card h-full overflow-hidden relative glow-border bg-ai-black/80 hover:border-white/20 transition-all duration-300 flex flex-col group cursor-pointer"
              style={{ boxShadow: `0 0 0 rgba(0,0,0,0)` }}
              onMouseEnter={(e) => e.currentTarget.style.boxShadow = `0 0 30px ${intern.shadowGlow}`}
              onMouseLeave={(e) => e.currentTarget.style.boxShadow = `0 0 0 rgba(0,0,0,0)`}
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${intern.gradientStart}/5 ${intern.gradientEnd}/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none`} />
              
              {/* Top Image Banner */}
              <div className="w-full h-56 relative overflow-hidden shrink-0 border-b border-white/5 bg-ai-black/50">
                <img 
                  src={intern.coverImage} 
                  alt={`${intern.company} Preview`} 
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-in-out opacity-80 group-hover:opacity-100"
                />
                {/* Soft inset shadow overlay */}
                <div className="absolute inset-0 shadow-[inset_0_0_20px_rgba(0,0,0,0.5)] pointer-events-none" />
                
                {/* View Details Overlay (Only covers image) */}
                <div className="absolute inset-0 bg-ai-black/40 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 flex items-center justify-center transition-all duration-300 z-20">
                  <div className={`flex items-center gap-2 bg-gradient-to-r ${intern.gradientStart} ${intern.gradientEnd} text-ai-black px-6 py-3 rounded-full text-sm font-bold shadow-lg transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300`}>
                    <Briefcase size={18} /> View Experience
                  </div>
                </div>
              </div>

              <div className="p-8 flex flex-col flex-grow relative z-10 bg-ai-black/90">
                
                {/* Header Info */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                  <div>
                    <h3 className={`text-2xl font-bold text-white mb-1 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:${intern.gradientStart} group-hover:${intern.gradientEnd} transition-all`}>
                      {intern.company}
                    </h3>
                    <h4 className={`text-lg font-medium flex items-center gap-2`} style={{ color: 'var(--tw-gradient-from)' }}>
                      <Briefcase size={16} className={intern.iconColor} />
                      <span className="text-slate-300">{intern.role}</span>
                    </h4>
                    <p className="text-xs font-mono text-slate-500 mt-2">{intern.location} | {intern.duration}</p>
                  </div>
                  <div className={`w-14 h-14 shrink-0 rounded-2xl bg-gradient-to-br ${intern.bgGradient} border border-white/5 flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                    <Building2 size={28} className={intern.iconColor} />
                  </div>
                </div>

                {/* Description */}
                <h5 className="text-md font-bold text-slate-200 mb-2">
                  {intern.project}
                </h5>
                <p className="text-slate-400 text-sm leading-relaxed mb-6 flex-grow">
                  {intern.overview}
                </p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2 mt-auto pt-5 border-t border-white/5">
                  {intern.tech.slice(0, 5).map((tech, idx) => (
                    <span key={idx} className="text-xs font-mono px-3 py-1 rounded-full bg-white/5 text-slate-300 border border-white/5 shadow-sm">
                      {tech}
                    </span>
                  ))}
                  {intern.tech.length > 5 && (
                    <span className="text-xs font-mono px-3 py-1 rounded-full bg-white/5 text-slate-400 border border-white/5">
                      +{intern.tech.length - 5}
                    </span>
                  )}
                </div>
                
              </div>
            </motion.div>
          ))}

        </div>
      </div>

      {/* FULL DETAIL MODAL */}
      <AnimatePresence>
        {selectedInternship && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-12">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedInternship(null)}
              className="absolute inset-0 bg-ai-black/90 backdrop-blur-xl"
            />
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className={`relative w-full max-w-6xl max-h-full overflow-y-auto glass-card border border-white/10 rounded-2xl bg-ai-black/80 flex flex-col`}
              style={{ boxShadow: `0 0 50px ${selectedInternship.shadowGlow}` }}
            >
              {/* Modal Header */}
              <div className="sticky top-0 z-20 flex justify-between items-center p-6 border-b border-white/10 bg-ai-black/80 backdrop-blur-md">
                <div>
                  <h2 className="text-2xl md:text-3xl font-bold text-white flex items-center gap-3">
                    <Building2 className={selectedInternship.iconColor} /> {selectedInternship.company} Experience
                  </h2>
                  <p className="text-slate-300 font-medium mt-1">
                    {selectedInternship.role} | <span className="text-slate-400">{selectedInternship.duration}</span>
                  </p>
                </div>
                <button 
                  onClick={() => setSelectedInternship(null)}
                  className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/10 transition-all"
                >
                  <X size={24} />
                </button>
              </div>

              {/* Modal Body */}
              <div className="p-6 md:p-10 space-y-12">
                
                {/* Overview & Tech */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  <div className="lg:col-span-2 space-y-6">
                    <div>
                      <h4 className={`text-lg font-mono ${selectedInternship.iconColor} mb-4 tracking-wider uppercase`}>Overview & Work Experience</h4>
                      <p className="text-slate-300 leading-relaxed">
                        {selectedInternship.overview}
                      </p>
                    </div>
                    <ul className="space-y-4 pt-2">
                      {selectedInternship.modal.points.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-3 text-slate-300">
                          <span className={`mt-2 w-2 h-2 rounded-sm flex-shrink-0 bg-gradient-to-r ${selectedInternship.gradientStart} ${selectedInternship.gradientEnd}`} />
                          <span className="leading-relaxed">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="space-y-6">
                    <div className="glass-card p-6 bg-ai-black/40 border-white/5">
                      <h4 className="text-sm font-mono text-slate-400 mb-4 tracking-wider uppercase">Technologies Used</h4>
                      <div className="flex flex-wrap gap-2">
                        {selectedInternship.tech.map((tool, idx) => (
                          <span key={idx} className="px-3 py-1.5 rounded-md bg-white/5 border border-white/10 text-slate-300 text-sm font-medium">
                            {tool}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="glass-card p-6 bg-ai-black/40 border-white/5">
                      <h4 className="text-sm font-mono text-slate-400 mb-4 tracking-wider uppercase">Key Statistics</h4>
                      <div className="space-y-4">
                        {selectedInternship.modal.stats.map((stat, idx) => (
                          <div key={idx} className="flex items-center gap-3">
                            <div className="p-2.5 rounded-lg bg-white/5 border border-white/10">{stat.icon}</div>
                            <div>
                              <div className="text-lg font-bold text-white leading-tight">{stat.value}</div>
                              <div className="text-xs text-slate-400">{stat.label}</div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Dashboard / UI Image Slider */}
                <div>
                  <h4 className={`text-lg font-mono ${selectedInternship.iconColor} mb-6 tracking-wider uppercase flex items-center gap-2`}>
                    {selectedInternship.modal.slidesIcon} {selectedInternship.modal.slidesTitle}
                  </h4>
                  
                  <div className={`relative group rounded-2xl overflow-hidden glass-card border border-white/10 bg-ai-black`} style={{ boxShadow: `0 0 30px ${selectedInternship.shadowGlow}`}}>
                    <div className="aspect-[16/9] md:aspect-[21/9] w-full relative bg-ai-black">
                      <AnimatePresence mode="wait">
                          <motion.img
                            key={currentSlide}
                            src={selectedInternship.modal.slides[currentSlide].src}
                            initial={{ opacity: 0, scale: 1.02 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.5 }}
                            className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-700"
                            alt={selectedInternship.modal.slides[currentSlide].title}
                            onError={(e) => { e.target.src = `https://via.placeholder.com/1200x675/1e293b/38bdf8?text=Placeholder+Image` }}
                          />
                      </AnimatePresence>

                      {/* Slider Controls */}
                      <button 
                        onClick={prevSlide}
                        className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-ai-black/60 border border-white/10 flex items-center justify-center text-white hover:bg-white/10 transition-all opacity-0 group-hover:opacity-100 backdrop-blur-sm shadow-lg z-10"
                      >
                        <ChevronLeft size={24} />
                      </button>
                      <button 
                        onClick={nextSlide}
                        className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-ai-black/60 border border-white/10 flex items-center justify-center text-white hover:bg-white/10 transition-all opacity-0 group-hover:opacity-100 backdrop-blur-sm shadow-lg z-10"
                      >
                        <ChevronRight size={24} />
                      </button>

                      {/* Info Overlay */}
                      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-ai-black via-ai-black/80 to-transparent p-6 md:p-8 pt-24">
                        <motion.div
                          key={`text-${currentSlide}`}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.2 }}
                        >
                          <h5 className="text-xl md:text-2xl font-bold text-white mb-2 drop-shadow-md">{selectedInternship.modal.slides[currentSlide].title}</h5>
                          <p className="text-slate-300 text-sm md:text-base max-w-3xl drop-shadow-sm">{selectedInternship.modal.slides[currentSlide].desc}</p>
                        </motion.div>
                        
                        {/* Dots */}
                        <div className="flex gap-2 mt-6">
                          {selectedInternship.modal.slides.map((_, idx) => (
                            <button 
                              key={idx}
                              onClick={() => setCurrentSlide(idx)}
                              className={`h-2 rounded-full transition-all duration-300 ${currentSlide === idx ? `w-8 bg-white shadow-[0_0_10px_white]` : 'w-2 bg-white/20 hover:bg-white/50'}`}
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </section>
  );
};
