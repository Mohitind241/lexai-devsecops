import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { HiSearch, HiBookOpen, HiClock, HiFilter, HiX } from 'react-icons/hi';
import { articleService } from '../services';
import { formatDistanceToNow } from 'date-fns';

const CATEGORIES = [
  'All',
  'Civil Law',
  'Criminal Law',
  'Corporate Law',
  'Tax Law',
  'Cyber Law',
  'Intellectual Property Law',
];

const CATEGORY_COLORS = {
  'Civil Law': 'badge-primary',
  'Criminal Law': 'badge-danger',
  'Corporate Law': 'badge-accent',
  'Tax Law': 'badge-gold',
  'Cyber Law': 'bg-blue-500/20 text-blue-300 border-blue-500/30 badge border',
  'Intellectual Property Law': 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30 badge border',
};

const ArticleCard = ({ article }) => (
  <motion.div
    layout
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -10 }}
    className="glass-card-hover p-6 flex flex-col gap-4"
  >
    <div className="flex items-start justify-between gap-3">
      <span className={`${CATEGORY_COLORS[article.category] || 'badge-primary'} text-xs flex-shrink-0`}>
        {article.category}
      </span>
      <div className="flex items-center gap-1 text-xs text-gray-500">
        <HiClock className="w-3.5 h-3.5" />
        {article.read_time} min read
      </div>
    </div>

    <div>
      <h3 className="font-bold text-white font-heading text-lg mb-2 leading-tight group-hover:text-primary-300 transition-colors">
        {article.title}
      </h3>
      <p className="text-gray-400 text-sm leading-relaxed line-clamp-3">
        {article.excerpt || article.content?.substring(0, 150) + '...'}
      </p>
    </div>

    <div className="flex items-center justify-between mt-auto pt-2 border-t border-white/5">
      <div className="text-xs text-gray-500">
        {article.author?.name || 'LexAI Team'} ·{' '}
        {formatDistanceToNow(new Date(article.created_at), { addSuffix: true })}
      </div>
      <Link
        to={`/knowledge/${article.id}`}
        className="text-primary-400 hover:text-primary-300 text-sm font-medium flex items-center gap-1 transition-colors"
      >
        Read Article →
      </Link>
    </div>
  </motion.div>
);

const KnowledgeHub = () => {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [searchInput, setSearchInput] = useState('');
  const [pagination, setPagination] = useState({});

  const fetchArticles = async (params = {}) => {
    setLoading(true);
    try {
      const { data } = await articleService.getAll({
        limit: 12,
        category: params.category !== 'All' ? params.category : undefined,
        search: params.search || undefined,
        page: params.page || 1,
      });
      setArticles(data.data.articles);
      setPagination(data.data.pagination);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchArticles({ category, search });
  }, [category]);

  const handleSearch = (e) => {
    e.preventDefault();
    setSearch(searchInput);
    fetchArticles({ category, search: searchInput });
  };

  const clearSearch = () => {
    setSearchInput('');
    setSearch('');
    fetchArticles({ category, search: '' });
  };

  return (
    <div className="pt-24 min-h-screen">
      {/* Hero */}
      <section className="py-16 relative overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-20" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-primary-600/10 rounded-full blur-3xl" />

        <div className="relative page-container text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="badge-primary mb-5 py-1.5 px-4 text-sm inline-flex items-center gap-2">
            <HiBookOpen className="w-4 h-4" />
            Knowledge Hub
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="section-title text-4xl md:text-5xl mb-4">
            Legal Knowledge <span className="gradient-text">at Your Fingertips</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="section-subtitle mx-auto mb-8">
            Expert articles on Indian and international law, written in clear, simple language.
          </motion.p>

          {/* Search */}
          <motion.form
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            onSubmit={handleSearch}
            className="flex gap-3 max-w-xl mx-auto"
          >
            <div className="relative flex-1">
              <HiSearch className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
              <input
                type="text"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                placeholder="Search legal topics..."
                className="input-field pl-10 pr-10"
                id="knowledge-search"
              />
              {searchInput && (
                <button type="button" onClick={clearSearch} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white">
                  <HiX className="w-4 h-4" />
                </button>
              )}
            </div>
            <button type="submit" className="btn-primary px-5">Search</button>
          </motion.form>
        </div>
      </section>

      {/* Categories Filter */}
      <div className="page-container pb-6">
        <div className="flex items-center gap-3 overflow-x-auto pb-2 scrollbar-hide">
          <HiFilter className="w-4 h-4 text-gray-500 flex-shrink-0" />
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`flex-shrink-0 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                category === cat
                  ? 'bg-primary-500/30 text-primary-300 border border-primary-500/40'
                  : 'glass-card text-gray-400 hover:text-white hover:bg-white/10'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Articles */}
      <div className="page-container pb-20">
        {search && (
          <div className="mb-6 text-sm text-gray-400">
            Showing results for <span className="text-white font-medium">"{search}"</span>
            {' '}— {pagination.total || 0} articles found
          </div>
        )}

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="glass-card p-6 animate-pulse">
                <div className="h-4 bg-white/10 rounded mb-3 w-24" />
                <div className="h-6 bg-white/10 rounded mb-2" />
                <div className="h-4 bg-white/10 rounded mb-1" />
                <div className="h-4 bg-white/10 rounded w-3/4" />
              </div>
            ))}
          </div>
        ) : articles.length === 0 ? (
          <div className="text-center py-20">
            <HiBookOpen className="w-16 h-16 text-gray-700 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-gray-400 font-heading mb-2">No articles found</h3>
            <p className="text-gray-500 text-sm">Try a different search term or category.</p>
          </div>
        ) : (
          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence>
              {articles.map((article) => (
                <ArticleCard key={article.id} article={article} />
              ))}
            </AnimatePresence>
          </motion.div>
        )}

        {/* Pagination */}
        {pagination.pages > 1 && (
          <div className="flex justify-center gap-2 mt-10">
            {[...Array(pagination.pages)].map((_, i) => (
              <button
                key={i}
                onClick={() => fetchArticles({ category, search, page: i + 1 })}
                className={`w-10 h-10 rounded-xl text-sm font-medium transition-all ${
                  pagination.page === i + 1
                    ? 'bg-primary-500 text-white'
                    : 'glass-card text-gray-400 hover:text-white hover:bg-white/10'
                }`}
              >
                {i + 1}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default KnowledgeHub;
