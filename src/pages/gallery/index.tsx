import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useGallery } from '../../features/gallery/hooks/useGallery';
import CategoryFilter from '../../features/gallery/components/CategoryFilter';
import ImageCard from '../../features/gallery/components/ImageCard';
import LightboxViewer from '../../features/gallery/components/LightboxViewer';

const GalleryPage = () => {
  const { 
    activeCategory, 
    setActiveCategory, 
    filteredImages, 
    lightboxIndex, 
    openLightbox, 
    closeLightbox, 
    showNext, 
    showPrev 
  } = useGallery();

  return (
    <div className="bg-brand-bg min-h-screen pt-40 pb-24 px-6 relative overflow-hidden">
      <div className="max-w-[90rem] mx-auto">
        
        {/* Opulent Header Section */}
        <div className="text-center mb-24 relative">
          <motion.div 
            initial={{ opacity: 0, scaleX: 0 }}
            animate={{ opacity: 1, scaleX: 1 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="flex items-center justify-center gap-8 mb-4 max-w-2xl mx-auto"
          >
            <div className="h-[1px] flex-1 bg-brand-accent/70 origin-right"></div>
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-6xl md:text-8xl font-serif text-brand-text shrink-0"
            >
              Gallery
            </motion.h1>
            <div className="h-[1px] flex-1 bg-brand-accent/70 origin-left"></div>
          </motion.div>
          
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="text-brand-subtext tracking-[0.3em] uppercase text-[10px] font-bold"
          >
            Capturing Moments, Crafting Memories
          </motion.p>
        </div>

        {/* Filters */}
        <CategoryFilter activeCategory={activeCategory} onSelect={setActiveCategory} />

        {/* Masonry Grid with Reordering Physics */}
        <motion.div layout className="columns-1 sm:columns-2 lg:columns-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredImages.map((image, index) => (
              <ImageCard 
                key={image.id} 
                image={image} 
                onClick={() => openLightbox(index)} 
              />
            ))}
          </AnimatePresence>
        </motion.div>

      </div>

      {/* Lightbox Overlay */}
      <LightboxViewer 
        images={filteredImages}
        currentIndex={lightboxIndex}
        onClose={closeLightbox}
        onNext={showNext}
        onPrev={showPrev}
      />
    </div>
  );
};

export default GalleryPage;
