import React from 'react';
import { motion } from 'framer-motion';
import { CATEGORIES } from '../data';
import type { Category } from '../data';

interface FilterProps {
  activeCategory: Category;
  onSelect: (category: Category) => void;
}

const CategoryFilter: React.FC<FilterProps> = ({ activeCategory, onSelect }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
      className="flex flex-wrap items-center justify-center gap-3 md:gap-4 mb-20"
    >
      {CATEGORIES.map((category) => (
        <button
          key={category}
          onClick={() => onSelect(category)}
          className={`relative px-8 py-3 rounded-full text-[10px] sm:text-xs font-bold tracking-[0.2em] uppercase transition-all duration-300 ${
            activeCategory === category 
              ? 'text-brand-bg shadow-md' 
              : 'text-brand-subtext hover:text-brand-text hover:bg-brand-secondary/50'
          }`}
        >
          {activeCategory === category && (
             <motion.div 
               layoutId="active-pill-gallery"
               className="absolute inset-0 bg-brand-text rounded-full"
               initial={false}
               transition={{ type: "spring", stiffness: 350, damping: 30 }}
             ></motion.div>
          )}
          <span className="relative z-10">{category}</span>
        </button>
      ))}
    </motion.div>
  );
};

export default CategoryFilter;
