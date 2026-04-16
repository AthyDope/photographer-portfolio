import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const AboutPage = () => {
  return (
    <div className="bg-brand-bg min-h-screen pt-40 pb-12 px-6 relative font-sans text-brand-text overflow-hidden">
      <div className="max-w-[85rem] mx-auto">
        
        {/* Opulent Header Section */}
        <div className="text-center mb-32 relative">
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
              The Artist
            </motion.h1>
            <div className="h-[1px] flex-1 bg-brand-accent/70 origin-left"></div>
          </motion.div>
          
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="text-brand-subtext tracking-[0.3em] uppercase text-[10px] font-bold"
          >
            The Heart Behind the Lens
          </motion.p>
        </div>

        {/* Main Introduction Section */}
        <div className="flex flex-col md:flex-row items-center gap-16 lg:gap-24 mb-40">
          {/* Portrait Image with Premium Rotation Block */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="w-full md:w-[45%] relative group"
          >
            <motion.div 
              initial={{ rotate: 0 }}
              whileInView={{ rotate: -4 }}
              viewport={{ once: true }}
              transition={{ duration: 1.5, ease: "backOut" }}
              className="absolute inset-0 bg-brand-secondary border border-brand-accent/50 rounded-[2rem] transform -translate-x-6 translate-y-8 -z-10 transition-transform duration-700 group-hover:rotate-0 group-hover:translate-x-0 group-hover:translate-y-0"
            ></motion.div>
            <img 
              src="/images/profile.png" 
              alt="Atharva - Photographer" 
              className="w-full h-[500px] md:h-[700px] object-cover rounded-[2rem] shadow-[0_20px_40px_rgba(0,0,0,0.06)] transform group-hover:scale-[1.02] transition-transform duration-700"
            />
          </motion.div>
          
          {/* Text Content Staggered Reveal */}
          <motion.div 
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={{
              hidden: { opacity: 0 },
              show: { opacity: 1, transition: { staggerChildren: 0.2 } }
            }}
            className="w-full md:w-[55%] space-y-8"
          >
            <motion.h2 variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }} className="text-5xl md:text-7xl lg:text-8xl font-serif leading-[1.1] mb-10">
              Hi, I’m Atharva.
            </motion.h2>
            <div className="space-y-6 text-brand-subtext font-light text-lg md:text-xl leading-relaxed max-w-xl">
              <motion.p variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }}>
                I’m a passionate photographer with a deep love for capturing life's most authentic and fleeting moments.
              </motion.p>
              <motion.p variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }}>
                With over a decade of experience, my approach is deeply rooted in storytelling. I believe that every person, every couple, and every location has a unique narrative waiting to be told. My photography style is natural, elegant, and timeless.
              </motion.p>
              <motion.p variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }}>
                Whether it's an intimate wedding, a candid portrait session, or just documenting the everyday magic, my goal is to create images that make you feel something profoundly real when you look back at them.
              </motion.p>
            </div>
            <motion.div variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }} className="pt-8">
              <Link to="/gallery" className="inline-block px-12 py-4 border border-brand-text/30 text-brand-text font-bold tracking-[0.2em] uppercase text-[11px] rounded-full hover:bg-brand-text hover:text-brand-bg hover:shadow-xl transition-all duration-500">
                View Full Gallery
              </Link>
            </motion.div>
          </motion.div>
        </div>

        {/* Experience / Stats Section */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center divide-y md:divide-y-0 md:divide-x divide-brand-accent/30 py-16 mb-40 border-y border-brand-accent/30 bg-brand-secondary/30 rounded-[3rem] backdrop-blur-sm"
        >
          {[
            { stat: "10+", label: "Years of Experience" },
            { stat: "200+", label: "Happy Clients" },
            { stat: "500+", label: "Photoshoots Completed" }
          ].map((item, index) => (
            <motion.div 
              key={index}
              whileHover={{ scale: 1.05 }}
              className="space-y-4 py-8 md:py-2 px-4 cursor-default transition-transform duration-300"
            >
              <h3 className="text-5xl md:text-6xl font-serif text-brand-text">{item.stat}</h3>
              <p className="tracking-[0.2em] uppercase text-[10px] text-brand-subtext font-bold">{item.label}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Photography Philosophy Parallax Text */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="max-w-5xl mx-auto text-center mb-40 px-6 relative"
        >
          {/* Faux watermark spanning background */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[15vw] font-serif tracking-tighter opacity-[0.03] text-brand-text whitespace-nowrap -z-10 select-none">PHILOSOPHY</div>
          
          <p className="text-4xl md:text-5xl lg:text-6xl font-serif text-brand-text leading-[1.3] md:leading-[1.4] italic">
            "I don’t just take photos, I capture <br className="hidden md:block" /><span className="text-brand-subtext font-light">emotions that will last forever.</span>"
          </p>
        </motion.div>

        {/* Testimonials */}
        <div className="mb-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <span className="uppercase tracking-[0.2em] text-[10px] font-bold text-brand-subtext mb-5 block">Kind Words</span>
            <h2 className="text-4xl md:text-6xl font-serif mb-8 text-brand-text">Client Testimonials</h2>
            <div className="h-[1px] w-16 bg-brand-accent mx-auto"></div>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            {[
              {
                quote: "Atharva has an incredible eye for detail. Our wedding photos turned out absolutely stunning and captured the true essence of our special day. We couldn't be happier!",
                img: "/images/hero.png",
                name: "Priya & Rohan",
                tag: "Wedding Clients"
              },
              {
                quote: "Working with Atharva was a dream. The portrait session was incredibly relaxed, and the final images were far beyond what I had imagined. True artistry and professionalism.",
                img: "/images/portrait.png",
                name: "Sarah Jenkins",
                tag: "Portrait Session"
              }
            ].map((testimonial, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: idx * 0.2 }}
                whileHover={{ y: -10 }}
                className="bg-brand-secondary/40 p-10 md:p-14 lg:p-16 rounded-[2.5rem] shadow-sm hover:shadow-[0_20px_40px_rgba(0,0,0,0.06)] transition-all duration-500 relative border border-white/50 backdrop-blur-md overflow-hidden group"
              >
                <motion.span 
                  className="absolute top-4 left-6 md:top-8 md:left-8 text-8xl md:text-9xl font-serif text-brand-accent opacity-20 select-none group-hover:scale-110 group-hover:text-brand-text transition-all duration-700"
                >
                  "
                </motion.span>
                <p className="text-brand-text text-lg md:text-xl lg:text-2xl italic mb-12 relative z-10 font-serif leading-relaxed pt-8 md:pt-4">
                  {testimonial.quote}
                </p>
                <div className="flex items-center gap-5 relative z-10 border-t border-brand-accent/40 pt-8">
                  <img src={testimonial.img} alt={testimonial.name} className="w-16 h-16 rounded-full object-cover shadow-sm border-2 border-brand-bg group-hover:scale-110 transition-transform duration-500"/>
                  <div>
                    <h4 className="font-serif text-brand-text text-lg tracking-wide">{testimonial.name}</h4>
                    <p className="text-[9px] tracking-[0.2em] font-bold text-brand-subtext uppercase mt-1.5">{testimonial.tag}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default AboutPage;
