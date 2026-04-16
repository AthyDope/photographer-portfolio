import React from 'react';
import { Link } from 'react-router-dom';
import { Mail } from 'lucide-react';

const InstagramIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
  </svg>
);

const FacebookIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
  </svg>
);

const Footer = () => {
  return (
    <footer className="relative bg-brand-bg pt-24 pb-8 border-t border-brand-accent/20 overflow-hidden">
      {/* Decorative large background text watermark */}
      <div className="absolute top-12 left-1/2 -translate-x-1/2 text-[18vw] font-serif font-bold text-brand-secondary whitespace-nowrap pointer-events-none select-none -z-10 leading-none">
        ATHARVA
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10 block">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 lg:gap-24 mb-20 bg-brand-bg/50 backdrop-blur-sm p-4 rounded-3xl">
          
          <div className="md:col-span-2 space-y-6">
            <Link to="/" className="inline-block group">
              <span className="text-4xl font-serif text-brand-text block transition-transform group-hover:translate-x-1 duration-300">Atharva</span>
              <span className="text-xs uppercase tracking-[0.35em] text-brand-subtext pl-1 block mt-2 group-hover:text-brand-text transition-colors duration-300">Photography</span>
            </Link>
            <p className="text-brand-subtext font-light leading-relaxed max-w-md text-base">
              Capturing life's most poetic, authentic, and fleeting moments. Based in Pune, available worldwide for destination weddings and editorial projects.
            </p>
            <div className="flex space-x-4 pt-4">
              <a href="#" className="w-12 h-12 rounded-full border border-brand-accent flex items-center justify-center text-brand-text hover:bg-brand-accent transition-all duration-300 hover:-translate-y-1 shadow-sm">
                <InstagramIcon size={18} />
              </a>
              <a href="#" className="w-12 h-12 rounded-full border border-brand-accent flex items-center justify-center text-brand-text hover:bg-brand-accent transition-all duration-300 hover:-translate-y-1 shadow-sm">
                <FacebookIcon size={18} />
              </a>
            </div>
          </div>

          <div className="space-y-6">
            <h4 className="text-xs uppercase tracking-[0.2em] font-bold text-brand-text border-b border-brand-accent/50 pb-4 inline-block w-full">Explore</h4>
            <div className="flex flex-col space-y-5 text-brand-subtext font-light">
              <Link to="/" className="hover:text-brand-text hover:translate-x-2 transition-transform duration-300 w-max text-sm">Home</Link>
              <Link to="/gallery" className="hover:text-brand-text hover:translate-x-2 transition-transform duration-300 w-max text-sm">Portfolio</Link>
              <Link to="/about" className="hover:text-brand-text hover:translate-x-2 transition-transform duration-300 w-max text-sm">The Artist</Link>
              <Link to="/contact" className="hover:text-brand-text hover:translate-x-2 transition-transform duration-300 w-max text-sm">Inquire</Link>
            </div>
          </div>

          <div className="space-y-6">
            <h4 className="text-xs uppercase tracking-[0.2em] font-bold text-brand-text border-b border-brand-accent/50 pb-4 inline-block w-full">Connect</h4>
            <div className="flex flex-col space-y-5 text-brand-subtext font-light text-sm">
              <a href="mailto:hello@atharva.com" className="hover:text-brand-text transition-colors flex items-center gap-3">
                <Mail size={16} /> hello@atharva.com
              </a>
              <p className="flex items-center gap-3">
                +91 98765 43210
              </p>
              <p className="pt-2">
                Pune, Maharashtra<br/>
                India
              </p>
            </div>
          </div>

        </div>

        {/* Legal Base */}
        <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-brand-accent/30 text-xs text-brand-subtext tracking-wide font-light">
          <p>© {new Date().getFullYear()} Atharva Photography. All Rights Reserved. Designed, developed and managed by Atharva Chaphe</p>
          <div className="flex space-x-8 mt-4 md:mt-0">
            <a href="#" className="hover:text-brand-text transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-brand-text transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
