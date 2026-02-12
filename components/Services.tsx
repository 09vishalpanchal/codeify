import React from 'react';
import { motion } from 'framer-motion';
import { SERVICES } from '../constants';

const Services: React.FC = () => {
  return (
    <section id="services" className="py-24 bg-navy-800 relative overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-softpurple-600/10 blur-[100px]" />
      <div className="absolute bottom-0 left-0 w-1/3 h-1/3 bg-electric-500/10 blur-[100px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-electric-400 font-bold uppercase tracking-wider text-sm mb-2">Our Expertise</h2>
          <h3 className="text-4xl md:text-5xl font-heading font-bold text-white mb-6">
            Everything You Need to <br/> Grow Online
          </h3>
          <p className="text-gray-400 text-lg">
            We combine creativity with technical precision to build digital assets that stand out and perform.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group p-8 rounded-2xl bg-navy-900/50 border border-white/5 backdrop-blur-sm hover:border-electric-500/30 transition-all duration-300 hover:-translate-y-2 relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-electric-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              
              <div className="relative z-10">
                <div className="w-14 h-14 rounded-xl bg-navy-800 border border-white/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg shadow-electric-500/5">
                  <service.icon className="w-7 h-7 text-electric-400" />
                </div>
                <h4 className="text-xl font-bold text-white mb-3 group-hover:text-electric-400 transition-colors">
                  {service.title}
                </h4>
                <p className="text-gray-400 leading-relaxed">
                  {service.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;