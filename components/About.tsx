import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Trophy, Users, Globe } from 'lucide-react';

const stats = [
  { label: 'Projects Completed', value: '150+', icon: Trophy },
  { label: 'Happy Clients', value: '98%', icon: Users },
  { label: 'Global Reach', value: '12+', icon: Globe },
];

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-navy-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-electric-400 font-bold uppercase tracking-wider text-sm mb-2">About Ishu Technology</h2>
            <h3 className="text-4xl md:text-5xl font-heading font-bold text-white mb-6">
              We Don't Just Write Code. <br/> We Solve Problems.
            </h3>
            <p className="text-gray-400 text-lg mb-6 leading-relaxed">
              At Ishu Technology, we believe that great digital products are born from a deep understanding of business goals. We aren't just a development agency; we are your strategic growth partner.
            </p>
            <p className="text-gray-400 text-lg mb-8 leading-relaxed">
              Founded on the principles of clarity, performance, and unwavering support, we cut through the noise to deliver solutions that actually work.
            </p>

            <ul className="space-y-4 mb-10">
              {['Result-Oriented Strategies', 'Transparent Development Process', 'Post-Launch Support & Scale'].map((item, idx) => (
                <li key={idx} className="flex items-center gap-3 text-gray-200">
                  <CheckCircle2 className="w-5 h-5 text-electric-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
             initial={{ opacity: 0, scale: 0.9 }}
             whileInView={{ opacity: 1, scale: 1 }}
             viewport={{ once: true }}
             transition={{ duration: 0.6 }}
             className="relative"
          >
             <div className="relative z-10 grid grid-cols-2 gap-4">
                <div className="space-y-4 translate-y-8">
                  <div className="bg-navy-800 p-6 rounded-2xl border border-white/5 shadow-2xl">
                     <div className="w-12 h-12 rounded-lg bg-softpurple-600/20 flex items-center justify-center text-softpurple-500 mb-4">
                        <Trophy className="w-6 h-6" />
                     </div>
                     <h4 className="text-3xl font-bold text-white">5+</h4>
                     <p className="text-gray-400 text-sm">Years of Excellence</p>
                  </div>
                  <div className="bg-navy-800 p-6 rounded-2xl border border-white/5 shadow-2xl">
                     <div className="w-12 h-12 rounded-lg bg-electric-500/20 flex items-center justify-center text-electric-400 mb-4">
                        <Users className="w-6 h-6" />
                     </div>
                     <h4 className="text-3xl font-bold text-white">50+</h4>
                     <p className="text-gray-400 text-sm">Active Retainers</p>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="bg-gradient-to-br from-electric-500 to-electric-600 p-6 rounded-2xl shadow-2xl text-navy-900">
                     <h4 className="text-3xl font-bold mb-1">150+</h4>
                     <p className="text-navy-900/80 text-sm font-semibold">Projects Delivered Successfully</p>
                  </div>
                  <div className="bg-navy-800 p-6 rounded-2xl border border-white/5 shadow-2xl">
                     <div className="w-12 h-12 rounded-lg bg-emerald-500/20 flex items-center justify-center text-emerald-400 mb-4">
                        <Globe className="w-6 h-6" />
                     </div>
                     <h4 className="text-3xl font-bold text-white">12+</h4>
                     <p className="text-gray-400 text-sm">Countries Served</p>
                  </div>
                </div>
             </div>
             {/* Decor bg */}
             <div className="absolute inset-0 bg-electric-500/5 blur-3xl -z-10 rounded-full transform scale-110" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;