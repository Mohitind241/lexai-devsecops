import { motion } from 'framer-motion';
import { HiChat, HiDocumentSearch, HiShieldCheck, HiScale } from 'react-icons/hi';
import { FaFileContract, FaSearch, FaBalanceScale, FaBrain, FaGavel, FaChartLine } from 'react-icons/fa';

const services = [
  {
    icon: HiChat,
    title: 'Legal Consultation',
    description: 'Get AI-powered legal consultation available 24/7. Ask any legal question and receive structured, comprehensive answers with definitions, explanations, examples, and disclaimers.',
    benefits: ['Instant responses', '24/7 availability', 'Structured answers', 'Indian law context'],
    color: 'from-primary-600 to-primary-400',
    badge: 'Most Popular',
  },
  {
    icon: FaFileContract,
    title: 'Contract Review',
    description: 'Upload contracts for automated analysis. Identify key clauses, potential risks, compliance gaps, and unfavorable terms with AI-powered contract intelligence.',
    benefits: ['Clause identification', 'Risk assessment', 'Compliance check', 'Plain language summary'],
    color: 'from-accent-600 to-accent-400',
    badge: 'AI Powered',
  },
  {
    icon: HiDocumentSearch,
    title: 'Document Analysis',
    description: 'Analyze legal documents — affidavits, agreements, court orders — and get instant summaries, key point extraction, and actionable insights.',
    benefits: ['Auto summarization', 'Key point extraction', 'Risk flagging', 'Multi-format support'],
    color: 'from-blue-600 to-blue-400',
    badge: null,
  },
  {
    icon: HiShieldCheck,
    title: 'Compliance Support',
    description: 'Stay compliant with Indian laws and regulations. Get guidance on GST, labour laws, corporate compliance, and industry-specific regulations.',
    benefits: ['GST compliance', 'Labour law guidance', 'Corporate compliance', 'Regulatory updates'],
    color: 'from-emerald-600 to-emerald-400',
    badge: null,
  },
  {
    icon: FaSearch,
    title: 'Legal Research',
    description: 'Access our comprehensive knowledge base with articles, case studies, and legal guides across all major areas of Indian law.',
    benefits: ['6 law categories', 'Expert articles', 'Case studies', 'Search & filter'],
    color: 'from-orange-600 to-orange-400',
    badge: null,
  },
  {
    icon: FaChartLine,
    title: 'Risk Assessment',
    description: 'Identify and quantify legal risks in your business operations, contracts, and decisions with our intelligent risk analysis engine.',
    benefits: ['Risk scoring', 'Mitigation strategies', 'Business impact', 'Regulatory exposure'],
    color: 'from-red-600 to-red-400',
    badge: 'Coming Soon',
  },
];

const Services = () => (
  <div className="pt-24">
    {/* Hero */}
    <section className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-20" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-accent-600/10 rounded-full blur-3xl" />
      <div className="relative page-container text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="badge-accent mb-6 py-1.5 px-4 text-sm inline-flex items-center gap-2">
          <FaGavel className="w-4 h-4" />
          Our Services
        </motion.div>
        <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="section-title text-5xl mb-6">
          Comprehensive <span className="gradient-text">Legal Services</span>
          <br />Powered by AI
        </motion.h1>
        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="section-subtitle mx-auto">
          From instant legal consultation to deep document analysis — everything a modern legal professional needs.
        </motion.p>
      </div>
    </section>

    {/* Services Grid */}
    <section className="py-16 page-container">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {services.map((service, index) => (
          <motion.div
            key={service.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="glass-card p-6 group hover:border-primary-500/30 transition-all duration-300 relative overflow-hidden"
          >
            {/* Badge */}
            {service.badge && (
              <div className="absolute top-4 right-4">
                <span className={`text-xs px-2 py-1 rounded-full font-medium ${
                  service.badge === 'Most Popular' ? 'bg-primary-500/20 text-primary-300 border border-primary-500/30' :
                  service.badge === 'AI Powered' ? 'bg-accent-500/20 text-accent-300 border border-accent-500/30' :
                  'bg-yellow-500/20 text-yellow-300 border border-yellow-500/30'
                }`}>{service.badge}</span>
              </div>
            )}

            {/* Gradient hover */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary-600/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

            <div className="relative">
              {/* Icon */}
              <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-5 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                <service.icon className="w-7 h-7 text-white" />
              </div>

              <h3 className="font-bold text-white font-heading text-xl mb-3">{service.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-5">{service.description}</p>

              {/* Benefits */}
              <div className="space-y-2">
                {service.benefits.map((benefit) => (
                  <div key={benefit} className="flex items-center gap-2 text-sm">
                    <div className="w-4 h-4 rounded-full bg-primary-500/20 border border-primary-500/30 flex items-center justify-center flex-shrink-0">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary-400" />
                    </div>
                    <span className="text-gray-300">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>

    {/* CTA */}
    <section className="py-16 page-container">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="glass-card p-10 text-center relative overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-primary-600/15 to-accent-600/10" />
        <div className="relative">
          <FaBalanceScale className="w-12 h-12 text-primary-400 mx-auto mb-4" />
          <h2 className="text-3xl font-bold font-heading text-white mb-3">Start Using LexAI Today</h2>
          <p className="text-gray-400 mb-6 max-w-md mx-auto">Create a free account and get instant access to AI legal consultation and the knowledge hub.</p>
          <a href="/register" className="btn-primary inline-flex">Get Started Free</a>
        </div>
      </motion.div>
    </section>
  </div>
);

export default Services;
