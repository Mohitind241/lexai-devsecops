import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HiMail, HiLockClosed, HiEye, HiEyeOff, HiSparkles, HiArrowRight } from 'react-icons/hi';
import { useAuth } from '../context/AuthContext';
import { authService } from '../services';
import toast from 'react-hot-toast';

const Login = () => {
  const [form, setForm] = useState({ email: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await authService.login(form);
      login(data.data.user, data.data.token);
      toast.success(`Welcome back, ${data.data.user.name}!`);
      navigate(data.data.user.role === 'admin' ? '/admin' : '/');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const fillDemo = (role) => {
    const accounts = {
      admin: { email: 'admin@lexai.com', password: 'Admin@123456' },
      lawyer: { email: 'lawyer@lexai.com', password: 'Lawyer@123456' },
      user: { email: 'user@lexai.com', password: 'User@123456' },
    };
    setForm(accounts[role]);
  };

  return (
    <div className="min-h-screen flex">
      {/* Left Side — Branding */}
      <div className="hidden lg:flex lg:w-1/2 bg-hero-gradient relative overflow-hidden flex-col justify-between p-12">
        <div className="absolute inset-0 grid-bg opacity-20" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-primary-600/20 rounded-full blur-3xl" />

        {/* Logo */}
        <Link to="/" className="relative flex items-center gap-2.5 w-fit">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-accent-600 flex items-center justify-center shadow-lg shadow-primary-500/30">
            <HiSparkles className="w-5 h-5 text-white" />
          </div>
          <div>
            <span className="font-heading font-bold text-2xl text-white">LexAI</span>
            <p className="text-xs text-gray-400 font-medium tracking-widest uppercase">Legal Intelligence</p>
          </div>
        </Link>

        {/* Center content */}
        <div className="relative">
          <h2 className="font-heading font-bold text-4xl text-white mb-4 leading-tight">
            AI-Powered Legal Intelligence
            <br />
            <span className="gradient-text">for Modern Law Firms</span>
          </h2>
          <p className="text-gray-400 text-lg leading-relaxed mb-8">
            Access instant legal knowledge, AI-powered document analysis, and expert legal guidance.
          </p>

          {/* Features */}
          {['AI Legal Assistant 24/7', 'Comprehensive Knowledge Hub', 'Secure & Confidential', 'Indian Law Expertise'].map((f) => (
            <div key={f} className="flex items-center gap-3 mb-3">
              <div className="w-5 h-5 rounded-full bg-primary-500/30 border border-primary-500/50 flex items-center justify-center">
                <div className="w-2 h-2 rounded-full bg-primary-400" />
              </div>
              <span className="text-gray-300 text-sm">{f}</span>
            </div>
          ))}
        </div>

        <p className="relative text-gray-600 text-sm">© 2025 LexAI. All rights reserved.</p>
      </div>

      {/* Right Side — Form */}
      <div className="flex-1 flex items-center justify-center p-6 lg:p-12 bg-dark-900">
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="w-full max-w-md"
        >
          {/* Mobile logo */}
          <Link to="/" className="lg:hidden flex items-center gap-2.5 mb-8 w-fit">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-500 to-accent-600 flex items-center justify-center">
              <HiSparkles className="w-4 h-4 text-white" />
            </div>
            <span className="font-heading font-bold text-xl text-white">LexAI</span>
          </Link>

          <h1 className="font-heading font-bold text-3xl text-white mb-1">Welcome back</h1>
          <p className="text-gray-400 mb-8">Sign in to your LexAI account</p>

          {/* Demo Quick Fill */}
          <div className="glass-card p-4 mb-6">
            <p className="text-xs text-gray-500 mb-2 font-medium">Quick demo login:</p>
            <div className="flex gap-2 flex-wrap">
              {['admin', 'lawyer', 'user'].map((role) => (
                <button
                  key={role}
                  type="button"
                  onClick={() => fillDemo(role)}
                  className={`text-xs px-3 py-1.5 rounded-lg font-medium transition-all ${
                    role === 'admin' ? 'bg-accent-500/20 text-accent-300 hover:bg-accent-500/30' :
                    role === 'lawyer' ? 'bg-gold-500/20 text-gold-300 hover:bg-gold-500/30' :
                    'bg-primary-500/20 text-primary-300 hover:bg-primary-500/30'
                  }`}
                >
                  {role.charAt(0).toUpperCase() + role.slice(1)}
                </button>
              ))}
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label htmlFor="login-email" className="input-label">Email Address</label>
              <div className="relative">
                <HiMail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                <input
                  id="login-email"
                  name="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  className="input-field pl-10"
                />
              </div>
            </div>

            <div>
              <label htmlFor="login-password" className="input-label">Password</label>
              <div className="relative">
                <HiLockClosed className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                <input
                  id="login-password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={form.password}
                  onChange={handleChange}
                  placeholder="Enter your password"
                  className="input-field pl-10 pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300 transition-colors"
                >
                  {showPassword ? <HiEyeOff className="w-5 h-5" /> : <HiEye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              id="login-submit-btn"
              className="btn-primary w-full justify-center py-3.5"
            >
              {loading ? (
                <><div className="spinner w-4 h-4" /> Signing in...</>
              ) : (
                <>Sign In <HiArrowRight className="w-4 h-4" /></>
              )}
            </button>
          </form>

          <p className="text-center text-gray-400 text-sm mt-6">
            Don't have an account?{' '}
            <Link to="/register" className="text-primary-400 hover:text-primary-300 font-medium transition-colors">
              Create one free →
            </Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default Login;
