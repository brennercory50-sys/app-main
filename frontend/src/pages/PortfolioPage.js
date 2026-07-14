import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import axios from 'axios';

const API_URL = process.env.REACT_APP_BACKEND_URL;

export const PortfolioPage = () => {
  const [portfolio, setPortfolio] = useState([]);
  const [filter, setFilter] = useState('all');
  const [loading, setLoading] = useState(true);

  const categories = ['all', 'Black & Grey', 'Portrait', 'Color', 'Custom'];

  useEffect(() => {
    fetchPortfolio();
  }, [filter]);

  const fetchPortfolio = async () => {
    setLoading(true);
    try {
      const url = filter === 'all' ? `${API_URL}/api/portfolio` : `${API_URL}/api/portfolio?category=${encodeURIComponent(filter)}`;
      const { data } = await axios.get(url);
      // Filter out TEST_ prefixed test data
      const realData = data.filter(item => !item.title?.startsWith('TEST_'));
      setPortfolio(realData);
    } catch (error) {
      console.error('Failed to fetch portfolio:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flyer-bg pt-32 pb-24">
      {/* Decorative skull */}
      <div className="absolute top-32 right-0 w-48 md:w-64 opacity-20 z-0 pointer-events-none">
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
          className="text-center mb-8"
        >
          <p className="text-sm tracking-[0.4em] font-bold uppercase flyer-cream mb-4">
            The Gallery
          </p>
          <h1 className="brush-font text-6xl sm:text-8xl flyer-cream uppercase mb-2" data-testid="portfolio-heading">
            Portfolio
          </h1>
          <div className="w-32 h-1 bg-flyer-red mx-auto mt-4 mb-6"></div>
          <p className="text-lg flyer-cream/70 max-w-2xl mx-auto italic">
            Every tattoo tells a story. Here are some of mine.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-3 mb-16"
          data-testid="portfolio-filters"
        >
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setFilter(category)}
              data-testid={`filter-${category.toLowerCase().replace(/\s+/g, '-')}`}
              className={`px-6 py-3 rounded-none brush-font tracking-wide uppercase text-base transition-all ${
                filter === category
                  ? 'bg-flyer-red text-white border-2 border-flyer-red'
                  : 'bg-transparent border-2 border-flyer-cream/30 flyer-cream hover:border-flyer-cream'
              }`}
            >
              {category}
            </button>
          ))}
        </motion.div>

        {loading ? (
          <div className="text-center py-24">
            <div className="flyer-cream brush-font text-2xl">Loading portfolio...</div>
          </div>
        ) : portfolio.length === 0 ? (
          <div className="text-center py-24">
            <p className="flyer-cream/70 text-lg mb-6">No tattoos found in this category.</p>
            <button
              onClick={() => setFilter('all')}
              className="bg-flyer-red hover:bg-red-800 text-white px-6 py-3 rounded-none brush-font tracking-wide uppercase text-base"
              data-testid="show-all-button"
            >
              Show All
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6" data-testid="portfolio-grid">
            {portfolio.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className="relative overflow-hidden group cursor-pointer bg-black border-2 border-flyer-red/20 hover:border-flyer-red transition-all duration-500"
                data-testid={`portfolio-item-${index}`}
              >
                <div className="aspect-square overflow-hidden">
                  <img
                    src={item.image_url}
                    alt={item.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 group-hover:brightness-110"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent opacity-90 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-6">
                  <div className="text-flyer-red text-xs uppercase tracking-[0.3em] mb-2 font-bold">
                    {item.category}
                  </div>
                  <h3 className="brush-font font-bold uppercase text-2xl flyer-cream mb-2">{item.title}</h3>
                  {item.description && (
                    <p className="text-sm flyer-cream/70 leading-relaxed line-clamp-2">{item.description}</p>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mt-24 bg-black border-2 border-flyer-red/30 p-12 text-center"
        >
          <h3 className="brush-font text-4xl sm:text-5xl uppercase mb-4">
            <span className="flyer-cream">Want Your Story </span>
            <span className="flyer-red">Inked?</span>
          </h3>
          <p className="flyer-cream/70 mb-8 max-w-2xl mx-auto leading-relaxed">
            Each piece is custom-tailored to my client's vision. Let's create something timeless together.
          </p>
          <Link
            to="/booking"
            data-testid="portfolio-cta-button"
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
