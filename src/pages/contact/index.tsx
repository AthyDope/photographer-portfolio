import React from 'react';
import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';
import { MapPin, ArrowRight, Mail } from 'lucide-react';

const formVariants: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.15 } }
};

const inputVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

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

const ContactPage = () => {
  return (
    <div className="bg-brand-bg min-h-screen pt-40 pb-24 px-6 relative font-sans text-brand-text overflow-hidden">
      <div className="max-w-[75rem] mx-auto">
        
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
              Inquire
            </motion.h1>
            <div className="h-[1px] flex-1 bg-brand-accent/70 origin-left"></div>
          </motion.div>
          
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="text-brand-subtext tracking-[0.3em] uppercase text-[10px] font-bold"
          >
            Let's Document Your Story
          </motion.p>
        </div>

        {/* Two Column Layout */}
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 relative mb-24">
          
          {/* Left Column: Context & Imagery */}
          <motion.div 
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="w-full lg:w-[45%] space-y-12"
          >
            <div className="relative group rounded-[2rem] overflow-hidden shadow-[0_20px_40px_rgba(0,0,0,0.06)] bg-brand-accent/20 border border-white/50 backdrop-blur-sm">
               <img 
                 src="/images/hero.png" 
                 alt="Contact Image" 
                 className="w-full h-[450px] object-cover group-hover:scale-105 transition-transform duration-[1.5s] ease-[cubic-bezier(0.25,1,0.5,1)]" 
               />
               <div className="absolute inset-0 bg-gradient-to-t from-brand-text/30 to-transparent mix-blend-overlay"></div>
            </div>

            <div className="space-y-6 text-brand-text font-serif">
              <h3 className="text-4xl md:text-5xl text-brand-text mb-6">Hello.</h3>
              <p className="text-brand-subtext font-sans font-light tracking-wide text-base leading-relaxed max-w-md">
                I take on a limited number of weddings and portrait sessions each year to ensure every client receives the absolute highest level of attention, curation, and care.
              </p>
            </div>

            <div className="pt-6 space-y-6 font-sans">
              <a href="mailto:hello@atharva.com" className="flex items-center gap-4 text-brand-subtext hover:text-brand-text transition-colors group w-max">
                <span className="w-12 h-12 rounded-full border border-brand-accent flex items-center justify-center group-hover:bg-brand-accent group-hover:shadow-sm transition-all duration-300"><Mail size={18} strokeWidth={1.5} /></span>
                <span className="tracking-[0.2em] text-[10px] uppercase font-bold">hello@atharva.com</span>
              </a>
              <div className="flex items-center gap-4 text-brand-subtext hover:text-brand-text transition-colors group w-max">
                <span className="w-12 h-12 rounded-full border border-brand-accent flex items-center justify-center group-hover:bg-brand-accent group-hover:shadow-sm transition-all duration-300"><MapPin size={18} strokeWidth={1.5} /></span>
                <span className="tracking-[0.2em] text-[10px] uppercase font-bold">Pune, India (Available Worldwide)</span>
              </div>
              <div className="flex gap-4 pt-6">
                <a href="#" className="w-12 h-12 rounded-full border border-brand-accent flex items-center justify-center text-brand-subtext hover:bg-brand-accent hover:text-brand-text transition-all duration-300 shadow-sm hover:shadow-md hover:-translate-y-1">
                  <InstagramIcon size={18} />
                </a>
                <a href="#" className="w-12 h-12 rounded-full border border-brand-accent flex items-center justify-center text-brand-subtext hover:bg-brand-accent hover:text-brand-text transition-all duration-300 shadow-sm hover:shadow-md hover:-translate-y-1">
                  <FacebookIcon size={18} />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Premium Floating Form */}
          <div className="w-full lg:w-[55%] flex items-center">
            <motion.div 
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              variants={formVariants}
              className="w-full bg-brand-secondary/40 p-10 md:p-16 rounded-[3rem] border border-white/60 backdrop-blur-md shadow-[0_20px_60px_rgba(0,0,0,0.04)]"
            >
              <form className="space-y-14" onSubmit={(e) => e.preventDefault()}>
                
                <motion.div variants={inputVariants} className="grid grid-cols-1 md:grid-cols-2 gap-12 sm:gap-8">
                  {/* Floating Label Input Group */}
                  <div className="relative group pt-4">
                    <input type="text" id="firstName" required className="w-full bg-transparent border-b border-brand-accent pb-3 text-brand-text placeholder-transparent focus:outline-none focus:border-brand-text transition-colors peer text-sm" placeholder="First Name"/>
                    <label htmlFor="firstName" className="absolute left-0 top-0 text-[9px] uppercase tracking-[0.2em] font-bold text-brand-subtext peer-placeholder-shown:text-base peer-placeholder-shown:font-serif peer-placeholder-shown:top-3 peer-focus:-top-4 peer-focus:text-[9px] peer-focus:font-bold peer-focus:font-sans peer-focus:text-brand-text transition-all duration-300 pointer-events-none">First Name</label>
                  </div>
                  <div className="relative group pt-4">
                    <input type="text" id="lastName" required className="w-full bg-transparent border-b border-brand-accent pb-3 text-brand-text placeholder-transparent focus:outline-none focus:border-brand-text transition-colors peer text-sm" placeholder="Last Name"/>
                    <label htmlFor="lastName" className="absolute left-0 top-0 text-[9px] uppercase tracking-[0.2em] font-bold text-brand-subtext peer-placeholder-shown:text-base peer-placeholder-shown:font-serif peer-placeholder-shown:top-3 peer-focus:-top-4 peer-focus:text-[9px] peer-focus:font-bold peer-focus:font-sans peer-focus:text-brand-text transition-all duration-300 pointer-events-none">Last Name</label>
                  </div>
                </motion.div>

                <motion.div variants={inputVariants} className="grid grid-cols-1 md:grid-cols-2 gap-12 sm:gap-8">
                  <div className="relative group pt-4">
                    <input type="email" id="email" required className="w-full bg-transparent border-b border-brand-accent pb-3 text-brand-text placeholder-transparent focus:outline-none focus:border-brand-text transition-colors peer text-sm" placeholder="Email Address"/>
                    <label htmlFor="email" className="absolute left-0 top-0 text-[9px] uppercase tracking-[0.2em] font-bold text-brand-subtext peer-placeholder-shown:text-base peer-placeholder-shown:font-serif peer-placeholder-shown:top-3 peer-focus:-top-4 peer-focus:text-[9px] peer-focus:font-bold peer-focus:font-sans peer-focus:text-brand-text transition-all duration-300 pointer-events-none">Email Address</label>
                  </div>
                  <div className="relative group pt-4">
                    <input type="text" id="date" className="w-full bg-transparent border-b border-brand-accent pb-3 text-brand-text placeholder-transparent focus:outline-none focus:border-brand-text transition-colors peer text-sm" placeholder="Event Date"/>
                    <label htmlFor="date" className="absolute left-0 top-0 text-[9px] uppercase tracking-[0.2em] font-bold text-brand-subtext peer-placeholder-shown:text-base peer-placeholder-shown:font-serif peer-placeholder-shown:top-3 peer-focus:-top-4 peer-focus:text-[9px] peer-focus:font-bold peer-focus:font-sans peer-focus:text-brand-text transition-all duration-300 pointer-events-none">Event Date (Optional)</label>
                  </div>
                </motion.div>

                <motion.div variants={inputVariants} className="relative group pt-4">
                    <select id="inquiryType" required className="w-full bg-transparent border-b border-brand-accent pb-3 text-brand-text focus:outline-none focus:border-brand-text transition-colors appearance-none peer text-sm">
                      <option value="" disabled selected className="text-brand-subtext hidden">Select type of session...</option>
                      <option value="wedding">Wedding / Elopement</option>
                      <option value="portrait">Portrait Session</option>
                      <option value="editorial">Editorial / Commercial</option>
                      <option value="other">Other</option>
                    </select>
                    <label htmlFor="inquiryType" className="absolute left-0 -top-4 text-[9px] uppercase tracking-[0.2em] font-bold text-brand-text transition-all duration-300 pointer-events-none">Inquiry Type</label>
                </motion.div>

                <motion.div variants={inputVariants} className="relative group pt-4">
                  <textarea id="message" required rows={4} className="w-full bg-transparent border-b border-brand-accent pb-3 text-brand-text placeholder-transparent focus:outline-none focus:border-brand-text transition-colors peer resize-none text-sm" placeholder="Tell me about your vision..."></textarea>
                  <label htmlFor="message" className="absolute left-0 top-0 text-[9px] uppercase tracking-[0.2em] font-bold text-brand-subtext peer-placeholder-shown:text-base peer-placeholder-shown:font-serif peer-placeholder-shown:top-3 peer-focus:-top-4 peer-focus:text-[9px] peer-focus:font-bold peer-focus:font-sans peer-focus:text-brand-text transition-all duration-300 pointer-events-none">Your Vision</label>
                </motion.div>

                <motion.div variants={inputVariants} className="pt-8">
                  <button type="submit" className="w-full px-12 py-5 bg-brand-text text-brand-bg rounded-full hover:bg-brand-accent hover:text-brand-text transition-all duration-500 shadow-md hover:shadow-[0_15px_30px_rgba(0,0,0,0.1)] uppercase tracking-[0.2em] text-[11px] font-bold flex items-center justify-center gap-4 group">
                    Send Inquiry
                    <ArrowRight size={16} strokeWidth={1.5} className="group-hover:translate-x-2 transition-transform duration-500" />
                  </button>
                </motion.div>
              </form>
            </motion.div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default ContactPage;
