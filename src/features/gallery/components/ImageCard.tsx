import React from 'react';
import { motion } from 'framer-motion';
import type { GalleryImage } from '../data';

interface ImageCardProps {
  image: GalleryImage;
  onClick: () => void;
}

const ImageCard: React.FC<ImageCardProps> = ({ image, onClick }) => {
  return (
    <motion.div 
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95, filter: "blur(5px)" }}
      transition={{ duration: 0.5, ease: "easeInOut" }}
      onClick={onClick}
      className="group relative mb-8 break-inside-avoid rounded-2xl overflow-hidden cursor-pointer shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:shadow-2xl transition-all duration-500 bg-brand-accent/10"
    >
      <img 
        src={image.url} 
        alt={image.title}
        loading="lazy"
        className="w-full object-cover transition-transform duration-[1s] ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:scale-[1.03] group-hover:blur-[2px]"
      />
      {/* Mobile-friendly permanent overlay gradient falling back to luxury hover on Desktop */}
      <div className="absolute inset-0 bg-gradient-to-t from-brand-bg/95 via-brand-bg/30 to-transparent lg:bg-brand-bg/60 opacity-100 lg:opacity-0 lg:group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-end lg:justify-center p-6 text-center pb-8 lg:pb-6">
        <h3 className="text-brand-text text-xl lg:text-2xl font-serif tracking-wide mb-1 lg:mb-2 opacity-100 lg:opacity-0 lg:group-hover:opacity-100 lg:-translate-y-4 lg:group-hover:translate-y-0 transition-all duration-500">
          {image.title}
        </h3>
        <p className="text-brand-text/80 lg:text-brand-text/60 text-[9px] uppercase tracking-[0.2em] font-bold opacity-100 lg:opacity-0 lg:group-hover:opacity-100 lg:translate-y-4 lg:group-hover:translate-y-0 transition-all duration-500 delay-75">
          {image.subtitle}
        </p>
        
        <span className="hidden lg:inline-block mt-6 px-6 py-3 border border-brand-text/20 rounded-full text-brand-text text-[9px] uppercase tracking-[0.2em] font-bold opacity-0 group-hover:opacity-100 scale-90 group-hover:scale-100 transition-all duration-500 delay-100 bg-white/40 shadow-sm backdrop-blur-md">
          Expand Image
        </span>
      </div>
    </motion.div>
  );
};

export default ImageCard;
