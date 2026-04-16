import React from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const HeroSection = () => {
  return (
    <section className="relative h-screen w-full flex flex-col items-center justify-center overflow-hidden">
      {/* Background Parallax Setup using massive initial scale-in */}
      <motion.div 
        initial={{ scale: 1.15 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.8, ease: [0.25, 0.1, 0.25, 1] }}
        className="absolute inset-0 z-0"
      >
        <img 
          src="/images/hero.png" 
          alt="Wedding Couple"
          className="w-full h-full object-cover object-center"
        />
        {/* Luxury Vignette: Washes out the edges with the bright theme color while maintaining image center */}
        <div className="absolute inset-0 bg-brand-bg/20 bg-gradient-to-b from-brand-bg/60 via-transparent to-brand-bg"></div>
      </motion.div>

      {/* Foreground Content */}
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto flex flex-col items-center mt-12 mix-blend-multiply md:mix-blend-normal">
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.4 }}
          className="uppercase tracking-[0.5em] text-[10px] md:text-xs font-semibold text-brand-text mb-6 pl-2"
        >
          Fine Art & Editorial
        </motion.p>
        
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: "easeOut", delay: 0.6 }}
          className="text-6xl md:text-8xl lg:text-9xl font-serif text-brand-text mb-6 leading-none tracking-tight"
        >
          Atharva<br/>Photography
        </motion.h1>
        
        <motion.div
           initial={{ opacity: 0, width: 0 }}
           animate={{ opacity: 1, width: "60px" }}
           transition={{ duration: 1, delay: 1 }}
           className="h-[1px] bg-brand-accent mb-6"
        ></motion.div>

        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5, delay: 1.2 }}
          className="text-lg md:text-xl text-brand-text/80 mb-12 font-serif font-light tracking-wide italic"
        >
          Capturing Timeless Moments
        </motion.p>
        
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.4 }}
          className="px-12 py-4 bg-brand-text text-brand-bg font-medium uppercase tracking-[0.2em] text-[11px] rounded-full hover:bg-brand-accent hover:text-brand-text hover:shadow-[0_10px_40px_rgba(0,0,0,0.08)] hover:-translate-y-1 transition-all duration-500"
        >
          View Gallery
        </motion.button>
      </div>

      {/* Gentle Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center space-y-3"
      >
        <span className="uppercase tracking-[0.3em] text-[8px] text-brand-text font-bold opacity-60">Scroll</span>
        <motion.div
           animate={{ y: [0, 6, 0] }}
           transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }}
        >
          <ChevronDown size={24} className="text-brand-text opacity-50" strokeWidth={1} />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
