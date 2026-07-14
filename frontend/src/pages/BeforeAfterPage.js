import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import axios from 'axios';

const API_URL = process.env.REACT_APP_BACKEND_URL;

export const BeforeAfterPage = () => {
  const [beforeAfter, setBeforeAfter] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBeforeAfter();
  }, []);

  const fetchBeforeAfter = async () => {
    try {
      const { data } = await axios.get(`${API_URL}/api/before-after`);
      setBeforeAfter(data);
    } catch (error) {
      console.error('Failed to fetch before/after:', error);
    } finally {
      setLoading(false);
    }
  };

  const defaultBeforeAfter = [
    {
      title: 'Cover Up Transformation',
      description: 'Old tribal tattoo transformed into a stunning black & grey portrait',
      before_image: 'https://images.unsplash.com/photo-1565058935228-e5a0a1e2bc5c?w=500',
      after_image: 'https://images.unsplash.com/photo-1590736969955-71cc94901144?w=500',
    },
    {
      title: 'Color Enhancement',
      description: 'Faded color tattoo brought back to life with vibrant new ink',
      before_image: 'https://images.unsplash.com/photo-1611501275019-9b5cda994e8d?w=500',
      after_image: 'https://images.unsplash.com/photo-1598371839696-5c5bb00bdc28?w=500',
    },
  ];

  const displayBeforeAfter = beforeAfter.length > 0 ? beforeAfter : defaultBeforeAfter;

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
            Transformations
          </p>
          <h1 className="brush-font text-6xl sm:text-8xl uppercase" data-testid="before-after-heading">
            <span className="flyer-cream">Before & </span>
            <span className="flyer-red">After</span>
          </h1>
          <div className="w-32 h-1 bg-flyer-red mx-auto mt-6 mb-6"></div>
          <p className="text-lg flyer-cream/70 max-w-2xl mx-auto">
            Witness the transformation. See how I've turned old, faded, or unwanted tattoos into stunning works of art.
          </p>
        </motion.div>

        {loading ? (
          <div className="text-center py-24">
            <div className="flyer-cream/70">Loading transformations...</div>
          </div>
        ) : (
          <div className="space-y-16" data-testid="before-after-list">
            {displayBeforeAfter.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="bg-black border border-flyer-red/30 overflow-hidden"
                data-testid={`before-after-${index}`}
              >
                <div className="grid grid-cols-1 lg:grid-cols-2">
                  <div className="relative aspect-square lg:aspect-auto">
                    <div className="absolute top-4 left-4 bg-black/70 px-4 py-2 z-10">
                      <span className="flyer-cream/70 font-heading font-bold uppercase tracking-wider text-sm">
                        Before
                      </span>
                    </div>
                    <img
                      src={item.before_image}
                      alt={`${item.title} - Before`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="relative aspect-square lg:aspect-auto">
                    <div className="absolute top-4 left-4 bg-flyer-red px-4 py-2 z-10">
                      <span className="flyer-cream font-heading font-bold uppercase tracking-wider text-sm">
                        After
                      </span>
                    </div>
                    <img
                      src={item.after_image}
                      alt={`${item.title} - After`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
                <div className="p-8">
                  <h3 className="brush-font text-3xl flyer-cream uppercase mb-3">
                    {item.title}
                  </h3>
                  <p className="flyer-cream/70 leading-relaxed">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {displayBeforeAfter.length === 0 && !loading && (
          <div className="text-center py-24">
            <p className="flyer-cream/70 text-lg">No before/after examples available yet.</p>
          </div>
        )}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mt-16 bg-black border border-flyer-red/30 p-8 text-center"
        >
          <h3 className="brush-font text-3xl flyer-cream uppercase mb-4">
            Cover-Up & Rework Specialist
          </h3>
          <p className="flyer-cream/70 leading-relaxed max-w-3xl mx-auto mb-6">
            Not happy with an old tattoo? I specialize in cover-ups and reworks, transforming unwanted ink into beautiful new art. Every cover-up is carefully planned to ensure the old design is completely concealed while creating something you'll love.
          </p>
          <a
            href="/booking"
            data-testid="before-after-booking-button"
            className="bg-flyer-red hover:bg-red-800 flyer-cream px-8 py-3 rounded-none font-bold tracking-widest uppercase text-sm transition-colors inline-block"
          >
            Discuss Your Cover-Up
          </a>
        </motion.div>
      </div>
    </div>
  );
};