import React from 'react';
import { motion } from 'framer-motion';
import { AlertCircle, CheckCircle, XCircle, Heart } from 'lucide-react';

export const AftercarePage = () => {
  const immediateSteps = [
    'Leave the bandage on for 2-4 hours after getting your tattoo',
    'Wash your hands thoroughly before touching your tattoo',
    'Gently wash the tattoo with lukewarm water and antibacterial soap',
    'Pat dry with a clean paper towel (avoid cloth towels)',
    'Apply a thin layer of recommended ointment',
  ];

  const healingProcess = [
    {
      title: 'Days 1-6',
      description: 'Keep the tattoo clean and moisturized. Wash 2-3 times daily with antibacterial soap. Apply a thin layer of ointment after each wash.',
    },
    {
      title: 'Days 7-14',
      description: 'Your tattoo will start to peel. DO NOT pick or scratch! Continue washing and moisturizing. Switch to unscented lotion if needed.',
    },
    {
      title: 'Weeks 2-4',
      description: 'The outer layer should be healed, but deeper layers are still healing. Continue moisturizing and protecting from sun.',
    },
  ];

  const dos = [
    'Keep it clean and dry',
    'Use recommended products only',
    'Wear loose, breathable clothing',
    'Stay hydrated and eat well',
    'Contact me if you have concerns',
  ];

  const donts = [
    'Don\'t scratch or pick at scabs',
    'Avoid submerging in water (pools, baths, ocean)',
    'No direct sunlight or tanning beds',
    'Don\'t over-moisturize',
    'Avoid tight clothing on the tattoo',
    'No alcohol or blood thinners for 48 hours',
  ];

  return (
    <div className="min-h-screen flyer-bg pt-32 pb-24">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-sm tracking-[0.4em] font-bold uppercase flyer-cream mb-4">
            Healing Guide
          </p>
          <h1 className="brush-font text-6xl sm:text-8xl uppercase" data-testid="aftercare-heading">
            <span className="flyer-cream">Tattoo </span>
            <span className="flyer-red">Aftercare</span>
          </h1>
          <div className="w-32 h-1 bg-flyer-red mx-auto mt-6 mb-6"></div>
          <p className="text-lg flyer-cream/70 max-w-2xl mx-auto">
            Proper aftercare is crucial for your tattoo to heal beautifully and maintain its vibrancy for years to come.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="bg-flyer-red/10 border border-blood-red/30 p-8 mb-12 flex items-start space-x-4"
          data-testid="aftercare-alert"
        >
          <AlertCircle className="w-6 h-6 flyer-red flex-shrink-0 mt-1" />
          <div>
            <h3 className="text-xl font-heading font-bold flyer-cream uppercase tracking-tight mb-2">
              Important Notice
            </h3>
            <p className="flyer-cream/80 leading-relaxed">
              Every tattoo and every person heals differently. These are general guidelines. Always follow the specific instructions I provide you after your session. If you experience unusual pain, swelling, or signs of infection, contact me immediately or seek medical attention.
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mb-16"
        >
          <h2 className="brush-font text-4xl uppercase mb-8 text-center">
            First 24 Hours
          </h2>
          <div className="bg-black border border-flyer-red/30 p-8">
            <ol className="space-y-4">
              {immediateSteps.map((step, index) => (
                <li key={index} className="flex items-start space-x-4" data-testid={`immediate-step-${index}`}>
                  <div className="bg-flyer-red flyer-cream font-heading font-bold w-8 h-8 rounded-none flex items-center justify-center flex-shrink-0 mt-1">
                    {index + 1}
                  </div>
                  <p className="flyer-cream/80 leading-relaxed flex-1">{step}</p>
                </li>
              ))}
            </ol>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mb-16"
        >
          <h2 className="brush-font text-4xl uppercase mb-8 text-center">
            Healing Timeline
          </h2>
          <div className="space-y-6">
            {healingProcess.map((phase, index) => (
              <div
                key={index}
                className="bg-black border border-flyer-red/30 p-8"
                data-testid={`healing-phase-${index}`}
              >
                <h3 className="brush-font text-2xl flyer-red uppercase mb-3">
                  {phase.title}
                </h3>
                <p className="flyer-cream/70 leading-relaxed">{phase.description}</p>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16"
        >
          <div className="bg-black border border-flyer-red/30 p-8">
            <div className="flex items-center space-x-3 mb-6">
              <CheckCircle className="w-8 h-8 text-green-500" />
              <h2 className="brush-font text-3xl flyer-cream uppercase">
                DO
              </h2>
            </div>
            <ul className="space-y-3">
              {dos.map((item, index) => (
                <li key={index} className="flex items-start space-x-3" data-testid={`do-${index}`}>
                  <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                  <span className="flyer-cream/70">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-black border border-flyer-red/30 p-8">
            <div className="flex items-center space-x-3 mb-6">
              <XCircle className="w-8 h-8 flyer-red" />
              <h2 className="brush-font text-3xl flyer-cream uppercase">
                DON'T
              </h2>
            </div>
            <ul className="space-y-3">
              {donts.map((item, index) => (
                <li key={index} className="flex items-start space-x-3" data-testid={`dont-${index}`}>
                  <XCircle className="w-5 h-5 flyer-red flex-shrink-0 mt-0.5" />
                  <span className="flyer-cream/70">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="bg-black border border-flyer-red/30 p-8 text-center"
        >
          <Heart className="w-12 h-12 flyer-red mx-auto mb-4" />
          <h3 className="brush-font text-3xl flyer-cream uppercase mb-4">
            Long-Term Care
          </h3>
          <p className="flyer-cream/70 leading-relaxed max-w-3xl mx-auto">
            After your tattoo is fully healed, protect it with sunscreen (SPF 30+) to prevent fading. Keep your skin moisturized and healthy. With proper care, your tattoo will look vibrant for decades. If you have any questions during the healing process, don't hesitate to reach out!
          </p>
        </motion.div>
      </div>
    </div>
  );
};