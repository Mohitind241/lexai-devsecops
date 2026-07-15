import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { HiChat, HiChevronDown, HiChevronUp } from 'react-icons/hi';
import ReactMarkdown from 'react-markdown';
import { adminService } from '../../services';
import toast from 'react-hot-toast';
import { format } from 'date-fns';

const AdminChats = () => {
  const [chats, setChats] = useState([]);
  const [loading, setLoading] = useState(true);
  const [expanded, setExpanded] = useState(null);
  const [pagination, setPagination] = useState({});

  const fetchChats = async (page = 1) => {
    setLoading(true);
    try {
      const { data } = await adminService.getAllChats({ page, limit: 20 });
      setChats(data.data.chats);
      setPagination(data.data.pagination);
    } catch {
      toast.error('Failed to load chats.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchChats(); }, []);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading font-bold text-2xl text-white mb-1">AI Chat Logs</h1>
        <p className="text-gray-400 text-sm">{pagination.total ?? 0} total conversations</p>
      </div>

      <div className="space-y-3">
        {loading ? (
          [...Array(5)].map((_, i) => <div key={i} className="glass-card p-5 animate-pulse h-20" />)
        ) : chats.length === 0 ? (
          <div className="glass-card p-12 text-center">
            <HiChat className="w-12 h-12 text-gray-700 mx-auto mb-3" />
            <p className="text-gray-400">No chat history yet.</p>
          </div>
        ) : chats.map((chat, i) => (
          <motion.div
            key={chat.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.04 }}
            className="glass-card overflow-hidden"
          >
            <div
              className="p-5 flex items-center gap-4 cursor-pointer hover:bg-white/3 transition-colors"
              onClick={() => setExpanded(expanded === chat.id ? null : chat.id)}
            >
              <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-primary-500 to-accent-600 flex items-center justify-center text-white font-bold text-xs flex-shrink-0">
                {chat.User?.name?.charAt(0).toUpperCase() || 'U'}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm text-white font-medium truncate">{chat.question}</p>
                <p className="text-xs text-gray-500 mt-0.5">
                  {chat.User?.name || 'User'} · {chat.User?.email}
                </p>
              </div>
              <div className="flex items-center gap-3 flex-shrink-0">
                <span className="text-xs text-gray-500">
                  {format(new Date(chat.created_at), 'MMM d, HH:mm')}
                </span>
                {expanded === chat.id
                  ? <HiChevronUp className="w-4 h-4 text-gray-500" />
                  : <HiChevronDown className="w-4 h-4 text-gray-500" />
                }
              </div>
            </div>

            {expanded === chat.id && (
              <div className="px-5 pb-5 border-t border-white/10 pt-4 space-y-4">
                <div className="bg-primary-500/10 border border-primary-500/20 rounded-xl p-3">
                  <p className="text-xs text-primary-300 font-medium mb-1">User Question</p>
                  <p className="text-sm text-gray-200">{chat.question}</p>
                </div>
                <div className="glass-card p-4">
                  <p className="text-xs text-accent-300 font-medium mb-2">AI Response</p>
                  <div className="text-sm text-gray-300 leading-relaxed prose-lexai">
                    <ReactMarkdown>{chat.answer}</ReactMarkdown>
                  </div>
                </div>
                {chat.tokens_used > 0 && (
                  <p className="text-xs text-gray-600">Tokens used: {chat.tokens_used}</p>
                )}
              </div>
            )}
          </motion.div>
        ))}
      </div>

      {/* Pagination */}
      {pagination.pages > 1 && (
        <div className="flex justify-center gap-2">
          {[...Array(pagination.pages)].map((_, i) => (
            <button
              key={i}
              onClick={() => fetchChats(i + 1)}
              className={`w-9 h-9 rounded-xl text-sm font-medium transition-all ${
                pagination.page === i + 1 ? 'bg-primary-500 text-white' : 'glass-card text-gray-400 hover:text-white'
              }`}
            >
              {i + 1}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default AdminChats;
