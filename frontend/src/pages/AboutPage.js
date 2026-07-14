import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Award, Heart, TrendingUp, ArrowRight } from 'lucide-react';

export const AboutPage = () => {
  return (
    <div className="min-h-screen flyer-bg pt-32 pb-24 relative overflow-hidden">
      <div className="absolute top-32 left-0 w-48 md:w-64 opacity-15 z-0 pointer-events-none">
        <img
          src="https://static.prod-images.emergentagent.com/jobs/5505a3c4-f414-459b-b5da-114b3566d36e/images/3dc546935ab9a81ba2bddf806e59e1ab243cbb95341631e4e03d9cb3b29b57c3.png"
          alt=""
          className="w-full h-auto"
        />
      </div>
      <div className="absolute bottom-32 right-0 w-48 md:w-64 opacity-10 z-0 pointer-events-none transform scale-x-[-1]">
        <img
          src="https://static.prod-images.emergentagent.com/jobs/5505a3c4-f414-459b-b5da-114b3566d36e/images/3dc546935ab9a81ba2bddf806e59e1ab243cbb95341631e4e03d9cb3b29b57c3.png"
          alt=""
          className="w-full h-auto"
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-sm tracking-[0.4em] font-bold uppercase flyer-cream mb-4">
            Meet The Artist
          </p>
          <h1 className="brush-font text-6xl sm:text-8xl uppercase" data-testid="about-heading">
            <span className="flyer-cream">About </span>
            <span className="flyer-red">Cory Wile</span>
          </h1>
          <div className="w-32 h-1 bg-flyer-red mx-auto mt-6"></div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <img
              src="https://customer-assets.emergentagent.com/job_smoke-and-steel/artifacts/rbhxhl8a_084FF870-538D-4D10-B122-0BBD98D3D468.png"
              alt="Cory Wile"
              className="relative z-10 w-full border-2 border-flyer-red/30"
              data-testid="artist-image"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="space-y-6"
          >
            <h2 className="brush-font text-5xl uppercase">
              <span className="flyer-cream">The </span>
              <span className="flyer-red">Artist</span>
            </h2>
            <div className="space-y-4 flyer-cream/80 leading-relaxed text-lg">
              <p>
                With over 5 years of dedicated experience, Cory Wile has established himself as one of Volusia County's premier tattoo artists — specializing in black & grey realism, portrait work, and custom designs that tell your unique story.
              </p>
              <p>
                My approach combines technical precision with artistic vision. Every tattoo is more than ink on skin — it's a permanent piece of art that represents who you are.
              </p>
              <p className="flyer-cream font-bold">
                Clean. Professional. Private.
              </p>
              <p className="brush-font text-2xl flyer-red">
                Not just ink. It's legacy. It's life.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-4 pt-8">
              <div className="text-center border-2 border-flyer-red/30 p-4">
                <Award className="w-8 h-8 mx-auto mb-2 flyer-red" />
                <div className="brush-font text-3xl flyer-cream">5+</div>
                <div className="text-xs flyer-cream/60 uppercase tracking-wider">Years</div>
              </div>
              <div className="text-center border-2 border-flyer-red/30 p-4">
                <TrendingUp className="w-8 h-8 mx-auto mb-2 flyer-red" />
                <div className="brush-font text-3xl flyer-cream">200+</div>
                <div className="text-xs flyer-cream/60 uppercase tracking-wider">Tattoos</div>
              </div>
              <div className="text-center border-2 border-flyer-red/30 p-4">
                <Heart className="w-8 h-8 mx-auto mb-2 flyer-red" />
                <div className="brush-font text-3xl flyer-cream">85%</div>
                <div className="text-xs flyer-cream/60 uppercase tracking-wider">Return</div>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="bg-black border-2 border-flyer-red/30 p-12 text-center mb-16"
        >
          <h3 className="brush-font text-4xl uppercase mb-6">
            <span className="flyer-cream">My </span>
            <span className="flyer-red">Philosophy</span>
          </h3>
          <blockquote className="text-xl flyer-cream/90 italic leading-relaxed max-w-3xl mx-auto font-accent">
            "A tattoo is more than art — it's a commitment, a memory, a piece of your soul made visible. I don't just create tattoos; I create legacies that live on your skin."
          </blockquote>
          <div className="mt-6 brush-font text-2xl flyer-red uppercase">
            — Cory Wile
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16"
        >
          <div className="bg-black border-2 border-flyer-red/30 p-8">
            <h3 className="brush-font text-3xl flyer-cream uppercase mb-4">Specialties</h3>
            <ul className="space-y-3 flyer-cream/80">
              {['Black & Grey Realism', 'Portrait Tattoos', 'Custom Design Work', 'Color Tattoos', 'Cover Ups & Reworks'].map((item, i) => (
                <li key={i} className="flex items-start text-lg">
                  <span className="flyer-red mr-3 brush-font">█</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-black border-2 border-flyer-red/30 p-8">
            <h3 className="brush-font text-3xl flyer-cream uppercase mb-4">Studio Values</h3>
            <ul className="space-y-3 flyer-cream/80">
              {['Sterile, professional environment', 'Premium quality inks & equipment', 'Personalized consultation', 'Comfortable atmosphere', 'Full aftercare support'].map((item, i) => (
                <li key={i} className="flex items-start text-lg">
                  <span className="flyer-red mr-3 brush-font">█</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <Link
            to="/booking"
            data-testid="about-cta-button"
            className="bg-flyer-red hover:bg-red-800 text-white px-10 py-4 rounded-none brush-font tracking-wide uppercase text-lg transition-colors inline-flex items-center space-x-3"
          >
            <span>Book Your Session</span>
            <ArrowRight size={20} />
          </Link>
        </motion.div>
      </div>
    </div>
  );
};
