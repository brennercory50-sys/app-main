import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Facebook, Phone, Mail, MapPin } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-black border-t border-zinc-800 mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="space-y-4">
            <h3 className="brush-font text-3xl text-flyer-cream tracking-wide uppercase">
              Cory <span className="flyer-red">Wile</span>
            </h3>
            <p className="text-zinc-400 text-sm leading-relaxed">
              Elite tattoo artistry in Volusia County. Your story, my canvas.
            </p>
            <div className="flex space-x-4">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                data-testid="footer-instagram-link"
                className="text-zinc-400 hover:text-blood-red transition-colors"
              >
                <Instagram size={24} />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                data-testid="footer-facebook-link"
                className="text-zinc-400 hover:text-blood-red transition-colors"
              >
                <Facebook size={24} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-heading font-bold text-white uppercase mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/about" data-testid="footer-about-link" className="text-zinc-400 hover:text-white transition-colors text-sm">
                  About
                </Link>
              </li>
              <li>
                <Link to="/portfolio" data-testid="footer-portfolio-link" className="text-zinc-400 hover:text-white transition-colors text-sm">
                  Portfolio
                </Link>
              </li>
              <li>
                <Link to="/booking" data-testid="footer-booking-link" className="text-zinc-400 hover:text-white transition-colors text-sm">
                  Book Appointment
                </Link>
              </li>
              <li>
                <Link to="/faq" data-testid="footer-faq-link" className="text-zinc-400 hover:text-white transition-colors text-sm">
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-heading font-bold text-white uppercase mb-4">Services</h4>
            <ul className="space-y-2 text-zinc-400 text-sm">
              <li>Custom Designs</li>
              <li>Black & Grey Realism</li>
              <li>Portrait Tattoos</li>
              <li>Color Tattoos</li>
              <li>Cover Ups & Touch Ups</li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-heading font-bold text-white uppercase mb-4">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-center space-x-2 text-zinc-400 text-sm">
                <Phone size={16} />
                <a href="tel:+13867803508" data-testid="footer-phone-link" className="hover:text-white transition-colors">
                  +1 (386) 780-3508
                </a>
              </li>
              <li className="flex items-center space-x-2 text-zinc-400 text-sm">
                <Mail size={16} />
                <span>contact@corywile.com</span>
              </li>
              <li className="flex items-start space-x-2 text-zinc-400 text-sm">
                <MapPin size={16} className="mt-1" />
                <span>Volusia County, Florida</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-zinc-800 mt-12 pt-8">
          <p className="text-center text-zinc-500 text-sm mb-2">
            NOT JUST INK. IT'S LEGACY. IT'S LIFE.
          </p>
          <p className="text-center text-zinc-600 text-xs">
            &copy; {new Date().getFullYear()} Cory Wile Tattoos. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};