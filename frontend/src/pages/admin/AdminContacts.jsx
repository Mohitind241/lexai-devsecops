import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { HiMail, HiCheckCircle, HiClock } from 'react-icons/hi';
import { contactService } from '../../services';
import toast from 'react-hot-toast';
import { format } from 'date-fns';

const STATUS_COLORS = {
  new: 'badge-danger',
  read: 'badge-primary',
  replied: 'badge-success',
};

const AdminContacts = () => {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [expanded, setExpanded] = useState(null);

  useEffect(() => {
    const fetchContacts = async () => {
      setLoading(true);
      try {
        const { data } = await contactService.getAll({ status: filter !== 'all' ? filter : undefined, limit: 50 });
        setContacts(data.data.contacts);
      } catch {
        toast.error('Failed to load contacts.');
      } finally {
        setLoading(false);
      }
    };
    fetchContacts();
  }, [filter]);

  const updateStatus = async (id, status) => {
    try {
      await contactService.updateStatus(id, status);
      setContacts((prev) => prev.map((c) => c.id === id ? { ...c, status } : c));
      toast.success('Status updated.');
    } catch {
      toast.error('Failed to update status.');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="font-heading font-bold text-2xl text-white mb-1">Contact Requests</h1>
          <p className="text-gray-400 text-sm">{contacts.length} {filter !== 'all' ? filter : ''} contact(s)</p>
        </div>
        <div className="flex gap-2">
          {['all', 'new', 'read', 'replied'].map((s) => (
            <button
              key={s}
              onClick={() => setFilter(s)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                filter === s ? 'bg-primary-500/30 text-primary-300 border border-primary-500/40' : 'glass-card text-gray-400 hover:text-white'
              }`}
            >
              {s.charAt(0).toUpperCase() + s.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-3">
        {loading ? (
          [...Array(5)].map((_, i) => <div key={i} className="glass-card p-5 animate-pulse h-20" />)
        ) : contacts.length === 0 ? (
          <div className="glass-card p-12 text-center">
            <HiMail className="w-12 h-12 text-gray-700 mx-auto mb-3" />
            <p className="text-gray-400">No contact requests found.</p>
          </div>
        ) : contacts.map((contact, i) => (
          <motion.div
            key={contact.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.04 }}
            className="glass-card overflow-hidden"
          >
            <div
              className="p-5 flex items-center gap-4 cursor-pointer hover:bg-white/3 transition-colors"
              onClick={() => setExpanded(expanded === contact.id ? null : contact.id)}
            >
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary-500 to-accent-600 flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                {contact.name.charAt(0).toUpperCase()}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-medium text-white text-sm">{contact.name}</span>
                  <span className="text-gray-500 text-xs">·</span>
                  <span className="text-gray-400 text-xs">{contact.email}</span>
                  <span className={`${STATUS_COLORS[contact.status]} text-xs`}>{contact.status}</span>
                </div>
                <p className="text-gray-400 text-xs truncate mt-0.5">{contact.message}</p>
              </div>
              <div className="text-xs text-gray-500 flex-shrink-0">
                {format(new Date(contact.created_at), 'MMM d, yyyy')}
              </div>
            </div>

            {expanded === contact.id && (
              <div className="px-5 pb-5 border-t border-white/10 pt-4">
                <p className="text-gray-300 text-sm leading-relaxed mb-4">{contact.message}</p>
                <div className="flex gap-2 flex-wrap">
                  {['new', 'read', 'replied'].map((s) => (
                    <button
                      key={s}
                      onClick={() => updateStatus(contact.id, s)}
                      disabled={contact.status === s}
                      className={`px-3 py-1.5 text-xs rounded-lg font-medium transition-all disabled:opacity-40 disabled:cursor-default ${
                        s === 'replied' ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 hover:bg-emerald-500/30' :
                        s === 'read' ? 'bg-primary-500/20 text-primary-300 border border-primary-500/30 hover:bg-primary-500/30' :
                        'bg-red-500/20 text-red-300 border border-red-500/30 hover:bg-red-500/30'
                      }`}
                    >
                      Mark as {s}
                    </button>
                  ))}
                  <a href={`mailto:${contact.email}`} className="btn-secondary btn-sm text-xs ml-auto">
                    Reply via Email
                  </a>
                </div>
              </div>
            )}
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default AdminContacts;
