import React from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Instagram, Facebook } from 'lucide-react';

export const ContactPage = () => {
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
            Let's Talk
          </p>
          <h1 className="brush-font text-6xl sm:text-8xl uppercase" data-testid="contact-heading">
            <span className="flyer-cream">Get In </span>
            <span className="flyer-red">Touch</span>
          </h1>
          <div className="w-32 h-1 bg-flyer-red mx-auto mt-6 mb-6"></div>
          <p className="text-lg flyer-cream/70 max-w-2xl mx-auto">
            Ready to start your tattoo journey? Reach out and let's create something incredible together.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-8"
          >
            <div className="bg-black border border-flyer-red/30 p-8">
              <h2 className="brush-font text-4xl uppercase mb-8">
                Contact Information
              </h2>

              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <Phone className="w-6 h-6 flyer-red mt-1 flex-shrink-0" />
                  <div>
                    <div className="text-sm font-bold flyer-red uppercase tracking-wider mb-1">Phone</div>
                    <a
                      href="tel:+13867803508"
                      data-testid="contact-phone-link"
                      className="flyer-cream hover:flyer-red transition-colors text-lg"
                    >
                      +1 (386) 780-3508
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <Mail className="w-6 h-6 flyer-red mt-1 flex-shrink-0" />
                  <div>
                    <div className="text-sm font-bold flyer-red uppercase tracking-wider mb-1">Email</div>
                    <a
                      href="mailto:contact@corywile.com"
                      data-testid="contact-email-link"
                      className="flyer-cream hover:flyer-red transition-colors text-lg"
                    >
                      contact@corywile.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <MapPin className="w-6 h-6 flyer-red mt-1 flex-shrink-0" />
                  <div>
                    <div className="text-sm font-bold flyer-red uppercase tracking-wider mb-1">Location</div>
                    <div className="flyer-cream text-lg">Volusia County, Florida</div>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-8 border-t border-flyer-red/30">
                <div className="text-sm font-bold flyer-red uppercase tracking-wider mb-4">Follow Me</div>
                <div className="flex space-x-4">
                  <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    data-testid="contact-instagram-link"
                    className="bg-zinc-900 hover:bg-flyer-red flyer-cream p-3 transition-colors"
                  >
                    <Instagram size={24} />
                  </a>
                  <a
                    href="https://facebook.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    data-testid="contact-facebook-link"
                    className="bg-zinc-900 hover:bg-flyer-red flyer-cream p-3 transition-colors"
                  >
                    <Facebook size={24} />
                  </a>
                </div>
              </div>
            </div>

            <div className="bg-black border border-flyer-red/30 p-8">
              <h3 className="brush-font text-3xl flyer-cream uppercase mb-4">
                Business Hours
              </h3>
              <div className="space-y-3 flyer-cream/70">
                <div className="flex justify-between">
                  <span className="font-bold flyer-cream/80">Monday - Friday</span>
                  <span>By Appointment</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-bold flyer-cream/80">Saturday</span>
                  <span>By Appointment</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-bold flyer-cream/80">Sunday</span>
                  <span>Closed</span>
                </div>
              </div>
              <div className="mt-6 pt-6 border-t border-flyer-red/30">
                <p className="text-sm flyer-red">
                  I work by appointment only to ensure each client receives my full attention and the best possible experience.
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="space-y-8"
          >
            <div className="bg-black border border-flyer-red/30 p-2 h-96">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d447706.7864383283!2d-81.40950769999999!3d29.0280132!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x88e6d883c2b1b0e5%3A0xb3e5e1c0e8c6e0e0!2sVolusia%20County%2C%20FL!5e0!3m2!1sen!2sus!4v1234567890123!5m2!1sen!2sus"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                data-testid="contact-map"
                title="Volusia County Location"
              ></iframe>
            </div>

            <div className="bg-black border border-flyer-red/30 p-8">
              <h3 className="brush-font text-3xl flyer-cream uppercase mb-4">
                Ready to Book?
              </h3>
              <p className="flyer-cream/70 mb-6 leading-relaxed">
                The best way to get started is through my booking form. Fill it out with your tattoo idea, and I'll get back to you with availability and next steps.
              </p>
              <a
                href="/booking"
                data-testid="contact-booking-button"
                className="bg-flyer-red hover:bg-red-800 flyer-cream px-8 py-3 rounded-none font-bold tracking-widest uppercase text-sm transition-colors inline-block"
              >
                Book Appointment
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};