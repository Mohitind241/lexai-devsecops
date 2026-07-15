import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HiArrowLeft, HiClock, HiUser, HiTag, HiBookOpen } from 'react-icons/hi';
import ReactMarkdown from 'react-markdown';
import { articleService } from '../services';
import { format } from 'date-fns';

const CATEGORY_COLORS = {
  'Civil Law': 'badge-primary',
  'Criminal Law': 'badge-danger',
  'Corporate Law': 'badge-accent',
  'Tax Law': 'badge-gold',
  'Cyber Law': 'bg-blue-500/20 text-blue-300 border-blue-500/30 badge border',
  'Intellectual Property Law': 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30 badge border',
};

const ArticleDetail = () => {
  const { id } = useParams();
  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchArticle = async () => {
      try {
        const { data } = await articleService.getById(id);
        setArticle(data.data.article);
      } catch (err) {
        setError('Article not found.');
      } finally {
        setLoading(false);
      }
    };
    fetchArticle();
  }, [id]);

  if (loading) {
    return (
      <div className="pt-24 min-h-screen page-container py-20 max-w-4xl">
        <div className="animate-pulse space-y-4">
          <div className="h-4 bg-white/10 rounded w-32" />
          <div className="h-10 bg-white/10 rounded" />
          <div className="h-4 bg-white/10 rounded w-64" />
          <div className="h-96 bg-white/10 rounded" />
        </div>
      </div>
    );
  }

  if (error || !article) {
    return (
      <div className="pt-24 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <HiBookOpen className="w-16 h-16 text-gray-700 mx-auto mb-4" />
          <h3 className="text-xl font-bold text-gray-400 font-heading mb-2">Article Not Found</h3>
          <Link to="/knowledge" className="btn-primary mt-4">Back to Knowledge Hub</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-24 min-h-screen">
      <article className="page-container max-w-4xl py-12">
        {/* Back button */}
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
          <Link to="/knowledge" className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-8 group">
            <HiArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            Back to Knowledge Hub
          </Link>
        </motion.div>

        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className={`${CATEGORY_COLORS[article.category] || 'badge-primary'} text-xs`}>
              {article.category}
            </span>
            <div className="flex items-center gap-1 text-xs text-gray-500">
              <HiClock className="w-3.5 h-3.5" />
              {article.read_time} min read
            </div>
          </div>

          <h1 className="text-3xl md:text-4xl font-bold font-heading text-white leading-tight mb-4">
            {article.title}
          </h1>

          <div className="flex flex-wrap items-center gap-4 text-sm text-gray-400">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-primary-500 to-accent-600 flex items-center justify-center text-xs font-bold text-white">
                {(article.author?.name || 'L').charAt(0)}
              </div>
              <span>{article.author?.name || 'LexAI Team'}</span>
              <span className="badge-primary text-xs py-0.5">{article.author?.role || 'admin'}</span>
            </div>
            <span>·</span>
            <span>{format(new Date(article.created_at), 'MMMM d, yyyy')}</span>
          </div>
        </motion.div>

        {/* Article Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass-card p-8 md:p-10"
        >
          <div className="prose-lexai">
            <ReactMarkdown>{article.content}</ReactMarkdown>
          </div>
        </motion.div>

        {/* Tags */}
        {article.tags?.length > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="mt-6 flex flex-wrap items-center gap-2"
          >
            <HiTag className="w-4 h-4 text-gray-500" />
            {article.tags.map((tag) => (
              <span key={tag} className="badge bg-white/5 text-gray-400 border border-white/10 text-xs">
                {tag}
              </span>
            ))}
          </motion.div>
        )}

        {/* Back link */}
        <div className="mt-10 pt-6 border-t border-white/10">
          <Link to="/knowledge" className="btn-secondary">
            <HiArrowLeft className="w-4 h-4" />
            More Articles
          </Link>
        </div>
      </article>
    </div>
  );
};

export default ArticleDetail;
