import { motion } from 'framer-motion';

export const Button = ({ children, variant = 'primary', className = '', ...props }) => {
  const baseStyles = "px-6 py-3 rounded-xl font-medium transition-all duration-300 flex items-center gap-2 relative overflow-hidden group";
  
  const variants = {
    primary: "bg-ai-blue text-ai-navy shadow-[0_0_20px_rgba(0,240,255,0.4)] hover:shadow-[0_0_30px_rgba(0,240,255,0.6)] hover:-translate-y-1",
    secondary: "bg-transparent text-ai-blue border border-ai-blue hover:bg-ai-blue/10 hover:-translate-y-1",
    outline: "glass-card text-white hover:border-ai-purple hover:shadow-[0_0_20px_rgba(138,43,226,0.3)] hover:-translate-y-1"
  };

  return (
    <motion.button 
      whileTap={{ scale: 0.95 }}
      className={`${baseStyles} ${variants[variant]} ${className}`}
      {...props}
    >
      <span className="relative z-10 flex items-center gap-2">{children}</span>
      {variant === 'primary' && (
        <span className="absolute inset-0 z-0 bg-gradient-to-r from-ai-blue via-white to-ai-blue opacity-0 group-hover:opacity-20 transition-opacity duration-300"></span>
      )}
    </motion.button>
  );
};
