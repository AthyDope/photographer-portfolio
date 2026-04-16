import React from 'react';
import HeroSection from './components/HeroSection';
import CategoryPreview from './components/CategoryPreview';
import MasonryGallery from './components/MasonryGallery';
import AboutPreview from './components/AboutPreview';

const HomePage = () => {
  return (
    <div className="w-full">
      <HeroSection />
      <CategoryPreview />
      <MasonryGallery />
      <AboutPreview />
    </div>
  );
};

export default HomePage;
