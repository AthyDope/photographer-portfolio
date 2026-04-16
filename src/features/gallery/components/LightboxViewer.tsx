import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { GalleryImage } from '../data';

interface LightboxProps {
  images: GalleryImage[];
  currentIndex: number | null;
  onClose: () => void;
  onNext: () => void;
  onPrev: () => void;
}

const LightboxViewer: React.FC<LightboxProps> = ({ images, currentIndex, onClose, onNext, onPrev }) => {
  if (currentIndex === null) return null;

  const currentImage = images[currentIndex];

  return (
    <AnimatePresence>
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.4 }}
        className="fixed inset-0 z-[100] flex items-center justify-center bg-brand-bg/95 backdrop-blur-sm"
      >
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 md:top-8 md:right-8 text-brand-text/40 hover:text-brand-text transition-colors p-3 hover:bg-brand-accent/20 rounded-full group"
        >
          <X size={32} strokeWidth={1.2} className="transition-transform group-hover:rotate-90 duration-300" />
        </button>

        <button 
          onClick={(e) => { e.stopPropagation(); onPrev(); }}
          className="absolute left-2 md:left-10 text-brand-text/40 hover:text-brand-text hover:-translate-x-1 transition-all p-4 hover:bg-brand-accent/20 rounded-full"
        >
          <ChevronLeft size={44} strokeWidth={1.2} />
        </button>

        <motion.div 
          key={currentIndex}
          initial={{ opacity: 0, filter: "blur(10px)", scale: 0.95 }}
          animate={{ opacity: 1, filter: "blur(0px)", scale: 1 }}
          exit={{ opacity: 0, filter: "blur(10px)", scale: 0.95 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="max-w-[95vw] md:max-w-[85vw] max-h-[85vh] flex flex-col items-center"
        >
          <img 
            src={currentImage.url} 
            alt={currentImage.title}
            className="max-h-[75vh] w-auto object-contain rounded-xl shadow-[0_30px_60px_rgba(0,0,0,0.08)] bg-brand-secondary/50"
          />
          <div className="text-center mt-6 md:mt-8">
            <h3 className="text-brand-text text-2xl md:text-3xl font-serif tracking-wide mb-2">{currentImage.title}</h3>
            <p className="text-brand-subtext text-[10px] tracking-[0.3em] uppercase font-semibold">{currentImage.subtitle}</p>
          </div>
        </motion.div>

        <button 
          onClick={(e) => { e.stopPropagation(); onNext(); }}
          className="absolute right-2 md:right-10 text-brand-text/40 hover:text-brand-text hover:translate-x-1 transition-all p-4 hover:bg-brand-accent/20 rounded-full"
        >
          <ChevronRight size={44} strokeWidth={1.2} />
        </button>
      </motion.div>
    </AnimatePresence>
  );
};

export default LightboxViewer;
