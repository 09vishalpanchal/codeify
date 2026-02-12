import React from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { PRICING_PLANS } from '../constants';

const Pricing: React.FC = () => {
  return (
    <section id="pricing" className="py-24 bg-navy-800 relative">
       {/* Background Glow */}
       <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-electric-500/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-electric-400 font-bold uppercase tracking-wider text-sm mb-2">Transparent Pricing</h2>
          <h3 className="text-4xl md:text-5xl font-heading font-bold text-white mb-6">
            Invest in Your Growth
          </h3>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Choose a plan that fits your business stage. No hidden fees, just clear value.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {PRICING_PLANS.map((plan, index) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`relative flex flex-col p-6 rounded-2xl border transition-all duration-300 hover:-translate-y-2 ${
                plan.isPopular 
                  ? 'bg-navy-900 border-electric-500 shadow-[0_0_30px_rgba(34,211,238,0.15)] z-10 scale-105' 
                  : 'bg-navy-900/50 border-white/5 hover:border-white/10'
              }`}
            >
              {plan.isPopular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-electric-500 to-softpurple-500 text-white text-xs font-bold px-4 py-1 rounded-full uppercase tracking-wide">
                  Most Popular
                </div>
              )}

              <div className="mb-6">
                <h4 className={`text-lg font-bold mb-2 ${plan.isPopular ? 'text-white' : 'text-gray-200'}`}>
                  {plan.title}
                </h4>
                <div className="flex items-baseline gap-1">
                  <span className="text-3xl font-bold text-white">${plan.price}</span>
                  <span className="text-gray-500 text-sm">/project</span>
                </div>
                <p className="text-sm text-gray-400 mt-4 leading-relaxed h-10">
                  {plan.description}
                </p>
              </div>

              <div className="flex-grow">
                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm text-gray-300">
                      <Check className={`w-4 h-4 mt-0.5 shrink-0 ${plan.isPopular ? 'text-electric-400' : 'text-gray-500'}`} />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href="#contact"
                className={`w-full py-3 rounded-lg text-sm font-bold text-center transition-all ${
                  plan.isPopular
                    ? 'bg-electric-500 hover:bg-electric-400 text-white shadow-lg shadow-electric-500/25'
                    : 'bg-white/5 hover:bg-white/10 text-white border border-white/10'
                }`}
              >
                Get Started
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;