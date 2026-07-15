import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  HiViewGrid, HiUsers, HiBookOpen, HiMail, HiChat,
  HiSparkles, HiLogout, HiMenu, HiX
} from 'react-icons/hi';
import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';

const sidebarLinks = [
  { name: 'Dashboard', path: '/admin', icon: HiViewGrid, exact: true },
  { name: 'Users', path: '/admin/users', icon: HiUsers },
  { name: 'Articles', path: '/admin/articles', icon: HiBookOpen },
  { name: 'Contacts', path: '/admin/contacts', icon: HiMail },
  { name: 'Chat Logs', path: '/admin/chats', icon: HiChat },
];

const AdminLayout = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const isActive = (link) => {
    if (link.exact) return location.pathname === link.path;
    return location.pathname === link.path;
  };

  const SidebarContent = () => (
    <>
      {/* Logo */}
      <div className="p-6 border-b border-white/10">
        <Link to="/" className="flex items-center gap-2.5 group">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary-500 to-accent-600 flex items-center justify-center shadow-lg shadow-primary-500/30">
            <HiSparkles className="w-5 h-5 text-white" />
          </div>
          <div>
            <span className="font-heading font-bold text-xl text-white">LexAI</span>
            <p className="text-xs text-accent-400 font-medium">Admin Panel</p>
          </div>
        </Link>
      </div>

      {/* User Info */}
      <div className="p-4 mx-3 mt-4 glass-card">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-accent-600 to-accent-400 flex items-center justify-center text-white font-bold text-sm">
            {user?.name?.charAt(0).toUpperCase()}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-white truncate">{user?.name}</p>
            <span className="badge-accent text-xs py-0">Admin</span>
          </div>
        </div>
      </div>

      {/* Nav Links */}
      <nav className="p-3 flex-1 space-y-1 mt-4">
        {sidebarLinks.map((link) => (
          <Link
            key={link.path}
            to={link.path}
            onClick={() => setMobileOpen(false)}
            className={`sidebar-link ${isActive(link) ? 'sidebar-link-active' : ''}`}
          >
            <link.icon className="w-5 h-5" />
            {link.name}
          </Link>
        ))}
      </nav>

      {/* Bottom */}
      <div className="p-3 border-t border-white/10">
        <Link to="/" className="sidebar-link">
          <HiSparkles className="w-5 h-5" />
          View Website
        </Link>
        <button onClick={handleLogout} className="sidebar-link w-full text-red-400 hover:text-red-300 hover:bg-red-500/10">
          <HiLogout className="w-5 h-5" />
          Sign Out
        </button>
      </div>
    </>
  );

  return (
    <div className="min-h-screen flex bg-dark-900">
      {/* Desktop Sidebar */}
      <div className="hidden md:flex flex-col w-64 bg-dark-800/80 border-r border-white/10 fixed inset-y-0 left-0 z-30">
        <SidebarContent />
      </div>

      {/* Mobile Sidebar */}
      {mobileOpen && (
        <div className="md:hidden fixed inset-0 z-50 flex">
          <div className="absolute inset-0 bg-black/70" onClick={() => setMobileOpen(false)} />
          <motion.div
            initial={{ x: -280 }}
            animate={{ x: 0 }}
            className="relative w-64 bg-dark-800 flex flex-col h-full"
          >
            <SidebarContent />
          </motion.div>
        </div>
      )}

      {/* Main Content */}
      <div className="md:ml-64 flex-1 flex flex-col min-h-screen">
        {/* Top bar */}
        <header className="bg-dark-800/80 border-b border-white/10 px-6 py-4 flex items-center justify-between sticky top-0 z-20 backdrop-blur-xl">
          <button
            onClick={() => setMobileOpen(true)}
            className="md:hidden p-2 rounded-xl glass-card hover:bg-white/10"
          >
            <HiMenu className="w-5 h-5 text-white" />
          </button>

          <div className="hidden md:block">
            <h2 className="font-heading font-semibold text-white capitalize">
              {sidebarLinks.find((l) => l.path === location.pathname)?.name || 'Dashboard'}
            </h2>
          </div>

          <div className="flex items-center gap-2 text-xs text-gray-400">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            Admin Session Active
          </div>
        </header>

        <main className="flex-1 p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
