import { useState, useMemo } from 'react';
import { mockGallery } from '../data';
import type { Category, GalleryImage } from '../data';

export const useGallery = () => {
  const [activeCategory, setActiveCategory] = useState<Category>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  // Filter images based on selected category
  const filteredImages = useMemo(() => {
    if (activeCategory === 'All') return mockGallery;
    return mockGallery.filter(img => img.category === activeCategory);
  }, [activeCategory]);

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
    // Lock body scroll
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
    // Restore body scroll
    document.body.style.overflow = 'auto';
  };

  const showNext = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex((prev) => (prev! + 1) % filteredImages.length);
  };

  const showPrev = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex((prev) => (prev! - 1 + filteredImages.length) % filteredImages.length);
  };

  return {
    activeCategory,
    setActiveCategory,
    filteredImages,
    lightboxIndex,
    openLightbox,
    closeLightbox,
    showNext,
    showPrev
  };
};
