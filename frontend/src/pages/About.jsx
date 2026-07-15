import { motion } from 'framer-motion';
import { HiSparkles, HiShieldCheck, HiLightBulb, HiCode } from 'react-icons/hi';
import { FaBalanceScale, FaBrain, FaRocket } from 'react-icons/fa';

const About = () => {
  const roadmap = [
    { phase: 'Phase 1', title: 'Full-Stack MVP', status: 'current', desc: 'React, Node.js, PostgreSQL, AI Chatbot' },
    { phase: 'Phase 2', title: 'Docker', status: 'upcoming', desc: 'Containerization with Docker & Docker Compose' },
    { phase: 'Phase 3', title: 'CI/CD Pipeline', status: 'upcoming', desc: 'Jenkins with automated build, test, deploy stages' },
    { phase: 'Phase 4', title: 'AWS Cloud', status: 'upcoming', desc: 'EC2, RDS, S3, ECR deployment' },
    { phase: 'Phase 5', title: 'Terraform IaC', status: 'upcoming', desc: 'Infrastructure as Code for cloud resources' },
    { phase: 'Phase 6', title: 'Microservices', status: 'upcoming', desc: 'Split into Auth, Knowledge, AI, Contact services' },
    { phase: 'Phase 7', title: 'Kubernetes', status: 'upcoming', desc: 'Deployments, Services, Ingress, ConfigMaps' },
    { phase: 'Phase 8', title: 'Helm Charts', status: 'upcoming', desc: 'Kubernetes package management' },
    { phase: 'Phase 9', title: 'Monitoring', status: 'upcoming', desc: 'Prometheus + Grafana dashboards' },
    { phase: 'Phase 10', title: 'Advanced AI', status: 'upcoming', desc: 'LangChain, RAG, Vector DB, PDF Analysis' },
  ];

  const techStack = [
    { category: 'Frontend', items: ['React.js', 'Vite', 'Tailwind CSS', 'Framer Motion', 'React Router'] },
    { category: 'Backend', items: ['Node.js', 'Express.js', 'JWT Auth', 'RBAC', 'Winston Logger'] },
    { category: 'Database', items: ['PostgreSQL', 'Sequelize ORM', 'Connection Pooling'] },
    { category: 'AI Layer', items: ['OpenAI GPT', 'LangChain (Phase 10)', 'RAG (Phase 10)', 'FAISS (Phase 10)'] },
    { category: 'DevOps', items: ['Docker', 'Jenkins', 'AWS', 'Terraform', 'Kubernetes', 'Helm'] },
    { category: 'Monitoring', items: ['Prometheus', 'Grafana', 'Winston', 'Morgan'] },
  ];

  return (
    <div className="pt-24">
      {/* Hero */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-20" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary-600/10 rounded-full blur-3xl" />

        <div className="relative page-container text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="badge-primary mb-6 py-1.5 px-4 text-sm inline-flex items-center gap-2">
            <FaBalanceScale className="w-4 h-4" />
            About LexAI
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="section-title text-5xl mb-6">
            Democratizing Legal Intelligence <br />
            <span className="gradient-text">with Artificial Intelligence</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="section-subtitle mx-auto">
            LexAI is a production-grade AI legal intelligence platform built to make legal knowledge accessible, understandable, and actionable for everyone.
          </motion.p>
        </div>
      </section>

      {/* Mission, Vision, Why */}
      <section className="py-16 page-container">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { icon: FaBalanceScale, title: 'Our Mission', color: 'from-primary-600 to-primary-400', content: 'To democratize access to legal knowledge by leveraging cutting-edge AI technology, making legal guidance accessible to lawyers, businesses, and individuals regardless of their legal background.' },
            { icon: HiLightBulb, title: 'Our Vision', color: 'from-accent-600 to-accent-400', content: 'To become the leading AI-powered legal intelligence platform in India and globally, transforming how legal research, analysis, and consultation is conducted in the 21st century.' },
            { icon: HiShieldCheck, title: 'Why LexAI?', color: 'from-emerald-600 to-emerald-400', content: 'Legal complexity should not be a barrier. LexAI combines expert legal knowledge with advanced AI to provide structured, accurate, and easy-to-understand legal information instantly.' },
          ].map((card, i) => (
            <motion.div key={card.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="glass-card p-6">
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${card.color} flex items-center justify-center mb-4`}>
                <card.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-bold text-white font-heading text-xl mb-3">{card.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{card.content}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Tech Stack */}
      <section className="py-16 bg-dark-800/50">
        <div className="page-container">
          <div className="text-center mb-12">
            <h2 className="section-title text-3xl mb-3">
              <span className="gradient-text">Technology</span> Stack
            </h2>
            <p className="section-subtitle mx-auto text-base">Built with industry-standard, production-grade technologies.</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {techStack.map((stack, i) => (
              <motion.div key={stack.category} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }} className="glass-card p-4">
                <h4 className="text-primary-300 font-semibold text-sm mb-3 font-heading">{stack.category}</h4>
                <ul className="space-y-1">
                  {stack.items.map((item) => (
                    <li key={item} className="text-xs text-gray-400 flex items-center gap-1.5">
                      <span className="w-1 h-1 rounded-full bg-primary-500 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Roadmap */}
      <section className="py-16 page-container">
        <div className="text-center mb-12">
          <h2 className="section-title text-3xl mb-3">
            DevOps <span className="gradient-text">Roadmap</span>
          </h2>
          <p className="section-subtitle mx-auto text-base">10 phases from MVP to production-grade cloud-native platform.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {roadmap.map((item, i) => (
            <motion.div key={item.phase} initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}
              className={`glass-card p-4 flex items-start gap-4 ${item.status === 'current' ? 'border-primary-500/50 bg-primary-500/5' : ''}`}
            >
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 font-bold text-sm font-heading
                ${item.status === 'current' ? 'bg-primary-500 text-white' : 'bg-white/10 text-gray-400'}`}>
                {item.phase.split(' ')[1]}
              </div>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <h4 className="text-white font-semibold font-heading text-sm">{item.title}</h4>
                  {item.status === 'current' && <span className="badge-primary text-xs py-0.5">Current</span>}
                </div>
                <p className="text-gray-400 text-xs">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default About;
