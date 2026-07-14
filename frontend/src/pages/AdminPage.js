import React, { useState, useEffect } from 'react';
import { Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '@/context/AuthContext';
import axios from 'axios';
import { LogOut, Image, MessageSquare, Zap, ArrowLeftRight } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

const API_URL = process.env.REACT_APP_BACKEND_URL;

export const AdminPage = () => {
  const { user, loading, logout } = useAuth();
  const [bookings, setBookings] = useState([]);
  const [portfolioForm, setPortfolioForm] = useState({ title: '', description: '', category: 'Black & Grey', image_url: '' });
  const [testimonialForm, setTestimonialForm] = useState({ name: '', rating: 5, text: '', image_url: '' });
  const [flashForm, setFlashForm] = useState({ title: '', description: '', price: '', image_url: '' });
  const [beforeAfterForm, setBeforeAfterForm] = useState({ title: '', description: '', before_image: '', after_image: '' });
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (user && user.role === 'admin') {
      fetchBookings();
    }
  }, [user]);

  const fetchBookings = async () => {
    try {
      const { data } = await axios.get(`${API_URL}/api/bookings`, { withCredentials: true });
      setBookings(data);
    } catch (error) {
      console.error('Failed to fetch bookings:', error);
    }
  };

  const handlePortfolioSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API_URL}/api/portfolio`, portfolioForm, { withCredentials: true });
      setMessage('Portfolio item added!');
      setPortfolioForm({ title: '', description: '', category: 'Black & Grey', image_url: '' });
      setTimeout(() => setMessage(''), 3000);
    } catch (error) {
      setMessage('Failed to add portfolio item');
    }
  };

  const handleTestimonialSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API_URL}/api/testimonials`, testimonialForm, { withCredentials: true });
      setMessage('Testimonial added!');
      setTestimonialForm({ name: '', rating: 5, text: '', image_url: '' });
      setTimeout(() => setMessage(''), 3000);
    } catch (error) {
      setMessage('Failed to add testimonial');
    }
  };

  const handleFlashSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API_URL}/api/flash-tattoos`, flashForm, { withCredentials: true });
      setMessage('Flash tattoo added!');
      setFlashForm({ title: '', description: '', price: '', image_url: '' });
      setTimeout(() => setMessage(''), 3000);
    } catch (error) {
      setMessage('Failed to add flash tattoo');
    }
  };

  const handleBeforeAfterSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API_URL}/api/before-after`, beforeAfterForm, { withCredentials: true });
      setMessage('Before/After added!');
      setBeforeAfterForm({ title: '', description: '', before_image: '', after_image: '' });
      setTimeout(() => setMessage(''), 3000);
    } catch (error) {
      setMessage('Failed to add before/after');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-zinc-400">Loading...</div>
      </div>
    );
  }

  if (!user || user.role !== 'admin') {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="min-h-screen pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center mb-12">
          <div>
            <h1 className="text-4xl font-heading font-black text-white uppercase tracking-tighter" data-testid="admin-heading">
              Admin <span className="text-blood-red">Dashboard</span>
            </h1>
            <p className="text-zinc-400 mt-2">Manage your tattoo website content</p>
          </div>
          <button
            onClick={logout}
            data-testid="admin-logout-button"
            className="flex items-center space-x-2 bg-transparent border border-white/20 hover:border-white text-white px-6 py-3 rounded-none font-bold tracking-widest uppercase text-sm transition-colors"
          >
            <LogOut size={16} />
            <span>Logout</span>
          </button>
        </div>

        {message && (
          <div className="bg-blood-red/20 border border-blood-red text-white p-4 rounded-none mb-6" data-testid="admin-message">
            {message}
          </div>
        )}

        <Tabs defaultValue="bookings" className="space-y-8">
          <TabsList className="bg-zinc-950 border border-zinc-800 p-2 grid grid-cols-2 md:grid-cols-5 gap-2">
            <TabsTrigger value="bookings" data-testid="tab-bookings" className="data-[state=active]:bg-blood-red data-[state=active]:text-white">
              Bookings ({bookings.length})
            </TabsTrigger>
            <TabsTrigger value="portfolio" data-testid="tab-portfolio" className="data-[state=active]:bg-blood-red data-[state=active]:text-white">
              <Image size={16} className="inline mr-2" />Portfolio
            </TabsTrigger>
            <TabsTrigger value="testimonials" data-testid="tab-testimonials" className="data-[state=active]:bg-blood-red data-[state=active]:text-white">
              <MessageSquare size={16} className="inline mr-2" />Testimonials
            </TabsTrigger>
            <TabsTrigger value="flash" data-testid="tab-flash" className="data-[state=active]:bg-blood-red data-[state=active]:text-white">
              <Zap size={16} className="inline mr-2" />Flash
            </TabsTrigger>
            <TabsTrigger value="beforeafter" data-testid="tab-beforeafter" className="data-[state=active]:bg-blood-red data-[state=active]:text-white">
              <ArrowLeftRight size={16} className="inline mr-2" />B&A
            </TabsTrigger>
          </TabsList>

          <TabsContent value="bookings">
            <div className="bg-zinc-950 border border-zinc-800 p-6">
              <h2 className="text-2xl font-heading font-bold text-white uppercase tracking-tight mb-6">Recent Bookings</h2>
              {bookings.length === 0 ? (
                <p className="text-zinc-400">No bookings yet.</p>
              ) : (
                <div className="space-y-4">
                  {bookings.map((booking, index) => (
                    <div key={index} className="bg-zinc-900 border border-zinc-800 p-4" data-testid={`booking-${index}`}>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <div className="text-sm text-zinc-500 uppercase tracking-wider mb-1">Name</div>
                          <div className="text-white font-bold">{booking.name}</div>
                        </div>
                        <div>
                          <div className="text-sm text-zinc-500 uppercase tracking-wider mb-1">Phone</div>
                          <div className="text-white font-bold">{booking.phone}</div>
                        </div>
                        <div className="md:col-span-2">
                          <div className="text-sm text-zinc-500 uppercase tracking-wider mb-1">Tattoo Idea</div>
                          <div className="text-zinc-300">{booking.tattoo_idea}</div>
                        </div>
                        <div>
                          <div className="text-sm text-zinc-500 uppercase tracking-wider mb-1">Placement</div>
                          <div className="text-zinc-300">{booking.placement}</div>
                        </div>
                        <div>
                          <div className="text-sm text-zinc-500 uppercase tracking-wider mb-1">Budget</div>
                          <div className="text-zinc-300">{booking.budget}</div>
                        </div>
                        <div className="md:col-span-2">
                          <div className="text-sm text-zinc-500 uppercase tracking-wider mb-1">Preferred Dates</div>
                          <div className="text-zinc-300">{booking.preferred_dates}</div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </TabsContent>

          <TabsContent value="portfolio">
            <div className="bg-zinc-950 border border-zinc-800 p-6">
              <h2 className="text-2xl font-heading font-bold text-white uppercase tracking-tight mb-6">Add Portfolio Item</h2>
              <form onSubmit={handlePortfolioSubmit} className="space-y-4" data-testid="portfolio-form">
                <input
                  type="text"
                  placeholder="Title"
                  value={portfolioForm.title}
                  onChange={(e) => setPortfolioForm({ ...portfolioForm, title: e.target.value })}
                  required
                  data-testid="portfolio-title-input"
                  className="w-full bg-zinc-900 border border-zinc-800 text-white px-4 py-3 rounded-none focus:border-blood-red focus:ring-0"
                />
                <textarea
                  placeholder="Description"
                  value={portfolioForm.description}
                  onChange={(e) => setPortfolioForm({ ...portfolioForm, description: e.target.value })}
                  required
                  data-testid="portfolio-description-input"
                  className="w-full bg-zinc-900 border border-zinc-800 text-white px-4 py-3 rounded-none focus:border-blood-red focus:ring-0"
                  rows={3}
                />
                <select
                  value={portfolioForm.category}
                  onChange={(e) => setPortfolioForm({ ...portfolioForm, category: e.target.value })}
                  data-testid="portfolio-category-select"
                  className="w-full bg-zinc-900 border border-zinc-800 text-white px-4 py-3 rounded-none focus:border-blood-red focus:ring-0"
                >
                  <option>Black & Grey</option>
                  <option>Portrait</option>
                  <option>Color</option>
                  <option>Custom</option>
                </select>
                <input
                  type="url"
                  placeholder="Image URL"
                  value={portfolioForm.image_url}
                  onChange={(e) => setPortfolioForm({ ...portfolioForm, image_url: e.target.value })}
                  required
                  data-testid="portfolio-image-input"
                  className="w-full bg-zinc-900 border border-zinc-800 text-white px-4 py-3 rounded-none focus:border-blood-red focus:ring-0"
                />
                <button
                  type="submit"
                  data-testid="portfolio-submit-button"
                  className="bg-blood-red hover:bg-red-700 text-white px-6 py-3 rounded-none font-bold tracking-widest uppercase text-sm transition-colors"
                >
                  Add Portfolio Item
                </button>
              </form>
            </div>
          </TabsContent>

          <TabsContent value="testimonials">
            <div className="bg-zinc-950 border border-zinc-800 p-6">
              <h2 className="text-2xl font-heading font-bold text-white uppercase tracking-tight mb-6">Add Testimonial</h2>
              <form onSubmit={handleTestimonialSubmit} className="space-y-4" data-testid="testimonial-form">
                <input
                  type="text"
                  placeholder="Client Name"
                  value={testimonialForm.name}
                  onChange={(e) => setTestimonialForm({ ...testimonialForm, name: e.target.value })}
                  required
                  data-testid="testimonial-name-input"
                  className="w-full bg-zinc-900 border border-zinc-800 text-white px-4 py-3 rounded-none focus:border-blood-red focus:ring-0"
                />
                <select
                  value={testimonialForm.rating}
                  onChange={(e) => setTestimonialForm({ ...testimonialForm, rating: parseInt(e.target.value) })}
                  data-testid="testimonial-rating-select"
                  className="w-full bg-zinc-900 border border-zinc-800 text-white px-4 py-3 rounded-none focus:border-blood-red focus:ring-0"
                >
                  <option value={5}>5 Stars</option>
                  <option value={4}>4 Stars</option>
                  <option value={3}>3 Stars</option>
                </select>
                <textarea
                  placeholder="Testimonial Text"
                  value={testimonialForm.text}
                  onChange={(e) => setTestimonialForm({ ...testimonialForm, text: e.target.value })}
                  required
                  data-testid="testimonial-text-input"
                  className="w-full bg-zinc-900 border border-zinc-800 text-white px-4 py-3 rounded-none focus:border-blood-red focus:ring-0"
                  rows={4}
                />
                <button
                  type="submit"
                  data-testid="testimonial-submit-button"
                  className="bg-blood-red hover:bg-red-700 text-white px-6 py-3 rounded-none font-bold tracking-widest uppercase text-sm transition-colors"
                >
                  Add Testimonial
                </button>
              </form>
            </div>
          </TabsContent>

          <TabsContent value="flash">
            <div className="bg-zinc-950 border border-zinc-800 p-6">
              <h2 className="text-2xl font-heading font-bold text-white uppercase tracking-tight mb-6">Add Flash Tattoo</h2>
              <form onSubmit={handleFlashSubmit} className="space-y-4" data-testid="flash-form">
                <input
                  type="text"
                  placeholder="Title"
                  value={flashForm.title}
                  onChange={(e) => setFlashForm({ ...flashForm, title: e.target.value })}
                  required
                  data-testid="flash-title-input"
                  className="w-full bg-zinc-900 border border-zinc-800 text-white px-4 py-3 rounded-none focus:border-blood-red focus:ring-0"
                />
                <textarea
                  placeholder="Description"
                  value={flashForm.description}
                  onChange={(e) => setFlashForm({ ...flashForm, description: e.target.value })}
                  required
                  data-testid="flash-description-input"
                  className="w-full bg-zinc-900 border border-zinc-800 text-white px-4 py-3 rounded-none focus:border-blood-red focus:ring-0"
                  rows={3}
                />
                <input
                  type="text"
                  placeholder="Price (e.g., $150)"
                  value={flashForm.price}
                  onChange={(e) => setFlashForm({ ...flashForm, price: e.target.value })}
                  required
                  data-testid="flash-price-input"
                  className="w-full bg-zinc-900 border border-zinc-800 text-white px-4 py-3 rounded-none focus:border-blood-red focus:ring-0"
                />
                <input
                  type="url"
                  placeholder="Image URL"
                  value={flashForm.image_url}
                  onChange={(e) => setFlashForm({ ...flashForm, image_url: e.target.value })}
                  required
                  data-testid="flash-image-input"
                  className="w-full bg-zinc-900 border border-zinc-800 text-white px-4 py-3 rounded-none focus:border-blood-red focus:ring-0"
                />
                <button
                  type="submit"
                  data-testid="flash-submit-button"
                  className="bg-blood-red hover:bg-red-700 text-white px-6 py-3 rounded-none font-bold tracking-widest uppercase text-sm transition-colors"
                >
                  Add Flash Tattoo
                </button>
              </form>
            </div>
          </TabsContent>

          <TabsContent value="beforeafter">
            <div className="bg-zinc-950 border border-zinc-800 p-6">
              <h2 className="text-2xl font-heading font-bold text-white uppercase tracking-tight mb-6">Add Before/After</h2>
              <form onSubmit={handleBeforeAfterSubmit} className="space-y-4" data-testid="beforeafter-form">
                <input
                  type="text"
                  placeholder="Title"
                  value={beforeAfterForm.title}
                  onChange={(e) => setBeforeAfterForm({ ...beforeAfterForm, title: e.target.value })}
                  required
                  data-testid="beforeafter-title-input"
                  className="w-full bg-zinc-900 border border-zinc-800 text-white px-4 py-3 rounded-none focus:border-blood-red focus:ring-0"
                />
                <textarea
                  placeholder="Description"
                  value={beforeAfterForm.description}
                  onChange={(e) => setBeforeAfterForm({ ...beforeAfterForm, description: e.target.value })}
                  required
                  data-testid="beforeafter-description-input"
                  className="w-full bg-zinc-900 border border-zinc-800 text-white px-4 py-3 rounded-none focus:border-blood-red focus:ring-0"
                  rows={3}
                />
                <input
                  type="url"
                  placeholder="Before Image URL"
                  value={beforeAfterForm.before_image}
                  onChange={(e) => setBeforeAfterForm({ ...beforeAfterForm, before_image: e.target.value })}
                  required
                  data-testid="beforeafter-before-input"
                  className="w-full bg-zinc-900 border border-zinc-800 text-white px-4 py-3 rounded-none focus:border-blood-red focus:ring-0"
                />
                <input
                  type="url"
                  placeholder="After Image URL"
                  value={beforeAfterForm.after_image}
                  onChange={(e) => setBeforeAfterForm({ ...beforeAfterForm, after_image: e.target.value })}
                  required
                  data-testid="beforeafter-after-input"
                  className="w-full bg-zinc-900 border border-zinc-800 text-white px-4 py-3 rounded-none focus:border-blood-red focus:ring-0"
                />
                <button
                  type="submit"
                  data-testid="beforeafter-submit-button"
                  className="bg-blood-red hover:bg-red-700 text-white px-6 py-3 rounded-none font-bold tracking-widest uppercase text-sm transition-colors"
                >
                  Add Before/After
                </button>
              </form>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};