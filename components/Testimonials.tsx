import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react';
import { TESTIMONIALS } from '../constants';

const Testimonials: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => {
    setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const prev = () => {
    setCurrentIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  return (
    <section id="testimonials" className="py-24 bg-navy-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-electric-400 font-bold uppercase tracking-wider text-sm mb-2">Testimonials</h2>
          <h3 className="text-4xl md:text-5xl font-heading font-bold text-white">
            Trusted by Innovators
          </h3>
        </div>

        <div className="max-w-4xl mx-auto relative">
          <div className="absolute -top-10 -left-10 text-white/5">
             <Quote className="w-32 h-32" />
          </div>

          <div className="relative bg-navy-900 border border-white/5 rounded-3xl p-8 md:p-12 shadow-2xl">
            <AnimatePresence mode='wait'>
                <motion.div
                    key={currentIndex}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                    className="flex flex-col items-center text-center"
                >
                    <div className="flex gap-1 text-yellow-400 mb-6">
                        {[...Array(TESTIMONIALS[currentIndex].rating)].map((_, i) => (
                            <Star key={i} className="w-5 h-5 fill-current" />
                        ))}
                    </div>
                    <p className="text-xl md:text-2xl text-gray-200 font-medium italic mb-8 leading-relaxed">
                        "{TESTIMONIALS[currentIndex].content}"
                    </p>
                    <div>
                        <h4 className="text-lg font-bold text-white">{TESTIMONIALS[currentIndex].name}</h4>
                        <p className="text-electric-400 text-sm">{TESTIMONIALS[currentIndex].role}, {TESTIMONIALS[currentIndex].company}</p>
                    </div>
                </motion.div>
            </AnimatePresence>
            
            <div className="flex justify-center gap-4 mt-8">
                <button onClick={prev} className="p-2 rounded-full bg-navy-800 hover:bg-electric-500 hover:text-white text-gray-400 transition-colors border border-white/10">
                    <ChevronLeft className="w-6 h-6" />
                </button>
                <button onClick={next} className="p-2 rounded-full bg-navy-800 hover:bg-electric-500 hover:text-white text-gray-400 transition-colors border border-white/10">
                    <ChevronRight className="w-6 h-6" />
                </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;