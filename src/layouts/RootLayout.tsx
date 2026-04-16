import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import CTASection from '../components/layout/CTASection';

const RootLayout = () => {
  return (
    <div className="min-h-screen flex flex-col bg-brand-bg text-brand-text font-sans">
      <Navbar />
      <main className="flex-grow">
        <Outlet />
      </main>
      <CTASection />
      <Footer />
    </div>
  );
};

export default RootLayout;
