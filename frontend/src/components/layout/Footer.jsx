import { Link } from 'react-router-dom';
import { HiSparkles, HiMail, HiPhone, HiLocationMarker } from 'react-icons/hi';
import { FaTwitter, FaLinkedin, FaGithub } from 'react-icons/fa';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    Platform: [
      { name: 'AI Assistant', path: '/ai-assistant' },
      { name: 'Knowledge Hub', path: '/knowledge' },
      { name: 'Services', path: '/services' },
      { name: 'About LexAI', path: '/about' },
    ],
    Legal: [
      { name: 'Privacy Policy', path: '#' },
      { name: 'Terms of Service', path: '#' },
      { name: 'Cookie Policy', path: '#' },
      { name: 'Disclaimer', path: '#' },
    ],
  };

  return (
    <footer className="relative mt-20 border-t border-white/10">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-dark-800/50 to-transparent pointer-events-none" />

      <div className="relative page-container pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-2.5 mb-4 group w-fit">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-accent-600 flex items-center justify-center shadow-lg shadow-primary-500/30">
                <HiSparkles className="w-5 h-5 text-white" />
              </div>
              <div>
                <span className="font-heading font-bold text-2xl text-white">LexAI</span>
                <p className="text-xs text-gray-400 font-medium tracking-widest uppercase">Legal Intelligence</p>
              </div>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed max-w-sm mb-6">
              Empowering lawyers, businesses, and individuals with AI-powered legal intelligence.
              Access legal knowledge, analyze documents, and get instant legal guidance.
            </p>

            {/* Contact Info */}
            <div className="space-y-2 text-sm text-gray-400">
              <div className="flex items-center gap-2">
                <HiMail className="w-4 h-4 text-primary-400" />
                <span>hello@lexai.com</span>
              </div>
              <div className="flex items-center gap-2">
                <HiPhone className="w-4 h-4 text-primary-400" />
                <span>+91 98765 43210</span>
              </div>
              <div className="flex items-center gap-2">
                <HiLocationMarker className="w-4 h-4 text-primary-400" />
                <span>Mumbai, India</span>
              </div>
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="font-semibold text-white mb-4 font-heading">{title}</h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.name}>
                    <Link
                      to={link.path}
                      className="text-gray-400 hover:text-primary-300 transition-colors text-sm"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="divider pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-500">
            © {currentYear} LexAI. All rights reserved. Built for DevOps Excellence.
          </p>

          <div className="flex items-center gap-4">
            <span className="text-xs text-gray-600">Powered by</span>
            <span className="badge-primary text-xs">OpenAI</span>
            <span className="badge-accent text-xs badge">Node.js</span>
            <span className="badge-gold text-xs badge">PostgreSQL</span>
          </div>

          <div className="flex items-center gap-4">
            <a href="#" className="text-gray-400 hover:text-primary-400 transition-colors">
              <FaTwitter className="w-5 h-5" />
            </a>
            <a href="#" className="text-gray-400 hover:text-primary-400 transition-colors">
              <FaLinkedin className="w-5 h-5" />
            </a>
            <a href="#" className="text-gray-400 hover:text-primary-400 transition-colors">
              <FaGithub className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
