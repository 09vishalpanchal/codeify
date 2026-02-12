import React from 'react';
import { motion } from 'framer-motion';
import { FEATURES } from '../constants';

const WhyUs: React.FC = () => {
  return (
    <section id="why-us" className="py-24 bg-navy-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-16">
          <motion.div 
            className="lg:w-1/2"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
             <h2 className="text-electric-400 font-bold uppercase tracking-wider text-sm mb-2">Why Choose Ishu Technology</h2>
            <h3 className="text-4xl md:text-5xl font-heading font-bold text-white mb-6">
              The Partner Your <br/> Business Deserves
            </h3>
            <p className="text-gray-400 text-lg mb-8">
              There are thousands of agencies out there. Here is why forward-thinking companies choose to work with us.
            </p>
            <div className="relative rounded-2xl overflow-hidden h-80 w-full shadow-2xl border border-white/5">
                <img 
                    src="https://picsum.photos/id/48/800/600" 
                    alt="Team collaboration" 
                    className="w-full h-full object-cover opacity-70 hover:opacity-100 transition-opacity duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-900 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6">
                    <p className="text-white font-bold text-xl">"Success is in the details."</p>
                </div>
            </div>
          </motion.div>

          <div className="lg:w-1/2 space-y-6">
            {FEATURES.map((feature, index) => (
              <motion.div
                key={feature.id}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex gap-5 p-6 rounded-xl bg-navy-800/50 hover:bg-navy-800 border border-white/5 hover:border-softpurple-500/30 transition-all duration-300"
              >
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 rounded-full bg-softpurple-600/10 flex items-center justify-center text-softpurple-400">
                    <feature.icon className="w-6 h-6" />
                  </div>
                </div>
                <div>
                  <h4 className="text-lg font-bold text-white mb-2">{feature.title}</h4>
                  <p className="text-gray-400 text-sm leading-relaxed">{feature.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyUs;