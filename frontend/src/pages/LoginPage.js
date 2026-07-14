import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '@/context/AuthContext';

export const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const result = await login(email, password);
    if (result.success) {
      navigate('/admin');
    } else {
      setError(result.error);
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="w-full max-w-md"
      >
        <div className="bg-zinc-950 border border-zinc-800 p-8">
          <h1 className="text-3xl font-heading font-black text-white uppercase tracking-tighter mb-2 text-center" data-testid="login-heading">
            Admin <span className="text-blood-red">Login</span>
          </h1>
          <p className="text-zinc-400 text-center mb-8">Access your dashboard</p>

          {error && (
            <div className="bg-red-900/20 border border-red-600 text-red-400 p-4 rounded-none mb-6" data-testid="login-error">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6" data-testid="login-form">
            <div>
              <label htmlFor="email" className="block text-sm font-bold text-zinc-400 uppercase tracking-wider mb-3">
                Email
              </label>
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                data-testid="login-email-input"
                className="w-full bg-transparent border-b-2 border-zinc-800 focus:border-blood-red focus:ring-0 text-white px-0 py-3 rounded-none transition-colors"
                placeholder="admin@corywile.com"
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-bold text-zinc-400 uppercase tracking-wider mb-3">
                Password
              </label>
              <input
                type="password"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                data-testid="login-password-input"
                className="w-full bg-transparent border-b-2 border-zinc-800 focus:border-blood-red focus:ring-0 text-white px-0 py-3 rounded-none transition-colors"
                placeholder="Enter password"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              data-testid="login-submit-button"
              className="w-full bg-blood-red hover:bg-red-700 disabled:bg-zinc-700 disabled:cursor-not-allowed text-white px-8 py-4 rounded-none font-bold tracking-widest uppercase text-lg transition-colors"
            >
              {loading ? 'Logging In...' : 'Login'}
            </button>
          </form>
        </div>
      </motion.div>
    </div>
  );
};