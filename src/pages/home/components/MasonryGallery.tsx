import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const galleryImages = [
  "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1502161254066-6c74afbf07aa?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1532712938310-34cb3982ef74?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1534008897995-27a23e859048?auto=format&fit=crop&q=80&w=800"
];

const MasonryGallery = () => {
  return (
    <section className="py-24 px-6 bg-brand-secondary/30 border-y border-brand-accent/20">
      <div className="max-w-7xl mx-auto">
        
        {/* Dynamic Header */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 space-y-6 md:space-y-0">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="uppercase tracking-[0.2em] text-xs font-medium text-brand-subtext mb-3 block">Selected Works</span>
            <h2 className="text-4xl md:text-5xl font-serif text-brand-text mb-4">Featured Captures</h2>
          </motion.div>
          
          <motion.button 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="hidden md:flex items-center gap-3 text-brand-text pb-2 border-b border-brand-text/30 hover:border-brand-text group uppercase tracking-widest text-[11px] font-bold transition-all"
          >
            Explore Full Gallery
            <ArrowRight size={14} className="group-hover:translate-x-1.5 transition-transform duration-300" />
          </motion.button>
        </div>

        {/* Staggered Masonry Grid Implementation */}
        <motion.div 
          initial="hidden" 
          whileInView="show" 
          viewport={{ once: true }}
          variants={{
            hidden: { opacity: 0 },
            show: { opacity: 1, transition: { staggerChildren: 0.1 } }
          }}
          className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6"
        >
          {galleryImages.map((src, index) => (
            <motion.div 
              key={index} 
              variants={{
                hidden: { opacity: 0, scale: 0.95, y: 30 },
                show: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } }
              }}
              whileHover={{ y: -5 }}
              className="break-inside-avoid relative group rounded-2xl overflow-hidden cursor-pointer shadow-sm hover:shadow-2xl transition-all duration-300 bg-brand-accent/20"
            >
              <img 
                src={src} 
                alt={`Featured ${index}`} 
                loading="lazy"
                className="w-full h-auto object-cover transition-transform duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:scale-105 group-hover:blur-[2px]"
              />
              {/* Opulent hover reveal state */}
              <div className="absolute inset-0 bg-gradient-to-t from-brand-text/70 to-transparent lg:bg-brand-bg/60 opacity-100 lg:opacity-0 lg:group-hover:opacity-100 transition-opacity duration-300 flex items-end lg:items-center justify-center p-6 pb-6">
                <span className="hidden lg:block px-6 py-3 border border-brand-text/50 rounded-full text-brand-text text-sm uppercase tracking-widest font-medium opacity-0 group-hover:opacity-100 -translate-y-4 group-hover:translate-y-0 transition-all duration-300 shadow-[0_0_20px_rgba(255,255,255,0.5)] bg-white/30 backdrop-blur-md">
                  View Project
                </span>
                <span className="lg:hidden text-brand-bg uppercase tracking-[0.2em] text-[9px] font-bold">
                  Tap to View
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>
        
        {/* Mobile View Button */}
        <div className="mt-16 text-center md:hidden">
          <button className="px-10 py-4 bg-brand-text text-brand-bg rounded-full shadow-lg uppercase tracking-widest text-[11px] font-bold w-full mx-auto max-w-[250px]">
            Explore Full Gallery
          </button>
        </div>

      </div>
    </section>
  );
};

export default MasonryGallery;
