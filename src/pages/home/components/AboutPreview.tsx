import React from 'react';
import { motion } from 'framer-motion';

const AboutPreview = () => {
  return (
    <section className="py-32 md:py-48 px-6 max-w-[85rem] mx-auto overflow-hidden">
      <div className="flex flex-col md:flex-row items-center gap-16 lg:gap-24">
        
        {/* Decorative Offset Image Panel */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="w-full md:w-[45%] relative"
        >
          {/* Faux parallax backdrop shadow */}
          <motion.div 
            initial={{ rotate: 0 }}
            whileInView={{ rotate: -3 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, ease: "backOut" }}
            className="absolute inset-0 bg-brand-secondary border border-brand-accent/50 rounded-[2rem] transform -translate-x-6 translate-y-8 -z-10"
          ></motion.div>
          
          <img 
            src="/images/profile.png" 
            alt="Atharva" 
            className="w-full h-auto aspect-[4/5] object-cover rounded-[2rem] shadow-[0_20px_40px_rgba(0,0,0,0.06)] scale-100 hover:scale-[1.01] transition-transform duration-500"
          />
        </motion.div>
        
        {/* Typographic Story Reveal */}
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
          className="w-full md:w-[55%] space-y-8 pl-0 md:pl-10"
        >
          <div>
            <span className="flex items-center gap-4 uppercase tracking-[0.2em] text-brand-subtext text-xs mb-6 font-bold">
              <div className="w-12 h-[1px] bg-brand-accent"></div>
              The Artist
            </span>
            <h2 className="text-5xl md:text-6xl lg:text-7xl font-serif text-brand-text leading-[1.1] mb-8">
              Capturing life's <br/><span className="italic text-brand-subtext">authentic</span> truth.
            </h2>
          </div>
          
          <p className="text-lg text-brand-subtext font-light leading-relaxed max-w-xl">
            A passionate photographer with a deep love for capturing the raw, authentic beauty of life. 
            From intimate weddings to candid portraits, I strive to create timeless images that tell your unique story.
          </p>
          
          <div className="pt-8">
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-10 py-4 border border-brand-text/30 text-brand-text rounded-full hover:bg-brand-text hover:text-brand-bg transition-colors duration-300 uppercase tracking-[0.2em] text-[11px] font-bold"
            >
              Meet Atharva
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutPreview;
