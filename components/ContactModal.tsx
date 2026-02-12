import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowRight } from 'lucide-react';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const ContactModal: React.FC<ContactModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-navy-900/80 backdrop-blur-sm"
        />
        
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-lg bg-navy-800 border border-white/10 rounded-2xl shadow-2xl p-6 md:p-8 z-10 overflow-hidden"
        >
          {/* Close Button */}
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full hover:bg-white/5 text-gray-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="mb-6">
            <h3 className="text-2xl font-heading font-bold text-white mb-2">Get Your Free Quote</h3>
            <p className="text-gray-400 text-sm">Tell us about your project and we will get back to you within 24 hours.</p>
          </div>

          <form className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-gray-400 uppercase tracking-wide mb-1">Name</label>
              <input type="text" className="w-full bg-navy-900 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-electric-500 transition-colors" placeholder="John Doe" />
            </div>
            
            <div>
              <label className="block text-xs font-bold text-gray-400 uppercase tracking-wide mb-1">Email</label>
              <input type="email" className="w-full bg-navy-900 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-electric-500 transition-colors" placeholder="john@example.com" />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-400 uppercase tracking-wide mb-1">Interested In</label>
              <select className="w-full bg-navy-900 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-electric-500 transition-colors appearance-none">
                <option>Website Development ($10k)</option>
                <option>Website + SEO ($15k)</option>
                <option>eCommerce + SEO ($25k)</option>
                <option>SEO Only ($6k)</option>
                <option>Other / Custom</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-400 uppercase tracking-wide mb-1">Project Details</label>
              <textarea rows={3} className="w-full bg-navy-900 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-electric-500 transition-colors" placeholder="Describe your goals..."></textarea>
            </div>

            <button type="submit" className="w-full bg-electric-500 hover:bg-electric-400 text-white font-bold py-3.5 rounded-lg shadow-lg shadow-electric-500/25 transition-all flex items-center justify-center gap-2 mt-2 group">
              Submit Request
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default ContactModal;