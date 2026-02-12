import React from 'react';
import { ArrowRight } from 'lucide-react';

const CTA: React.FC = () => {
  return (
    <section id="contact" className="py-24 bg-navy-900 relative overflow-hidden">
      {/* Abstract Backgrounds */}
      <div className="absolute inset-0 bg-gradient-to-r from-electric-600/20 to-softpurple-600/20" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-electric-500/10 blur-[120px] rounded-full" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <h2 className="text-4xl md:text-6xl font-heading font-extrabold text-white mb-6 leading-tight">
          Ready to Build Something <br/> That <span className="text-transparent bg-clip-text bg-gradient-to-r from-electric-400 to-softpurple-400">Works?</span>
        </h2>
        <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto">
          Let’s turn your idea into a high-performing digital product. Schedule your free consultation today.
        </p>
        
        <form className="max-w-md mx-auto mb-8 space-y-4 text-left">
            <div className='flex gap-4'>
                <input type="text" placeholder="Name" className="w-1/2 bg-navy-800/50 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-electric-500 transition-colors" />
                <input type="email" placeholder="Email" className="w-1/2 bg-navy-800/50 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-electric-500 transition-colors" />
            </div>
            <textarea placeholder="Tell us about your project..." rows={3} className="w-full bg-navy-800/50 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-electric-500 transition-colors"></textarea>
            <button className="w-full bg-electric-500 hover:bg-electric-400 text-white font-bold py-4 rounded-lg shadow-lg shadow-electric-500/30 transition-all flex items-center justify-center gap-2 group">
                Contact Us Now
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
        </form>

        <p className="text-sm text-gray-500">
            Or email us directly at <span className="text-electric-400">hello@ishutech.com</span>
        </p>
      </div>
    </section>
  );
};

export default CTA;