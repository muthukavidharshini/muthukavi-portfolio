import { useState } from 'react';
import { motion } from 'framer-motion';
import { SectionHeading } from '../ui/SectionHeading';
import { Mail, MapPin, Phone, Send } from 'lucide-react';
import { Button } from '../ui/Button';

export const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    // Normally handle form submission here
    console.log("Form submitted:", formData);
    alert("Thanks for reaching out! This is a demo form.");
    setFormData({ name: '', email: '', message: '' });
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section id="contact" className="py-24 relative z-10">
      <div className="container mx-auto px-6">
        <SectionHeading 
          title="Get In Touch" 
          subtitle="Let's build something amazing together. Reach out for opportunities or just to say hi."
          gradient="from-white to-cyan-400"
        />

        <div className="max-w-5xl mx-auto mt-12 grid grid-cols-1 lg:grid-cols-2 gap-12">
          
          {/* Contact Info Side */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6 }}
            className="flex flex-col justify-center"
          >
            <h3 className="text-3xl font-bold text-white mb-6">Let's Connect</h3>
            <p className="text-slate-400 mb-10 text-lg leading-relaxed">
              I'm currently looking for new opportunities in software engineering, 
              AI/ML, and data analytics. Whether you have a question or just want 
              to say hi, I'll try my best to get back to you!
            </p>

            <div className="space-y-6 mb-12">
              {[
                { icon: <Mail className="text-ai-blue" size={24} />, title: "Email", info: "muthukavidharshinimuthu@gmail.com", link: "mailto:muthukavidharshinimuthu@gmail.com" },
                { icon: <Phone className="text-ai-purple" size={24} />, title: "Phone", info: "+91 90430 89722", link: "tel:+919043089722" },
                { icon: <MapPin className="text-ai-blue" size={24} />, title: "Location", info: "Tamil Nadu, India", link: "#" }
              ].map((item, idx) => (
                <a 
                  key={idx} 
                  href={item.link}
                  className="flex items-center gap-6 p-4 rounded-xl glass-card hover:-translate-y-1 hover:shadow-[0_0_20px_rgba(0,240,255,0.15)] transition-all duration-300 group"
                >
                  <div className="w-14 h-14 rounded-full bg-ai-black/50 border border-ai-glass-border flex items-center justify-center group-hover:border-ai-blue/50 transition-colors">
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="text-white font-medium mb-1">{item.title}</h4>
                    <p className="text-slate-400 group-hover:text-ai-blue transition-colors">{item.info}</p>
                  </div>
                </a>
              ))}
            </div>

            {/* Connect Hub */}
            <div>
              <h4 className="text-sm font-mono text-cyan-400 tracking-widest uppercase mb-6 flex items-center gap-4">
                <span className="w-8 h-[1px] bg-cyan-400/50"></span>
                Connect Hub
                <span className="w-8 h-[1px] bg-cyan-400/50"></span>
              </h4>
              <div className="flex flex-wrap gap-4">
                {[
                  { name: "LinkedIn", url: "https://linkedin.com", color: "from-blue-400 to-blue-600", shadow: "rgba(96,165,250,0.5)" },
                  { name: "GitHub", url: "https://github.com", color: "from-slate-400 to-slate-600", shadow: "rgba(148,163,184,0.5)" },
                  { name: "LeetCode", url: "https://leetcode.com", color: "from-yellow-400 to-orange-500", shadow: "rgba(250,204,21,0.5)" }
                ].map((social, idx) => (
                  <a
                    key={idx}
                    href={social.url}
                    target="_blank"
                    rel="noreferrer"
                    className="relative group overflow-hidden rounded-xl bg-ai-black border border-ai-glass-border px-6 py-3 flex items-center justify-center hover:-translate-y-1 transition-all duration-300"
                    style={{ boxShadow: `0 0 0 ${social.shadow}` }}
                    onMouseEnter={(e) => e.currentTarget.style.boxShadow = `0 10px 25px ${social.shadow}`}
                    onMouseLeave={(e) => e.currentTarget.style.boxShadow = `0 0 0 ${social.shadow}`}
                  >
                    {/* Animated Border Trail */}
                    <div className={`absolute inset-0 bg-gradient-to-r ${social.color} opacity-0 group-hover:opacity-20 transition-opacity duration-300`} />
                    <div className="absolute -inset-full group-hover:animate-[spin_3s_linear_infinite] opacity-0 group-hover:opacity-100 z-0">
                      <div className={`w-1/2 h-full bg-gradient-to-r ${social.color} blur-[20px]`} />
                    </div>
                    
                    <div className="relative z-10 flex items-center justify-center gap-3 bg-ai-black rounded-lg px-2 py-1 w-full h-full">
                      <span className="font-bold text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-slate-300 transition-all">
                        {social.name}
                      </span>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Contact Form Side */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="glass-card p-8 md:p-10 relative glow-border h-full">
              <div className="absolute inset-0 bg-gradient-to-br from-ai-blue/5 to-ai-purple/5 rounded-2xl -z-10" />
              
              <form onSubmit={handleSubmit} className="flex flex-col h-full space-y-6 relative z-10">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-medium text-slate-300 ml-1">Your Name</label>
                  <input 
                    type="text" 
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full bg-ai-black/50 border border-ai-glass-border rounded-xl px-4 py-3 text-white focus:outline-none focus:border-ai-blue focus:ring-1 focus:ring-ai-blue transition-all"
                    placeholder="John Doe"
                  />
                </div>
                
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-medium text-slate-300 ml-1">Your Email</label>
                  <input 
                    type="email" 
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full bg-ai-black/50 border border-ai-glass-border rounded-xl px-4 py-3 text-white focus:outline-none focus:border-ai-purple focus:ring-1 focus:ring-ai-purple transition-all"
                    placeholder="john@example.com"
                  />
                </div>
                
                <div className="space-y-2 flex-grow flex flex-col">
                  <label htmlFor="message" className="text-sm font-medium text-slate-300 ml-1">Message</label>
                  <textarea 
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows="5"
                    className="w-full bg-ai-black/50 border border-ai-glass-border rounded-xl px-4 py-3 text-white focus:outline-none focus:border-ai-blue focus:ring-1 focus:ring-ai-blue transition-all resize-none flex-grow"
                    placeholder="Hello, I'd like to talk about..."
                  ></textarea>
                </div>
                
                <Button variant="primary" type="submit" className="w-full justify-center py-4 text-lg">
                  <Send size={20} />
                  Send Message
                </Button>
              </form>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
