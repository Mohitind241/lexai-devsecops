import { useState } from 'react';
import { motion } from 'framer-motion';
import { HiMail, HiPhone, HiLocationMarker, HiCheckCircle } from 'react-icons/hi';
import { FaBalanceScale } from 'react-icons/fa';
import { contactService } from '../services';
import toast from 'react-hot-toast';

const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await contactService.submit(form);
      setSubmitted(true);
      toast.success('Message sent! We\'ll get back to you soon.');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to send message. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pt-24 min-h-screen">
      {/* Hero */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-20" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-primary-600/10 rounded-full blur-3xl" />
        <div className="relative page-container text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="badge-primary mb-5 py-1.5 px-4 text-sm inline-flex items-center gap-2">
            <HiMail className="w-4 h-4" />
            Contact Us
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="section-title text-4xl mb-4">
            Get in <span className="gradient-text">Touch</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="section-subtitle mx-auto">
            Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
          </motion.p>
        </div>
      </section>

      <div className="page-container max-w-5xl pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contact Info */}
          <div className="space-y-5">
            {[
              { icon: HiMail, title: 'Email Us', detail: 'hello@lexai.com', sub: 'We reply within 24 hours' },
              { icon: HiPhone, title: 'Call Us', detail: '+91 98765 43210', sub: 'Mon - Fri, 9 AM - 6 PM IST' },
              { icon: HiLocationMarker, title: 'Visit Us', detail: 'Mumbai, Maharashtra', sub: 'India 400001' },
            ].map((item, i) => (
              <motion.div key={item.title} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1 }} className="glass-card p-5 flex gap-4">
                <div className="w-10 h-10 rounded-xl bg-primary-500/20 border border-primary-500/30 flex items-center justify-center flex-shrink-0">
                  <item.icon className="w-5 h-5 text-primary-400" />
                </div>
                <div>
                  <h3 className="text-white font-semibold text-sm font-heading">{item.title}</h3>
                  <p className="text-gray-300 text-sm">{item.detail}</p>
                  <p className="text-gray-500 text-xs">{item.sub}</p>
                </div>
              </motion.div>
            ))}

            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 }} className="glass-card p-5">
              <div className="flex items-center gap-2 mb-3">
                <FaBalanceScale className="w-5 h-5 text-gold-400" />
                <h3 className="font-semibold text-white text-sm font-heading">Legal Disclaimer</h3>
              </div>
              <p className="text-xs text-gray-400 leading-relaxed">
                LexAI provides legal information for educational purposes only. The content on this platform does not constitute legal advice and should not be relied upon as such. Always consult with a qualified attorney for specific legal matters.
              </p>
            </motion.div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="glass-card p-10 text-center"
              >
                <HiCheckCircle className="w-16 h-16 text-emerald-400 mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-white font-heading mb-2">Message Sent!</h3>
                <p className="text-gray-400 mb-6">Thank you for reaching out. We'll get back to you within 24 hours.</p>
                <button onClick={() => { setSubmitted(false); setForm({ name: '', email: '', message: '' }); }} className="btn-primary">
                  Send Another Message
                </button>
              </motion.div>
            ) : (
              <motion.form
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                onSubmit={handleSubmit}
                className="glass-card p-8 space-y-5"
              >
                <h2 className="text-xl font-bold text-white font-heading mb-2">Send a Message</h2>

                <div>
                  <label htmlFor="name" className="input-label">Full Name *</label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    className="input-field"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="input-label">Email Address *</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    className="input-field"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="input-label">Message *</label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Tell us how we can help you..."
                    rows={6}
                    className="input-field resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="btn-primary w-full justify-center"
                  id="contact-submit-btn"
                >
                  {loading ? (
                    <>
                      <div className="spinner w-4 h-4" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <HiMail className="w-4 h-4" />
                      Send Message
                    </>
                  )}
                </button>
              </motion.form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
