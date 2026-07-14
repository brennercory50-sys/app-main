import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { DollarSign } from 'lucide-react';
import axios from 'axios';

const API_URL = process.env.REACT_APP_BACKEND_URL;

export const FlashTattoosPage = () => {
  const [flashTattoos, setFlashTattoos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchFlashTattoos();
  }, []);

  const fetchFlashTattoos = async () => {
    try {
      const { data } = await axios.get(`${API_URL}/api/flash-tattoos`);
      setFlashTattoos(data);
    } catch (error) {
      console.error('Failed to fetch flash tattoos:', error);
    } finally {
      setLoading(false);
    }
  };

  const defaultFlash = [
    {
      title: 'Traditional Rose',
      description: 'Classic American traditional rose design',
      price: '$150',
      image_url: 'https://images.unsplash.com/photo-1611501275019-9b5cda994e8d?w=500',
    },
    {
      title: 'Minimalist Wave',
      description: 'Clean linework ocean wave',
      price: '$100',
      image_url: 'https://images.unsplash.com/photo-1598371839696-5c5bb00bdc28?w=500',
    },
    {
      title: 'Geometric Wolf',
      description: 'Modern geometric wolf head',
      price: '$200',
      image_url: 'https://images.unsplash.com/photo-1590736969955-71cc94901144?w=500',
    },
  ];

  const displayFlash = flashTattoos.length > 0 ? flashTattoos : defaultFlash;

  return (
    <div className="min-h-screen flyer-bg pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-sm tracking-[0.4em] font-bold uppercase flyer-cream mb-4">
            Ready-To-Ink Designs
          </p>
          <h1 className="brush-font text-6xl sm:text-8xl uppercase" data-testid="flash-heading">
            <span className="flyer-cream">Flash </span>
            <span className="flyer-red">Tattoos</span>
          </h1>
          <div className="w-32 h-1 bg-flyer-red mx-auto mt-6 mb-6"></div>
          <p className="text-lg flyer-cream/70 max-w-2xl mx-auto">
            Pre-drawn designs ready to tattoo. First come, first served! Once tattooed, these designs are retired.
          </p>
        </motion.div>

        {loading ? (
          <div className="text-center py-24">
            <div className="flyer-cream/70">Loading flash designs...</div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8" data-testid="flash-grid">
            {displayFlash.map((flash, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-black border border-flyer-red/30 overflow-hidden group hover:border-blood-red/50 transition-all duration-500"
                data-testid={`flash-item-${index}`}
              >
                <div className="relative aspect-square overflow-hidden">
                  <img
                    src={flash.image_url}
                    alt={flash.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 group-hover:brightness-110"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-heading font-bold flyer-cream uppercase tracking-tight mb-2">
                    {flash.title}
                  </h3>
                  <p className="flyer-cream/70 text-sm mb-4 leading-relaxed">{flash.description}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2 flyer-red font-heading font-bold text-lg">
                      <DollarSign size={20} />
                      <span>{flash.price}</span>
                    </div>
                    <a
                      href="/booking"
                      data-testid={`flash-book-${index}`}
                      className="bg-flyer-red hover:bg-red-800 flyer-cream px-4 py-2 rounded-none font-bold tracking-widest uppercase text-xs transition-colors"
                    >
                      Book
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {displayFlash.length === 0 && !loading && (
          <div className="text-center py-24">
            <p className="flyer-cream/70 text-lg">No flash designs available at the moment. Check back soon!</p>
          </div>
        )}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-16 bg-black border border-flyer-red/30 p-8 text-center"
        >
          <h3 className="brush-font text-3xl flyer-cream uppercase mb-4">
            How Flash Works
          </h3>
          <div className="max-w-3xl mx-auto flyer-cream/70 leading-relaxed space-y-4">
            <p>
              Flash tattoos are pre-drawn designs available for immediate booking. These designs cannot be modified and are retired after being tattooed once, making them unique to you.
            </p>
            <p>
              Pricing is fixed and includes the design, tattoo session, and aftercare instructions. Flash sessions are typically quicker than custom work, making them perfect for walk-ins or last-minute bookings.
            </p>
            <p className="flyer-red font-bold">
              Interested in a flash design? Book your appointment now before someone else claims it!
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};