import { motion } from 'framer-motion';

export const SectionHeading = ({ title, subtitle, gradient = "from-ai-blue to-ai-purple" }) => {
  return (
    <div className="mb-16 text-center">
      <motion.h2 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className={`text-3xl md:text-5xl font-bold mb-4 font-sans tracking-tight text-transparent bg-clip-text bg-gradient-to-r ${gradient} glow-text inline-block pb-1`}
      >
        {title}
      </motion.h2>
      {subtitle && (
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-slate-400 text-lg max-w-2xl mx-auto"
        >
          {subtitle}
        </motion.p>
      )}
      <motion.div 
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, delay: 0.2 }}
        className={`w-24 h-1 bg-gradient-to-r ${gradient} mx-auto mt-6 rounded-full`}
      />
    </div>
  );
};
