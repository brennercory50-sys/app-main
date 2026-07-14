import React, { useState } from 'react';
import { motion } from 'framer-motion';
import axios from 'axios';
import { CheckCircle } from 'lucide-react';

const API_URL = process.env.REACT_APP_BACKEND_URL;

export const BookingPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    tattoo_idea: '',
    placement: '',
    budget: '',
    preferred_dates: '',
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      await axios.post(`${API_URL}/api/bookings`, formData);
      setSuccess(true);
      setFormData({ name: '', phone: '', tattoo_idea: '', placement: '', budget: '', preferred_dates: '' });
    } catch (err) {
      setError(err.response?.data?.detail || 'Failed to submit booking. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="min-h-screen flyer-bg pt-32 pb-24 flex items-center justify-center" data-testid="booking-success">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl mx-auto px-4"
        >
          <CheckCircle className="w-20 h-20 flyer-red mx-auto mb-6" />
          <h2 className="brush-font text-5xl uppercase mb-4">
            <span className="flyer-cream">Booking </span>
            <span className="flyer-red">Received!</span>
          </h2>
          <p className="text-xl flyer-cream/70 mb-8">
            Thanks for reaching out. I'll review your request and get back to you soon to discuss your tattoo.
          </p>
          <button
            onClick={() => setSuccess(false)}
            data-testid="submit-another-booking-button"
            className="bg-flyer-red hover:bg-red-800 text-white px-8 py-3 rounded-none brush-font tracking-wide uppercase text-base transition-colors"
          >
            Submit Another Request
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flyer-bg pt-32 pb-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <p className="text-sm tracking-[0.4em] font-bold uppercase flyer-cream mb-4">
            Call or Text +1 (386) 780-3508
          </p>
          <h1 className="brush-font text-6xl sm:text-8xl uppercase" data-testid="booking-heading">
            <span className="flyer-cream">Book Your </span>
            <span className="flyer-red">Session</span>
          </h1>
          <div className="w-32 h-1 bg-flyer-red mx-auto mt-6 mb-6"></div>
          <p className="text-lg flyer-cream/70 max-w-2xl mx-auto">
            Fill out the form below and I'll respond within 24 hours.
          </p>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          onSubmit={handleSubmit}
          className="bg-black border-2 border-flyer-red/30 p-8 md:p-12 space-y-8"
          data-testid="booking-form"
        >
          {error && (
            <div className="bg-flyer-red/20 border-2 border-flyer-red flyer-cream p-4 rounded-none" data-testid="booking-error">
              {error}
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <label htmlFor="name" className="block text-xs font-bold flyer-red uppercase tracking-[0.3em] mb-3">
                Full Name *
              </label>
              <input
                type="text" id="name" name="name"
                value={formData.name} onChange={handleChange} required
                data-testid="booking-name-input"
                className="w-full bg-transparent border-b-2 border-flyer-cream/30 focus:border-flyer-red focus:ring-0 flyer-cream px-0 py-3 rounded-none transition-colors text-lg"
                placeholder="John Doe"
              />
            </div>
            <div>
              <label htmlFor="phone" className="block text-xs font-bold flyer-red uppercase tracking-[0.3em] mb-3">
                Phone Number *
              </label>
              <input
                type="tel" id="phone" name="phone"
                value={formData.phone} onChange={handleChange} required
                data-testid="booking-phone-input"
                className="w-full bg-transparent border-b-2 border-flyer-cream/30 focus:border-flyer-red focus:ring-0 flyer-cream px-0 py-3 rounded-none transition-colors text-lg"
                placeholder="+1 (555) 123-4567"
              />
            </div>
          </div>

          <div>
            <label htmlFor="tattoo_idea" className="block text-xs font-bold flyer-red uppercase tracking-[0.3em] mb-3">
              Tattoo Idea *
            </label>
            <textarea
              id="tattoo_idea" name="tattoo_idea"
              value={formData.tattoo_idea} onChange={handleChange} required rows={4}
              data-testid="booking-idea-input"
              className="w-full bg-transparent border-b-2 border-flyer-cream/30 focus:border-flyer-red focus:ring-0 flyer-cream px-0 py-3 rounded-none transition-colors resize-none text-lg"
              placeholder="Describe your tattoo idea in detail..."
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <label htmlFor="placement" className="block text-xs font-bold flyer-red uppercase tracking-[0.3em] mb-3">
                Placement *
              </label>
              <input
                type="text" id="placement" name="placement"
                value={formData.placement} onChange={handleChange} required
                data-testid="booking-placement-input"
                className="w-full bg-transparent border-b-2 border-flyer-cream/30 focus:border-flyer-red focus:ring-0 flyer-cream px-0 py-3 rounded-none transition-colors text-lg"
                placeholder="e.g., Right arm"
              />
            </div>
            <div>
              <label htmlFor="budget" className="block text-xs font-bold flyer-red uppercase tracking-[0.3em] mb-3">
                Budget Range *
              </label>
              <select
                id="budget" name="budget"
                value={formData.budget} onChange={handleChange} required
                data-testid="booking-budget-select"
                aria-label="Budget Range"
                className="w-full bg-black border-b-2 border-flyer-cream/30 focus:border-flyer-red focus:ring-0 flyer-cream px-0 py-3 rounded-none transition-colors text-lg"
              >
                <option value="">Select budget range</option>
                <option value="Under $200">Under $200</option>
                <option value="$200 - $500">$200 - $500</option>
                <option value="$500 - $1000">$500 - $1000</option>
                <option value="$1000+">$1000+</option>
                <option value="Open to discussion">Open to discussion</option>
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="preferred_dates" className="block text-xs font-bold flyer-red uppercase tracking-[0.3em] mb-3">
              Preferred Dates/Times *
            </label>
            <input
              type="text" id="preferred_dates" name="preferred_dates"
              value={formData.preferred_dates} onChange={handleChange} required
              data-testid="booking-dates-input"
              className="w-full bg-transparent border-b-2 border-flyer-cream/30 focus:border-flyer-red focus:ring-0 flyer-cream px-0 py-3 rounded-none transition-colors text-lg"
              placeholder="e.g., Weekends in March, Flexible"
            />
          </div>

          <div className="pt-4">
            <button
              type="submit" disabled={loading}
              data-testid="booking-submit-button"
              className="w-full bg-flyer-red hover:bg-red-800 disabled:bg-zinc-700 disabled:cursor-not-allowed text-white px-8 py-5 rounded-none brush-font tracking-wide uppercase text-xl transition-colors"
            >
              {loading ? 'Submitting...' : 'Submit Booking Request'}
            </button>
          </div>

          <p className="flyer-cream/50 text-sm text-center mt-6 italic">
            Appointments recommended. Response time typically within 24 hours.
          </p>
        </motion.form>
      </div>
    </div>
  );
};
