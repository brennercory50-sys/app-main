import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const Navigation = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Portfolio', path: '/portfolio' },
    { name: 'Flash', path: '/flash' },
    { name: 'Before & After', path: '/before-after' },
    { name: 'FAQ', path: '/faq' },
    { name: 'Aftercare', path: '/aftercare' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl bg-black/60 border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <Link to="/" className="flex items-center space-x-2" data-testid="nav-logo-link">
            <div className="brush-font text-3xl text-flyer-cream tracking-wide uppercase">
              Cory <span className="flyer-red">Wile</span>
            </div>
          </Link>

          <div className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                data-testid={`nav-${link.name.toLowerCase().replace(/\s+/g, '-')}-link`}
                className={`font-body text-sm uppercase tracking-wider transition-colors ${
                  location.pathname === link.path ? 'text-blood-red' : 'text-zinc-400 hover:text-white'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          <div className="hidden lg:flex items-center space-x-4">
            <a
              href="tel:+13867803508"
              data-testid="nav-call-button"
              className="flex items-center space-x-2 bg-transparent border border-white/20 hover:border-white text-white px-6 py-3 rounded-none font-bold tracking-widest uppercase text-sm transition-colors"
            >
              <Phone size={16} />
              <span>Call</span>
            </a>
            <Link
              to="/booking"
              data-testid="nav-booking-button"
              className="bg-blood-red hover:bg-red-700 text-white px-6 py-3 rounded-none font-bold tracking-widest uppercase text-sm transition-colors"
            >
              Book Now
            </Link>
          </div>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            data-testid="mobile-menu-toggle"
            className="lg:hidden text-white"
          >
            {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ duration: 0.3 }}
            className="lg:hidden fixed inset-0 top-20 bg-black z-40"
            data-testid="mobile-menu"
          >
            <div className="flex flex-col items-center justify-center h-full space-y-8 px-8">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setMobileMenuOpen(false)}
                  data-testid={`mobile-nav-${link.name.toLowerCase().replace(/\s+/g, '-')}-link`}
                  className={`font-heading text-3xl uppercase tracking-tight transition-colors ${
                    location.pathname === link.path ? 'text-blood-red' : 'text-white hover:text-blood-red'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
              <Link
                to="/booking"
                onClick={() => setMobileMenuOpen(false)}
                data-testid="mobile-booking-button"
                className="bg-blood-red hover:bg-red-700 text-white px-8 py-4 rounded-none font-bold tracking-widest uppercase text-lg transition-colors mt-8"
              >
                Book Now
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};