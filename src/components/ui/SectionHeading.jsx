import { motion } from 'framer-motion';

export const SectionHeading = ({ title, subtitle, gradient = "from-ai-blue to-ai-purple" }) => {
  return (
    <div className="mb-20 relative flex flex-col items-center">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[250px] h-[80px] bg-gradient-to-r from-ai-blue to-ai-purple opacity-20 blur-[50px] rounded-full pointer-events-none" />
      
      {/* Title */}
      <motion.h2 
        initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
        whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className={`text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6 font-sans tracking-tight text-transparent bg-clip-text bg-gradient-to-r ${gradient} drop-shadow-[0_0_15px_rgba(255,255,255,0.1)] relative z-10 px-4 text-center leading-tight`}
      >
        {title}
      </motion.h2>

      {/* Subtitle */}
      {subtitle && (
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
          className="text-slate-300 text-lg md:text-xl max-w-3xl mx-auto text-center font-light leading-relaxed px-4"
        >
          {subtitle}
        </motion.p>
      )}

      {/* Animated Divider Line */}
      <div className="w-full max-w-md mx-auto mt-8 flex items-center justify-center gap-4 relative">
        <motion.div 
          initial={{ scaleX: 0, opacity: 0 }}
          whileInView={{ scaleX: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4, ease: "anticipate" }}
          className={`h-[2px] flex-1 bg-gradient-to-r from-transparent via-slate-600 to-transparent origin-center`}
        />
        <motion.div
          initial={{ scale: 0, opacity: 0, rotate: -180 }}
          whileInView={{ scale: 1, opacity: 1, rotate: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6, type: "spring", stiffness: 200 }}
          className="w-2.5 h-2.5 rounded-full bg-ai-blue shadow-[0_0_15px_rgba(0,240,255,0.8)]"
        />
        <motion.div 
          initial={{ scaleX: 0, opacity: 0 }}
          whileInView={{ scaleX: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4, ease: "anticipate" }}
          className={`h-[2px] flex-1 bg-gradient-to-r from-transparent via-slate-600 to-transparent origin-center`}
        />
      </div>
    </div>
  );
};
