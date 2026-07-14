import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Star, Phone, Instagram, Award, Skull, Palette, Sparkles, RefreshCw } from 'lucide-react';
import axios from 'axios';

const API_URL = process.env.REACT_APP_BACKEND_URL;

export const HomePage = () => {
  const [stats, setStats] = useState({ years_experience: 5, tattoos_completed: 200, returning_clients: 85 });
  const [testimonials, setTestimonials] = useState([]);
  const [portfolio, setPortfolio] = useState([]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [statsRes, testimonialsRes, portfolioRes] = await Promise.all([
        axios.get(`${API_URL}/api/stats`),
        axios.get(`${API_URL}/api/testimonials`),
        axios.get(`${API_URL}/api/portfolio`),
      ]);
      setStats(statsRes.data);
      setTestimonials(testimonialsRes.data.slice(0, 3));
      setPortfolio(portfolioRes.data.slice(0, 6));
    } catch (error) {
      console.error('Failed to fetch data:', error);
    }
  };

  const services = [
    { icon: Sparkles, title: 'Custom Designs', description: 'Bring your ideas to life' },
    { icon: Skull, title: 'Black & Gray', description: 'Realism • Portraits • More' },
    { icon: Palette, title: 'Color Tattoos', description: 'Bold • Vibrant • Timeless' },
    { icon: RefreshCw, title: 'Cover Ups & Touch Ups', description: 'Make it better than before' },
  ];

  return (
    <div className="min-h-screen flyer-bg">
      {/* HERO - FLYER STYLE */}
      <section className="relative min-h-screen overflow-hidden pt-24" data-testid="hero-section">
        {/* Samurai skull decorations */}
        <div className="absolute top-20 left-0 w-48 md:w-72 opacity-40 z-10 pointer-events-none">
          <img
            src="https://static.prod-images.emergentagent.com/jobs/5505a3c4-f414-459b-b5da-114b3566d36e/images/3dc546935ab9a81ba2bddf806e59e1ab243cbb95341631e4e03d9cb3b29b57c3.png"
            alt=""
            className="w-full h-auto"
          />
        </div>
        <div className="absolute bottom-10 right-0 w-32 md:w-48 opacity-25 z-10 pointer-events-none transform scale-x-[-1]">
          <img
            src="https://static.prod-images.emergentagent.com/jobs/5505a3c4-f414-459b-b5da-114b3566d36e/images/3dc546935ab9a81ba2bddf806e59e1ab243cbb95341631e4e03d9cb3b29b57c3.png"
            alt=""
            className="w-full h-auto"
          />
        </div>

        {/* Japanese characters - left side */}
        <div className="hidden md:block absolute left-4 top-1/3 text-flyer-red opacity-40 z-10 writing-vertical pointer-events-none">
          <div className="text-2xl tracking-widest flyer-red transform rotate-180" style={{writingMode: 'vertical-rl'}}>
            刺青は芸術
          </div>
        </div>

        {/* Smoke texture overlay */}
        <div className="absolute inset-0 smoke-texture smoke-animate z-5 pointer-events-none" />

        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Top banner */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-8"
            data-testid="hero-top-banner"
          >
            <p className="text-sm md:text-base tracking-[0.4em] font-bold uppercase flyer-cream">
              Professional. Passionate. <span className="flyer-red">Permanent.</span>
            </p>
          </motion.div>

          {/* Main brushstroke title */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: 'easeOut' }}
            className="text-center mb-6"
          >
            <h1 className="brush-font text-6xl sm:text-8xl lg:text-9xl xl:text-[10rem] leading-[0.85] tracking-tight uppercase" data-testid="hero-heading">
              <span className="flyer-cream block">Cory</span>
              <span className="flyer-red block transform -rotate-1 mt-2">Wile Tattoos</span>
            </h1>
          </motion.div>

          {/* Sub tagline */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="text-center mb-8"
          >
            <p className="brush-font text-2xl sm:text-3xl flyer-cream uppercase tracking-wide">
              Art You Wear. <span className="flyer-red">Confidence You Keep.</span>
            </p>
          </motion.div>

          {/* Featured Image of Artist working */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="relative max-w-3xl mx-auto mb-12"
          >
            <div className="relative aspect-[4/3] overflow-hidden border-2 border-flyer-red/30">
              <img
                src="https://customer-assets.emergentagent.com/job_smoke-and-steel/artifacts/rbhxhl8a_084FF870-538D-4D10-B122-0BBD98D3D468.png"
                alt="Cory Wile at work"
                className="w-full h-full object-cover"
                data-testid="hero-artist-image"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/40" />
            </div>
          </motion.div>

          {/* Big YOUR STORY MY CANVAS */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="text-center mb-8"
          >
            <h2 className="brush-font text-5xl sm:text-7xl lg:text-8xl uppercase leading-none">
              <span className="flyer-cream">Your Story.</span>
              <span className="flyer-red ml-4">My Canvas.</span>
            </h2>
          </motion.div>

          {/* Quality assurance bar */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1 }}
            className="text-center mb-10"
          >
            <p className="text-xs md:text-sm tracking-[0.3em] uppercase flyer-cream/80">
              Clean. Professional. Private. <span className="flyer-red">✦</span> Appointments Recommended
            </p>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.2 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <a
              href="tel:+13867803508"
              data-testid="hero-call-button"
              className="bg-flyer-red hover:bg-red-800 text-white px-10 py-5 rounded-none font-bold tracking-widest uppercase text-lg transition-colors inline-flex items-center justify-center space-x-3 border-2 border-flyer-red"
            >
              <Phone size={22} />
              <span>+1 (386) 780-3508</span>
            </a>
            <Link
              to="/booking"
              data-testid="hero-booking-button"
              className="bg-transparent border-2 border-flyer-cream/40 hover:border-flyer-cream text-flyer-cream px-10 py-5 rounded-none font-bold tracking-widest uppercase text-lg transition-colors inline-flex items-center justify-center space-x-3"
            >
              <span>Book Your Ink</span>
              <ArrowRight size={20} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* SERVICES BAR - flyer style */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 bg-black border-y border-flyer-red/20" data-testid="services-section">
        <div className="max-w-7xl mx-auto">
          {/* Years experience badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <div className="inline-block border-4 border-flyer-red px-8 py-4">
              <div className="brush-font text-6xl md:text-7xl flyer-cream leading-none" data-testid="stat-years">{stats.years_experience}+</div>
              <div className="text-flyer-red uppercase tracking-[0.3em] text-sm font-bold mt-2">Years Experience</div>
            </div>
          </motion.div>

          {/* Services list - flyer style */}
          <div className="space-y-4 max-w-3xl mx-auto">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="flex items-center space-x-6 border-l-4 border-flyer-red bg-zinc-950/60 p-6 hover:bg-zinc-900/80 transition-all group"
                  data-testid={`service-${index}`}
                >
                  <div className="flex-shrink-0 w-16 h-16 border-2 border-flyer-red flex items-center justify-center bg-black/60">
                    <Icon className="w-8 h-8 flyer-red group-hover:scale-110 transition-transform" />
                  </div>
                  <div className="flex-1">
                    <h3 className="brush-font text-2xl md:text-3xl flyer-cream uppercase tracking-tight mb-1">
                      {service.title}
                    </h3>
                    <p className="text-flyer-cream/70 uppercase tracking-wider text-xs md:text-sm">
                      {service.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 flyer-bg" data-testid="stats-section">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="border-2 border-flyer-red/30 p-8 text-center hover:border-flyer-red transition-colors"
          >
            <div className="brush-font text-7xl flyer-red mb-2" data-testid="stat-tattoos">{stats.tattoos_completed}+</div>
            <div className="text-flyer-cream uppercase tracking-[0.3em] text-sm font-bold">Tattoos Completed</div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="border-2 border-flyer-red/30 p-8 text-center hover:border-flyer-red transition-colors"
          >
            <div className="brush-font text-7xl flyer-red mb-2" data-testid="stat-clients">{stats.returning_clients}%</div>
            <div className="text-flyer-cream uppercase tracking-[0.3em] text-sm font-bold">Returning Clients</div>
          </motion.div>
        </div>
      </section>

      {/* PORTFOLIO */}
      {portfolio.length > 0 && (
        <section className="py-24 px-4 sm:px-6 lg:px-8 bg-black" data-testid="portfolio-preview-section">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center mb-16"
            >
              <h2 className="brush-font text-5xl sm:text-7xl uppercase">
                <span className="flyer-cream">Featured </span>
                <span className="flyer-red">Work</span>
              </h2>
              <div className="w-32 h-1 bg-flyer-red mx-auto mt-4"></div>
            </motion.div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {portfolio.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="relative aspect-square overflow-hidden group cursor-pointer border border-flyer-red/20 hover:border-flyer-red transition-all"
                  data-testid={`portfolio-item-${index}`}
                >
                  <img
                    src={item.image_url}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                    <div className="text-center text-flyer-cream p-4">
                      <h4 className="brush-font uppercase text-xl mb-2">{item.title}</h4>
                      <p className="text-sm">{item.category}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="text-center mt-12">
              <Link
                to="/portfolio"
                data-testid="view-full-portfolio-button"
                className="bg-flyer-red hover:bg-red-800 text-white px-10 py-4 rounded-none font-bold tracking-widest uppercase text-sm transition-colors inline-flex items-center space-x-2"
              >
                <span>View Full Portfolio</span>
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* TESTIMONIALS */}
      {testimonials.length > 0 && (
        <section className="py-24 px-4 sm:px-6 lg:px-8 flyer-bg" data-testid="testimonials-section">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center mb-16"
            >
              <h2 className="brush-font text-5xl sm:text-7xl uppercase">
                <span className="flyer-cream">Client </span>
                <span className="flyer-red">Reviews</span>
              </h2>
              <div className="w-32 h-1 bg-flyer-red mx-auto mt-4"></div>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {testimonials.map((testimonial, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                  className="bg-black border border-flyer-red/30 p-8 hover:border-flyer-red transition-colors"
                  data-testid={`testimonial-${index}`}
                >
                  <div className="flex mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} size={20} className="flyer-red fill-current" />
                    ))}
                  </div>
                  <p className="text-flyer-cream/90 italic mb-6 leading-relaxed">"{testimonial.text}"</p>
                  <div className="brush-font flyer-cream uppercase text-sm">— {testimonial.name}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* PROUDLY TATTOOING IN VOLUSIA COUNTY - flyer style */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-black border-t-4 border-flyer-red" data-testid="location-section">
        <div className="max-w-5xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-flyer-cream uppercase tracking-[0.4em] text-sm mb-4">
              Proudly Tattooing In
            </p>
            <h2 className="brush-font text-7xl sm:text-9xl flyer-cream uppercase mb-4">
              Volusia
            </h2>
            <h2 className="brush-font text-5xl sm:text-7xl flyer-red uppercase mb-8">
              County
            </h2>
            <div className="border-y-2 border-flyer-red/30 py-6 my-8">
              <a
                href="tel:+13867803508"
                data-testid="location-call-button"
                className="brush-font text-3xl sm:text-5xl flyer-cream hover:flyer-red transition-colors inline-flex items-center space-x-4"
              >
                <Phone size={40} className="flyer-red" />
                <span>+1 (386) 780-3508</span>
              </a>
              <p className="text-flyer-cream/60 uppercase tracking-widest text-sm mt-4">Call or Text</p>
            </div>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              data-testid="location-instagram-button"
              className="inline-flex items-center space-x-3 text-flyer-cream hover:flyer-red transition-colors"
            >
              <Instagram size={32} className="flyer-red" />
              <span className="uppercase tracking-widest text-sm">Follow For More Work</span>
            </a>
          </motion.div>
        </div>
      </section>

      {/* NOT JUST INK banner */}
      <section className="py-12 px-4 bg-flyer-red text-center" data-testid="legacy-banner">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="brush-font text-2xl sm:text-4xl text-white uppercase tracking-wide"
        >
          Not Just Ink. It's Legacy. It's Life.
        </motion.p>
      </section>
    </div>
  );
};
