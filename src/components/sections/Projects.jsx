import { useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { SectionHeading } from '../ui/SectionHeading';
import { ExternalLink, FolderGit2, Code2, Plus } from 'lucide-react';
import { Button } from '../ui/Button';
import { ProjectModal } from '../ui/ProjectModal';

// 3D Tilt Card Component
const ProjectCard = ({ project, index, onClick }) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["7deg", "-7deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-7deg", "7deg"]);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    x.set(mouseX / width - 0.5);
    y.set(mouseY / height - 0.5);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.2 }}
      style={{ perspective: 1000 }}
      className="w-full cursor-pointer"
      onClick={onClick}
    >
      <motion.div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        className="w-full h-full relative group"
      >
        <div className="glass-card h-full overflow-hidden relative glow-border bg-ai-black/80 hover:border-orange-500/50 transition-colors flex flex-col">
          <div className="absolute inset-0 bg-gradient-to-br from-orange-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
          
          {/* Top Image Banner */}
          <div className="w-full h-56 relative overflow-hidden shrink-0 border-b border-white/5 bg-ai-black/50">
            <img 
              src={project.images && project.images[0] ? project.images[0].src : "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1000&auto=format&fit=crop"} 
              alt={project.title} 
              className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-in-out opacity-90 group-hover:opacity-100"
              onError={(e) => {
                e.target.src = "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1000&auto=format&fit=crop";
              }}
            />
            {/* Soft inset shadow overlay */}
            <div className="absolute inset-0 shadow-[inset_0_0_20px_rgba(0,0,0,0.5)] pointer-events-none" />
            
            {/* View Details Overlay (Only covers image) */}
            <div className="absolute inset-0 bg-ai-black/40 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 flex items-center justify-center transition-all duration-300 z-20">
              <div className="flex items-center gap-2 bg-gradient-to-r from-orange-500 to-purple-500 text-white px-5 py-2.5 rounded-full text-sm font-bold shadow-[0_0_20px_rgba(249,115,22,0.5)] transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                <Plus size={18} /> View Details
              </div>
            </div>
          </div>

          <div className="p-6 md:p-8 flex flex-col flex-grow relative z-10" style={{ transform: "translateZ(30px)" }}>
            
            {/* Top Section */}
            <div className="flex justify-between items-start mb-6">
              <div className="w-12 h-12 rounded-xl bg-ai-black border border-orange-500/30 flex items-center justify-center shadow-[0_0_15px_rgba(249,115,22,0.2)] group-hover:shadow-[0_0_20px_rgba(249,115,22,0.5)] transition-all">
                <Code2 className="text-orange-400" />
              </div>
            </div>

            {/* Content */}
            <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-orange-400 group-hover:to-purple-500 transition-all">
              {project.title}
            </h3>
            <p className="text-slate-400 leading-relaxed mb-6 flex-grow">
              {project.description}
            </p>

            {/* Tech Stack */}
            <div className="flex flex-wrap gap-2 mt-auto pt-4 border-t border-ai-glass-border">
              {project.tech.map((tech, idx) => (
                <span key={idx} className="text-xs font-mono px-3 py-1 rounded-full bg-orange-500/10 text-orange-400 border border-orange-500/20">
                  {tech}
                </span>
              ))}
            </div>
            
            </div>
          </div>
      </motion.div>
    </motion.div>
  );
};

export const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  const projectsData = [
    {
      title: "AI-Powered Fake News Detection System",
      description: "A machine learning and NLP-based project designed to predict and verify whether a news article is real or fake.",
      features: [
        "TF-IDF vectorization for text preprocessing",
        "Logistic Regression & Naive Bayes models",
        "Real-time verification interface"
      ],
      tech: ["Machine Learning", "NLP", "Python", "Scikit-Learn"],
      github: "#",
      live: "#",
      details: {
        problem: "The rapid spread of misinformation across digital platforms causes public panic and uninformed decisions. Existing automated systems lack context awareness and robust validation.",
        outcome: "Achieved 95% validation accuracy. The system processes articles in milliseconds, providing users with a reliable 'Real' or 'Fake' confidence score.",
        challenges: "Handling highly biased datasets and dealing with out-of-vocabulary words during live predictions. Tuned hyper-parameters heavily to reduce false positives.",
        workflow: [
          "Data Collection & Cleaning (Kaggle Dataset)",
          "Text Preprocessing (Stopwords, Lemmatization)",
          "Feature Extraction via TF-IDF Vectorization",
          "Model Training (Logistic Regression / Naive Bayes)",
          "API Integration & Real-time Web Interface Prediction"
        ]
      },
      images: [
        { src: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1000&auto=format&fit=crop", alt: "AI news verification dashboard" },
        { src: "https://images.unsplash.com/photo-1504711434969-e33886168f5c?q=80&w=1000&auto=format&fit=crop", alt: "fake vs real prediction UI" },
        { src: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=1000&auto=format&fit=crop", alt: "NLP analytics screen" }
      ]
    },
    {
      title: "AI-Powered Flashcard & Quiz Generator",
      description: "An intelligent educational platform that automatically generates flashcards and quizzes from uploaded content to enhance adaptive learning.",
      features: [
        "Automated flashcard generation",
        "Multiple question formats (MCQs, True/False, Fill in the blanks)",
        "Gamification dashboard for tracking progress"
      ],
      tech: ["Python", "Flask", "React", "MongoDB"],
      github: "#",
      live: "#",
      details: {
        problem: "Students spend too much time manually creating study materials. There is a lack of free tools that convert long text directly into adaptive learning quizzes.",
        outcome: "Reduced study material preparation time by 80%. Implemented a gamified dashboard that improved user retention and test scores in pilot testing.",
        challenges: "Extracting meaningful context from unstructured PDFs and ensuring the generated distractors (wrong answers for MCQs) were challenging enough.",
        workflow: [
          "Document Upload & Text Extraction",
          "NLP Keyword & Entity Recognition",
          "Automated Question & Distractor Generation via AI Models",
          "Database Storage in MongoDB",
          "React Frontend Rendering & Gamified Scoring"
        ]
      },
      images: [
        { src: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1000&auto=format&fit=crop", alt: "flashcard learning interface" },
        { src: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?q=80&w=1000&auto=format&fit=crop", alt: "quiz dashboard" },
        { src: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?q=80&w=1000&auto=format&fit=crop", alt: "educational AI app screen" }
      ]
    },
    {
      title: "Secure Banking Management System",
      description: "A robust banking application designed to handle secure account creation, transactions, and financial data tracking using OOP concepts.",
      features: [
        "Secure user authentication and authorization",
        "Deposit, withdrawal, and transfer operations",
        "Transaction history tracking with analytics"
      ],
      tech: ["Java", "MySQL", "OOP Concepts", "JDBC"],
      github: "#",
      live: "#",
      details: {
        problem: "Traditional banking systems face issues with concurrent transactions, data integrity, and complex user authorization flows.",
        outcome: "Created a highly reliable backend system. Integrated an analytics dashboard for tracking financial operations over time.",
        challenges: "Managing concurrent database transactions, ensuring ACID properties, and hashing passwords securely before DB insertion.",
        workflow: [
          "Secure Login & Role-based Authentication",
          "Account Balance Verification",
          "Transaction Processing & Logging",
          "Database State Update (MySQL)",
          "Financial Analytics Dashboard Rendering"
        ]
      },
      images: [
        { src: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?q=80&w=1000&auto=format&fit=crop", alt: "banking dashboard" },
        { src: "https://images.unsplash.com/photo-1616077168079-7e09a6a38b4d?q=80&w=1000&auto=format&fit=crop", alt: "transaction management UI" },
        { src: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?q=80&w=1000&auto=format&fit=crop", alt: "account analytics screen" }
      ]
    },
    {
      title: "AI Meeting Summarizer SaaS",
      description: "An intelligent platform that transcribes live meetings, extracts key points, and automatically generates action items using NLP.",
      features: [
        "Real-time audio transcription",
        "AI-powered meeting summaries & action items",
        "Keyword extraction and timeline analysis"
      ],
      tech: ["Python", "NLP", "React.js", "Flask", "MongoDB"],
      github: "#",
      live: "#",
      details: {
        problem: "Professionals lose hours manually taking notes and summarizing meeting outcomes, leading to missed action items and inefficiencies.",
        outcome: "Reduced post-meeting documentation time by 90%. Users receive a complete, categorized summary within seconds after the meeting ends.",
        challenges: "Handling background noise in audio streams, segmenting speakers accurately, and tuning the summarization model to avoid missing critical context.",
        workflow: [
          "Live Audio Stream Capture & Processing",
          "Speech-to-Text Transcription via API",
          "NLP Keyword & Entity Extraction",
          "AI Summarization & Action Item Generation",
          "Dashboard Rendering with Audio Waveforms"
        ]
      },
      images: [
        { src: "https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=1000&auto=format&fit=crop", alt: "meeting analytics UI" },
        { src: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=1000&auto=format&fit=crop", alt: "transcript dashboard" },
        { src: "https://images.unsplash.com/photo-1516321497487-e288fb19713f?q=80&w=1000&auto=format&fit=crop", alt: "AI summary interface" }
      ]
    }
  ];

  return (
    <section id="projects" className="py-24 relative z-10 bg-ai-black/30">
      <div className="container mx-auto px-6">
        <SectionHeading 
          title="Featured Projects" 
          subtitle="Innovative solutions built using AI, Machine Learning, and modern web technologies."
          gradient="from-orange-500 to-purple-500"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-6xl mx-auto mt-16">
          {projectsData.map((project, index) => (
            <ProjectCard 
              key={index} 
              project={project} 
              index={index} 
              onClick={() => setSelectedProject(project)} 
            />
          ))}
        </div>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex justify-center mt-16"
        >
          <Button variant="outline">
            <FolderGit2 size={20} className="mr-2" />
            View More on GitHub
          </Button>
        </motion.div>
      </div>

      <ProjectModal 
        project={selectedProject} 
        isOpen={!!selectedProject} 
        onClose={() => setSelectedProject(null)} 
      />
    </section>
  );
};
