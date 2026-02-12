import React from 'react';
import { motion } from 'framer-motion';
import { PROCESS_STEPS } from '../constants';

const Process: React.FC = () => {
  return (
    <section id="process" className="py-24 bg-navy-800 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="text-electric-400 font-bold uppercase tracking-wider text-sm mb-2">Our Process</h2>
          <h3 className="text-4xl md:text-5xl font-heading font-bold text-white mb-6">
            From Concept to Launch
          </h3>
          <p className="text-gray-400 max-w-2xl mx-auto">
             A streamlined workflow designed to minimize risk and maximize quality.
          </p>
        </div>

        <div className="relative">
          {/* Connecting Line (Desktop) */}
          <div className="hidden lg:block absolute top-1/2 left-0 w-full h-0.5 bg-white/10 -translate-y-1/2 z-0" />

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8">
            {PROCESS_STEPS.map((step, index) => (
              <motion.div
                key={step.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className="relative z-10 group"
              >
                <div className="bg-navy-900 border border-white/10 p-6 rounded-2xl h-full hover:-translate-y-2 transition-transform duration-300 shadow-xl group-hover:border-electric-500/50">
                  <div className="w-10 h-10 rounded-full bg-navy-800 border border-electric-500 text-electric-400 flex items-center justify-center font-bold text-lg mb-6 shadow-[0_0_15px_rgba(34,211,238,0.2)]">
                    {step.id}
                  </div>
                  <h4 className="text-lg font-bold text-white mb-3 group-hover:text-electric-400 transition-colors">
                    {step.title}
                  </h4>
                  <p className="text-sm text-gray-400 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Process;