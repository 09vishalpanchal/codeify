import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PROJECTS } from '../constants';
import { ExternalLink, ChevronDown } from 'lucide-react';

const categories = ['All', 'Website', 'SEO', 'eCommerce'];

const Portfolio: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [visibleCount, setVisibleCount] = useState(9);

  const filteredProjects = activeCategory === 'All' 
    ? PROJECTS 
    : PROJECTS.filter(p => p.category === activeCategory);

  const visibleProjects = filteredProjects.slice(0, visibleCount);
  const hasMore = filteredProjects.length > visibleCount;

  const handleCategoryChange = (cat: string) => {
    setActiveCategory(cat);
    setVisibleCount(9); // Reset visible count when changing category
  };

  const loadMore = () => {
    setVisibleCount(prev => prev + 6);
  };

  return (
    <section id="projects" className="py-24 bg-navy-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <h2 className="text-electric-400 font-bold uppercase tracking-wider text-sm mb-2">Our Portfolio</h2>
            <h3 className="text-4xl md:text-5xl font-heading font-bold text-white">
              Featured Projects
            </h3>
          </div>
          
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => handleCategoryChange(cat)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  activeCategory === cat
                    ? 'bg-electric-500 text-white shadow-lg shadow-electric-500/25'
                    : 'bg-navy-800 text-gray-400 hover:bg-navy-700 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="group relative rounded-2xl overflow-hidden bg-navy-800 border border-white/5"
              >
                <div className="aspect-video w-full overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-navy-900/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <button className="px-6 py-2 bg-electric-500 text-white rounded-full font-bold flex items-center gap-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                        View Case Study <ExternalLink className="w-4 h-4"/>
                    </button>
                  </div>
                </div>
                
                <div className="p-6">
                  <span className="text-xs font-bold text-electric-400 uppercase tracking-wide mb-2 block">
                    {project.category}
                  </span>
                  <h4 className="text-xl font-bold text-white mb-2">{project.title}</h4>
                  <p className="text-gray-400 text-sm mb-4 line-clamp-2">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((t) => (
                        <span key={t} className="px-2 py-1 rounded-md bg-white/5 text-gray-300 text-xs">
                            {t}
                        </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {hasMore && (
          <div className="flex justify-center">
            <button
              onClick={loadMore}
              className="group flex items-center gap-2 px-8 py-3 rounded-full bg-navy-800 border border-white/10 text-white font-medium hover:bg-electric-500 hover:border-transparent transition-all duration-300"
            >
              Show More Projects
              <ChevronDown className="w-4 h-4 group-hover:translate-y-1 transition-transform" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default Portfolio;