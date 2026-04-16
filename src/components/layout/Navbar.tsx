import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { useScrollPosition } from '../../hooks/useScrollPosition';

const NAV_LINKS = [
  { name: 'Home', path: '/' },
  { name: 'Gallery', path: '/gallery' },
  { name: 'About', path: '/about' },
];

const Navbar = () => {
  const scrollY = useScrollPosition();
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const isScrolled = scrollY > 50;

  return (
    <>
      <nav 
        className={`fixed w-full z-50 transition-all duration-500 border-b ${
          isScrolled 
            ? 'bg-brand-bg/95 backdrop-blur-md border-brand-accent/30 py-4 shadow-[0_4px_30px_rgba(0,0,0,0.02)]' 
            : 'bg-transparent border-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-12 flex items-center justify-between">
          {/* Enhanced Premium Logo Area */}
          <Link to="/" className="flex flex-col relative z-50 group">
            <span className="text-2xl md:text-3xl font-serif font-medium tracking-wide text-brand-text leading-none block transition-transform duration-300 group-hover:-translate-y-0.5">
              Atharva
            </span>
            <span className="text-[9px] md:text-[11px] uppercase tracking-[0.35em] pl-1 text-brand-subtext mt-1.5 block transition-colors duration-300 group-hover:text-brand-text">
              Photography
            </span>
          </Link>
          
          {/* High-End Desktop Tracking Menu */}
          <div className="hidden md:flex items-center space-x-12 text-xs uppercase tracking-[0.15em] font-medium">
            {NAV_LINKS.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link 
                  key={link.name}
                  to={link.path} 
                  className={`relative px-2 py-2 transition-colors duration-300 ${isActive ? 'text-brand-text' : 'text-brand-subtext hover:text-brand-text'}`}
                >
                  {link.name}
                  {isActive && (
                    <motion.div 
                      layoutId="nav-indicator"
                      className="absolute bottom-0 left-0 right-0 h-[1px] bg-brand-text"
                      initial={false}
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    />
                  )}
                </Link>
              );
            })}
            
            <Link 
              to="/contact" 
              className={`px-8 py-3 rounded-full transition-all duration-500 shadow-sm flex items-center border ${
                isScrolled 
                  ? 'bg-brand-text text-brand-bg border-brand-text hover:bg-transparent hover:text-brand-text hover:shadow-md'
                  : 'bg-brand-accent/90 text-brand-text border-brand-accent hover:bg-brand-text hover:text-brand-bg hover:border-brand-text hover:shadow-lg'
              }`}
            >
              Contact
            </Link>
          </div>

          {/* Mobile Hamburger Handle */}
          <button 
            className="md:hidden relative z-50 text-brand-text p-2 -mr-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={28} strokeWidth={1.5} /> : <Menu size={28} strokeWidth={1.5} />}
          </button>
        </div>
      </nav>

      {/* Cinematic Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, backdropFilter: "blur(0px)" }}
            animate={{ opacity: 1, backdropFilter: "blur(16px)" }}
            exit={{ opacity: 0, backdropFilter: "blur(0px)" }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-40 bg-brand-bg/90 flex flex-col items-center justify-center space-y-10 px-6"
          >
            {NAV_LINKS.map((link, i) => (
              <motion.div
                key={link.name}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
              >
                <Link 
                  to={link.path} 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`text-4xl font-serif tracking-wide relative group ${location.pathname === link.path ? 'text-brand-text' : 'text-brand-subtext'}`}
                >
                  {link.name}
                  {location.pathname === link.path && (
                    <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-12 h-[1px] bg-brand-accent"></span>
                  )}
                </Link>
              </motion.div>
            ))}
            
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: NAV_LINKS.length * 0.1 }}
            >
              <Link 
                to="/contact" 
                onClick={() => setIsMobileMenuOpen(false)}
                className="mt-8 px-12 py-4 bg-brand-text text-brand-bg rounded-full uppercase tracking-widest text-sm font-medium inline-block shadow-lg"
              >
                Let's Talk
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
