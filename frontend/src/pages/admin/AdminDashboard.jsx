import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HiUsers, HiBookOpen, HiMail, HiChat, HiArrowRight, HiTrendingUp } from 'react-icons/hi';
import { adminService } from '../../services';

const StatCard = ({ icon: Icon, label, value, color, change }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    className="glass-card p-6 flex items-center gap-4"
  >
    <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${color} flex items-center justify-center flex-shrink-0 shadow-lg`}>
      <Icon className="w-7 h-7 text-white" />
    </div>
    <div>
      <p className="text-gray-400 text-sm mb-1">{label}</p>
      <div className="flex items-baseline gap-2">
        <p className="text-3xl font-bold text-white font-heading">{value ?? '—'}</p>
      </div>
    </div>
  </motion.div>
);

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const { data } = await adminService.getStats();
        setStats(data.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  const statCards = [
    { icon: HiUsers, label: 'Total Users', value: stats?.stats.totalUsers, color: 'from-primary-600 to-primary-400' },
    { icon: HiBookOpen, label: 'Total Articles', value: stats?.stats.totalArticles, color: 'from-accent-600 to-accent-400' },
    { icon: HiMail, label: 'Contact Requests', value: stats?.stats.totalContacts, color: 'from-emerald-600 to-emerald-400' },
    { icon: HiChat, label: 'AI Conversations', value: stats?.stats.totalChats, color: 'from-orange-600 to-orange-400' },
  ];

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="glass-card p-6 animate-pulse h-28" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="font-heading font-bold text-2xl text-white mb-1">Dashboard Overview</h1>
        <p className="text-gray-400 text-sm">Welcome back! Here's what's happening with LexAI.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((card, i) => (
          <motion.div key={card.label} transition={{ delay: i * 0.1 }}>
            <StatCard {...card} />
          </motion.div>
        ))}
      </div>

      {/* New Contacts Alert */}
      {stats?.stats.newContacts > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card border-amber-500/30 bg-amber-500/5 p-4 flex items-center justify-between"
        >
          <div className="flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
            <span className="text-amber-300 text-sm font-medium">
              {stats.stats.newContacts} new contact request{stats.stats.newContacts > 1 ? 's' : ''} pending review
            </span>
          </div>
          <Link to="/admin/contacts" className="text-amber-400 hover:text-amber-300 text-xs flex items-center gap-1 font-medium">
            View <HiArrowRight className="w-3 h-3" />
          </Link>
        </motion.div>
      )}

      {/* Recent Users */}
      <div className="glass-card">
        <div className="p-5 border-b border-white/10 flex items-center justify-between">
          <h2 className="font-heading font-semibold text-white flex items-center gap-2">
            <HiUsers className="w-5 h-5 text-primary-400" />
            Recent Users
          </h2>
          <Link to="/admin/users" className="text-primary-400 hover:text-primary-300 text-sm flex items-center gap-1">
            View All <HiArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="text-xs text-gray-500 border-b border-white/5">
                <th className="text-left px-5 py-3 font-medium">Name</th>
                <th className="text-left px-5 py-3 font-medium">Email</th>
                <th className="text-left px-5 py-3 font-medium">Role</th>
                <th className="text-left px-5 py-3 font-medium">Joined</th>
              </tr>
            </thead>
            <tbody>
              {stats?.recentUsers?.map((u) => (
                <tr key={u.id} className="border-b border-white/5 hover:bg-white/3 transition-colors">
                  <td className="px-5 py-3 text-sm text-white font-medium">{u.name}</td>
                  <td className="px-5 py-3 text-sm text-gray-400">{u.email}</td>
                  <td className="px-5 py-3">
                    <span className={`badge text-xs ${
                      u.role === 'admin' ? 'badge-accent' :
                      u.role === 'lawyer' ? 'badge-gold' : 'badge-primary'
                    }`}>{u.role}</span>
                  </td>
                  <td className="px-5 py-3 text-sm text-gray-500">
                    {new Date(u.created_at).toLocaleDateString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          { title: 'Manage Articles', desc: 'Create, edit, delete articles', link: '/admin/articles', icon: HiBookOpen, color: 'from-accent-600 to-accent-400' },
          { title: 'View Contacts', desc: 'Review contact form submissions', link: '/admin/contacts', icon: HiMail, color: 'from-emerald-600 to-emerald-400' },
          { title: 'Chat Logs', desc: 'Review all AI conversations', link: '/admin/chats', icon: HiChat, color: 'from-orange-600 to-orange-400' },
        ].map((action, i) => (
          <motion.div
            key={action.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 + i * 0.1 }}
          >
            <Link to={action.link} className="glass-card-hover p-5 flex items-center gap-4 block">
              <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${action.color} flex items-center justify-center`}>
                <action.icon className="w-5 h-5 text-white" />
              </div>
              <div className="flex-1">
                <h3 className="text-white font-semibold text-sm font-heading">{action.title}</h3>
                <p className="text-gray-400 text-xs">{action.desc}</p>
              </div>
              <HiArrowRight className="w-4 h-4 text-gray-500" />
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default AdminDashboard;
