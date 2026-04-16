import React from 'react';
import { Link } from 'react-router-dom';

const CTASection = () => {
  return (
    <section className="py-32 px-6 bg-brand-accent/20">
      <div className="max-w-4xl mx-auto text-center space-y-8">
        <h2 className="text-4xl md:text-6xl font-serif text-brand-text">
          Let’s capture your story together
        </h2>
        <p className="text-brand-subtext text-lg max-w-2xl mx-auto font-light">
          Whether you're planning a wedding, a portrait session, or a commercial shoot, I'd love to hear from you. 
          Let's create something beautiful.
        </p>
        <div className="pt-4">
          <Link to="/contact" className="inline-block px-10 py-4 bg-brand-text text-brand-bg rounded-full hover:bg-opacity-90 transition-all duration-300 shadow-md hover:shadow-xl uppercase tracking-widest text-sm font-medium">
            Contact Me
          </Link>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
