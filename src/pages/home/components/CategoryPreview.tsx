import React from 'react';
import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';

const categories = [
  { id: 1, title: 'Weddings', img: '/images/hero.png' },
  { id: 2, title: 'Portraits', img: '/images/portrait.png' },
  { id: 3, title: 'Festivals', img: 'https://images.unsplash.com/photo-1542281286-9e0a16bb7366?auto=format&fit=crop&q=80&w=1000' },
  { id: 4, title: 'Nature', img: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&q=80&w=1000' }
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.15 }
  }
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 50 },
  show: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.8, ease: "easeOut" }
  }
};

const CategoryPreview = () => {
  return (
    <section className="py-32 px-6 max-w-[90rem] mx-auto overflow-hidden">
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="text-center mb-20"
      >
        <span className="uppercase tracking-[0.2em] text-xs font-medium text-brand-subtext mb-4 block">Collections</span>
        <h2 className="text-5xl font-serif text-brand-text mb-6">Portfolios</h2>
        <div className="w-16 h-[1px] bg-brand-accent mx-auto"></div>
      </motion.div>

      <motion.div 
        variants={containerVariants} 
        initial="hidden" 
        whileInView="show" 
        viewport={{ once: true, margin: "-50px" }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8"
      >
        {categories.map((category) => (
          <motion.div 
            variants={itemVariants}
            key={category.id} 
            className="group relative h-[380px] md:h-[500px] lg:h-[650px] rounded-2xl overflow-hidden cursor-pointer shadow-sm hover:shadow-[0_20px_40px_rgba(0,0,0,0.08)] transition-all duration-700 block bg-brand-secondary"
          >
            {/* Background Image scaling */}
            <img 
              src={category.img} 
              alt={category.title} 
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1.5s] ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:scale-110 opacity-90"
            />
            {/* Gradient Overlay moving up */}
            <div className="absolute inset-0 bg-gradient-to-t from-brand-text/90 via-brand-text/20 to-transparent opacity-80 lg:opacity-60 lg:group-hover:opacity-80 transition-opacity duration-500"></div>
            
            {/* Content Reveal */}
            <div className="absolute bottom-0 left-0 p-6 md:p-8 w-full transform translate-y-0 lg:translate-y-4 lg:group-hover:translate-y-0 transition-transform duration-500 ease-out">
              <span className="text-white/80 uppercase tracking-widest text-[9px] md:text-[10px] font-medium opacity-100 lg:opacity-0 lg:group-hover:opacity-100 transition-opacity duration-500 block mb-1 md:mb-2">View Gallery</span>
              <h3 className="text-2xl md:text-3xl font-serif text-white">{category.title}</h3>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default CategoryPreview;
