import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HiSparkles, HiArrowRight, HiShieldCheck, HiDocumentSearch, HiChat } from 'react-icons/hi';
import { FaBalanceScale, FaSearch, FaBrain, FaFileContract } from 'react-icons/fa';

// ─── Hero Section ──────────────────────────────────────────────────────
const HeroSection = () => (
  <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
    {/* Background */}
    <div className="absolute inset-0 bg-hero-gradient" />
    <div className="absolute inset-0 grid-bg opacity-30" />

    {/* Glowing orbs */}
    <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary-600/20 rounded-full blur-3xl animate-pulse-slow" />
    <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent-600/15 rounded-full blur-3xl animate-pulse-slow animate-delay-300" />

    <div className="relative page-container text-center pt-28 pb-20">
      {/* Badge */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="inline-flex items-center gap-2 badge-primary mb-8 py-2 px-4 text-sm"
      >
        <HiSparkles className="w-4 h-4 animate-pulse" />
        <span>AI-Powered Legal Intelligence Platform</span>
      </motion.div>

      {/* Headline */}
      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.1 }}
        className="section-title text-5xl md:text-6xl lg:text-7xl mb-6 text-balance"
      >
        AI-Powered Legal Intelligence
        <br />
        <span className="gradient-text">for Modern Law Firms</span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="text-xl text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed"
      >
        Access instant legal knowledge, analyze documents with AI, and get expert legal guidance.
        Built for lawyers, businesses, and anyone seeking legal clarity.
      </motion.p>

      {/* CTA Buttons */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="flex flex-col sm:flex-row gap-4 justify-center items-center"
      >
        <Link to="/register" className="btn-primary px-8 py-4 text-base">
          <HiSparkles className="w-5 h-5" />
          Get Started Free
          <HiArrowRight className="w-4 h-4" />
        </Link>
        <Link to="/ai-assistant" className="btn-secondary px-8 py-4 text-base">
          <HiChat className="w-5 h-5" />
          Try AI Assistant
        </Link>
      </motion.div>

      {/* Trust indicators */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.5 }}
        className="mt-16 flex flex-wrap justify-center gap-8 text-sm text-gray-500"
      >
        {[
          { icon: HiShieldCheck, text: 'Bank-level Security' },
          { icon: HiSparkles, text: 'AI-Powered Analysis' },
          { icon: FaBalanceScale, text: 'Indian Law Expertise' },
        ].map(({ icon: Icon, text }) => (
          <div key={text} className="flex items-center gap-2">
            <Icon className="w-4 h-4 text-primary-400" />
            <span>{text}</span>
          </div>
        ))}
      </motion.div>

      {/* Hero UI Preview mockup */}
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.4 }}
        className="mt-20 relative mx-auto max-w-4xl"
      >
        <div className="glass-card p-1 glow-primary">
          <div className="bg-dark-700 rounded-xl p-6">
            {/* Fake browser chrome */}
            <div className="flex items-center gap-2 mb-4">
              <div className="w-3 h-3 rounded-full bg-red-500/70" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/70" />
              <div className="w-3 h-3 rounded-full bg-green-500/70" />
              <div className="flex-1 mx-4 h-6 bg-dark-600 rounded-md flex items-center px-3">
                <span className="text-xs text-gray-500">lexai.com/ai-assistant</span>
              </div>
            </div>

            {/* Chat preview */}
            <div className="space-y-3 text-left">
              <div className="flex justify-end">
                <div className="bg-primary-600/20 border border-primary-500/20 rounded-xl rounded-tr-sm px-4 py-2 max-w-xs">
                  <p className="text-sm text-gray-200">What is an FIR in Indian law?</p>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-primary-500 to-accent-600 flex items-center justify-center flex-shrink-0">
                  <HiSparkles className="w-4 h-4 text-white" />
                </div>
                <div className="glass-card px-4 py-3 max-w-sm">
                  <p className="text-xs text-primary-400 font-semibold mb-1">📚 Definition</p>
                  <p className="text-xs text-gray-300">An FIR (First Information Report) is a written document prepared by police when they receive information about a cognizable offence...</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  </section>
);

// ─── Features Section ──────────────────────────────────────────────────
const features = [
  { icon: HiChat, title: 'AI Legal Assistant', description: 'Get instant answers to legal questions powered by advanced AI. Available 24/7 with structured, reliable responses.', color: 'from-primary-600 to-primary-400', tag: 'Popular' },
  { icon: FaSearch, title: 'Legal Research', description: 'Search through comprehensive legal articles, case studies, and knowledge base curated by expert lawyers.', color: 'from-accent-600 to-accent-400', tag: null },
  { icon: HiDocumentSearch, title: 'Document Analysis', description: 'Upload contracts and legal documents for AI-powered analysis, summarization, and risk assessment.', color: 'from-emerald-600 to-emerald-400', tag: 'Coming Soon' },
  { icon: FaFileContract, title: 'Contract Review', description: 'Automated contract review identifying key clauses, potential risks, and compliance issues.', color: 'from-blue-600 to-blue-400', tag: 'Coming Soon' },
  { icon: FaBrain, title: 'Knowledge Hub', description: 'Extensive library of legal articles across Civil, Criminal, Corporate, Tax, Cyber, and IP law.', color: 'from-orange-600 to-orange-400', tag: null },
  { icon: HiShieldCheck, title: 'Smart Search', description: 'Intelligent semantic search across legal knowledge base with category filters and relevance ranking.', color: 'from-pink-600 to-pink-400', tag: null },
];

const FeaturesSection = () => (
  <section className="py-24 relative">
    <div className="page-container">
      <div className="text-center mb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="badge-primary mb-4 py-1.5 px-4 text-sm inline-flex items-center gap-2"
        >
          <HiSparkles className="w-3.5 h-3.5" />
          Platform Features
        </motion.div>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="section-title text-4xl mb-4"
        >
          Everything You Need for <span className="gradient-text">Legal Excellence</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="section-subtitle mx-auto"
        >
          A complete legal intelligence platform built for the modern era.
        </motion.p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {features.map((feature, index) => (
          <motion.div
            key={feature.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="glass-card-hover p-6 group"
          >
            <div className="flex items-start gap-4">
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center flex-shrink-0 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                <feature.icon className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <h3 className="font-semibold text-white font-heading">{feature.title}</h3>
                  {feature.tag && (
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                      feature.tag === 'Popular' ? 'bg-primary-500/20 text-primary-300' : 'bg-yellow-500/20 text-yellow-300'
                    }`}>{feature.tag}</span>
                  )}
                </div>
                <p className="text-sm text-gray-400 leading-relaxed">{feature.description}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

// ─── How It Works Section ──────────────────────────────────────────────
const steps = [
  { step: '01', title: 'Create Account', description: 'Sign up in seconds. Choose your role — User, Lawyer, or access the Admin dashboard.' },
  { step: '02', title: 'Ask Your Question', description: 'Type any legal question in natural language. Our AI understands context and provides detailed answers.' },
  { step: '03', title: 'Get Structured Answers', description: 'Receive responses with Definition, Explanation, Example, and Legal Disclaimer.' },
  { step: '04', title: 'Research & Learn', description: 'Browse the Knowledge Hub, read expert articles, and build your legal understanding.' },
];

const HowItWorksSection = () => (
  <section className="py-24 bg-dark-800/50">
    <div className="page-container">
      <div className="text-center mb-16">
        <h2 className="section-title text-4xl mb-4">
          How <span className="gradient-text">LexAI</span> Works
        </h2>
        <p className="section-subtitle mx-auto">Simple, powerful, and designed for everyone.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {steps.map((step, index) => (
          <motion.div
            key={step.step}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.15 }}
            className="text-center relative"
          >
            {/* Connector line */}
            {index < steps.length - 1 && (
              <div className="hidden lg:block absolute top-8 left-1/2 w-full h-px bg-gradient-to-r from-primary-500/50 to-transparent" />
            )}

            <div className="relative z-10">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary-600 to-primary-400 flex items-center justify-center mx-auto mb-4 shadow-lg shadow-primary-500/30">
                <span className="font-bold font-heading text-white text-xl">{step.step}</span>
              </div>
              <h3 className="font-bold text-white font-heading mb-2">{step.title}</h3>
              <p className="text-sm text-gray-400 leading-relaxed">{step.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

// ─── Testimonials ──────────────────────────────────────────────────────
const testimonials = [
  { name: 'Adv. Priya Sharma', role: 'Senior Advocate, Delhi High Court', content: 'LexAI has transformed my research process. What used to take hours now takes minutes. The AI responses are accurate and well-structured.', avatar: 'PS', rating: 5 },
  { name: 'Rahul Mehta', role: 'CEO, TechStartup Pvt. Ltd.', content: 'As a non-lawyer, understanding legal documents was always intimidating. LexAI explains everything in simple language. Absolutely essential for any business owner.', avatar: 'RM', rating: 5 },
  { name: 'Dr. Ananya Reddy', role: 'Legal Scholar, NLU Bangalore', content: 'The knowledge hub is exceptional. The categorization and search functionality make it perfect for academic research and quick reference.', avatar: 'AR', rating: 5 },
];

const TestimonialsSection = () => (
  <section className="py-24">
    <div className="page-container">
      <div className="text-center mb-16">
        <h2 className="section-title text-4xl mb-4">
          Trusted by <span className="gradient-text">Legal Professionals</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {testimonials.map((t, index) => (
          <motion.div
            key={t.name}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="glass-card p-6"
          >
            <div className="flex gap-1 mb-4">
              {[...Array(t.rating)].map((_, i) => (
                <span key={i} className="text-gold-400">★</span>
              ))}
            </div>
            <p className="text-gray-300 text-sm leading-relaxed mb-6 italic">"{t.content}"</p>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-accent-600 flex items-center justify-center font-bold text-white text-sm">
                {t.avatar}
              </div>
              <div>
                <p className="text-white font-semibold text-sm">{t.name}</p>
                <p className="text-gray-500 text-xs">{t.role}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

// ─── CTA Section ───────────────────────────────────────────────────────
const CTASection = () => (
  <section className="py-24">
    <div className="page-container">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="glass-card p-12 text-center relative overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-primary-600/20 via-accent-600/10 to-transparent" />
        <div className="relative">
          <HiSparkles className="w-12 h-12 text-primary-400 mx-auto mb-6" />
          <h2 className="section-title text-4xl mb-4">
            Ready to Transform Your <span className="gradient-text">Legal Practice?</span>
          </h2>
          <p className="section-subtitle mx-auto mb-8">
            Join thousands of lawyers and businesses using LexAI for smarter legal work.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/register" className="btn-primary px-8 py-4 text-base">
              Start Free Today
              <HiArrowRight className="w-4 h-4" />
            </Link>
            <Link to="/knowledge" className="btn-secondary px-8 py-4 text-base">
              Explore Knowledge Hub
            </Link>
          </div>
        </div>
      </motion.div>
    </div>
  </section>
);

// ─── Stats Section ─────────────────────────────────────────────────────
const StatsSection = () => (
  <section className="py-16 bg-dark-800/30">
    <div className="page-container">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
        {[
          { value: '10,000+', label: 'Legal Questions Answered' },
          { value: '500+', label: 'Expert Articles' },
          { value: '50+', label: 'Legal Categories' },
          { value: '99.9%', label: 'Uptime SLA' },
        ].map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="text-center"
          >
            <div className="text-3xl font-bold gradient-text font-heading mb-1">{stat.value}</div>
            <div className="text-sm text-gray-400">{stat.label}</div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

// ─── Home Page ─────────────────────────────────────────────────────────
const Home = () => (
  <div>
    <HeroSection />
    <StatsSection />
    <FeaturesSection />
    <HowItWorksSection />
    <TestimonialsSection />
    <CTASection />
  </div>
);

export default Home;
