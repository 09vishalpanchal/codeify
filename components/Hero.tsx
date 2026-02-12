import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, PlayCircle } from 'lucide-react';

interface HeroProps {
  onOpenContact: () => void;
}

const Hero: React.FC<HeroProps> = ({ onOpenContact }) => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Image & Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
            src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop" 
            alt="Digital Technology Background" 
            className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-navy-900/90 mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-b from-navy-900/50 via-navy-900/50 to-navy-900" />
      </div>

      {/* Abstract Effects on top of image */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-softpurple-600/20 rounded-full blur-[120px] mix-blend-screen" />
        <div className="absolute bottom-[-10%] left-[-5%] w-[600px] h-[600px] bg-electric-500/10 rounded-full blur-[120px] mix-blend-screen" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="flex flex-col items-center text-center">
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-8 backdrop-blur-sm shadow-xl"
          >
            <span className="w-2 h-2 rounded-full bg-electric-400 animate-pulse" />
            <span className="text-sm font-medium text-gray-300">Innovating for the Future</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-5xl md:text-7xl font-heading font-extrabold tracking-tight text-white mb-6 leading-tight drop-shadow-lg"
          >
            Building Smart Digital <br className="hidden md:block" />
            Solutions for <span className="text-transparent bg-clip-text bg-gradient-to-r from-electric-400 to-softpurple-500">Growing Businesses</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="max-w-2xl text-lg md:text-xl text-gray-300 mb-10 leading-relaxed drop-shadow-md"
          >
            Websites, SEO, and eCommerce solutions designed to drive results, not just traffic. We turn complexity into clarity.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
          >
            <button
              onClick={onOpenContact}
              className="px-8 py-4 rounded-full bg-electric-500 text-white font-bold text-lg hover:bg-electric-400 transition-all shadow-lg hover:shadow-electric-500/25 flex items-center justify-center gap-2 cursor-pointer"
            >
              Start Your Project
              <ArrowRight className="w-5 h-5" />
            </button>
            <a
              href="#projects"
              className="px-8 py-4 rounded-full bg-white/10 border border-white/10 text-white font-bold text-lg hover:bg-white/20 transition-all backdrop-blur-sm flex items-center justify-center gap-2"
            >
              View Our Work
              <PlayCircle className="w-5 h-5" />
            </a>
          </motion.div>
        </div>
      </div>

      {/* Decorative Grid */}
      <div className="absolute bottom-0 w-full h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none"></div>
    </section>
  );
};

export default Hero;