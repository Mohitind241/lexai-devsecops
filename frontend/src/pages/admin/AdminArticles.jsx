import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiPlus, HiPencil, HiTrash, HiX, HiBookOpen } from 'react-icons/hi';
import { articleService } from '../../services';
import toast from 'react-hot-toast';

const CATEGORIES = ['Civil Law', 'Criminal Law', 'Corporate Law', 'Tax Law', 'Cyber Law', 'Intellectual Property Law'];

const ArticleModal = ({ article, onClose, onSaved }) => {
  const [form, setForm] = useState({
    title: article?.title || '',
    category: article?.category || CATEGORIES[0],
    excerpt: article?.excerpt || '',
    content: article?.content || '',
    tags: article?.tags?.join(', ') || '',
    read_time: article?.read_time || 5,
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const payload = {
        ...form,
        tags: form.tags.split(',').map((t) => t.trim()).filter(Boolean),
        read_time: parseInt(form.read_time),
      };

      if (article) {
        await articleService.update(article.id, payload);
        toast.success('Article updated.');
      } else {
        await articleService.create(payload);
        toast.success('Article created.');
      }
      onSaved();
      onClose();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to save article.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="relative glass-card w-full max-w-2xl max-h-[90vh] overflow-y-auto"
      >
        <div className="p-6 border-b border-white/10 flex items-center justify-between">
          <h2 className="font-heading font-bold text-white text-lg">
            {article ? 'Edit Article' : 'Create New Article'}
          </h2>
          <button onClick={onClose} className="p-2 rounded-lg hover:bg-white/10 transition-colors">
            <HiX className="w-5 h-5 text-gray-400" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="input-label">Title *</label>
            <input name="title" required value={form.title} onChange={handleChange} className="input-field" placeholder="Article title" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="input-label">Category *</label>
              <select name="category" value={form.category} onChange={handleChange} className="input-field bg-dark-800">
                {CATEGORIES.map((c) => <option key={c} value={c} className="bg-dark-700">{c}</option>)}
              </select>
            </div>
            <div>
              <label className="input-label">Read Time (min)</label>
              <input name="read_time" type="number" min={1} value={form.read_time} onChange={handleChange} className="input-field" />
            </div>
          </div>
          <div>
            <label className="input-label">Excerpt (short description)</label>
            <textarea name="excerpt" value={form.excerpt} onChange={handleChange} rows={2} className="input-field resize-none" placeholder="Brief summary..." />
          </div>
          <div>
            <label className="input-label">Content * (Supports Markdown)</label>
            <textarea name="content" required value={form.content} onChange={handleChange} rows={12} className="input-field resize-none font-mono text-sm" placeholder="# Article Title&#10;&#10;Write your content here. **Bold**, *italic*, ## Headers supported." />
          </div>
          <div>
            <label className="input-label">Tags (comma separated)</label>
            <input name="tags" value={form.tags} onChange={handleChange} className="input-field" placeholder="FIR, Criminal Law, Police" />
          </div>

          <div className="flex gap-3 pt-2">
            <button type="button" onClick={onClose} className="btn-secondary flex-1 justify-center">Cancel</button>
            <button type="submit" disabled={loading} className="btn-primary flex-1 justify-center">
              {loading ? <><div className="spinner w-4 h-4" /> Saving...</> : article ? 'Update Article' : 'Create Article'}
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
};

const AdminArticles = () => {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingArticle, setEditingArticle] = useState(null);

  const fetchArticles = async () => {
    setLoading(true);
    try {
      const { data } = await articleService.getAll({ limit: 50 });
      setArticles(data.data.articles);
    } catch {
      toast.error('Failed to load articles.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchArticles(); }, []);

  const handleDelete = async (id, title) => {
    if (!window.confirm(`Delete "${title}"?`)) return;
    try {
      await articleService.delete(id);
      setArticles((prev) => prev.filter((a) => a.id !== id));
      toast.success('Article deleted.');
    } catch {
      toast.error('Failed to delete article.');
    }
  };

  const openCreate = () => { setEditingArticle(null); setModalOpen(true); };
  const openEdit = (article) => { setEditingArticle(article); setModalOpen(true); };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-heading font-bold text-2xl text-white mb-1">Articles</h1>
          <p className="text-gray-400 text-sm">{articles.length} articles in knowledge hub</p>
        </div>
        <button onClick={openCreate} className="btn-primary" id="create-article-btn">
          <HiPlus className="w-4 h-4" />
          New Article
        </button>
      </div>

      <div className="glass-card overflow-hidden">
        {loading ? (
          <div className="p-8 text-center"><div className="spinner w-8 h-8 mx-auto" /></div>
        ) : articles.length === 0 ? (
          <div className="p-12 text-center">
            <HiBookOpen className="w-12 h-12 text-gray-700 mx-auto mb-3" />
            <p className="text-gray-400 mb-4">No articles yet.</p>
            <button onClick={openCreate} className="btn-primary btn-sm">Create First Article</button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="text-xs text-gray-500 border-b border-white/10">
                  <th className="text-left px-5 py-3 font-medium">Title</th>
                  <th className="text-left px-5 py-3 font-medium">Category</th>
                  <th className="text-left px-5 py-3 font-medium">Author</th>
                  <th className="text-left px-5 py-3 font-medium">Date</th>
                  <th className="text-right px-5 py-3 font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {articles.map((article, i) => (
                  <motion.tr
                    key={article.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: i * 0.03 }}
                    className="border-b border-white/5 hover:bg-white/3 transition-colors"
                  >
                    <td className="px-5 py-4">
                      <p className="text-sm text-white font-medium truncate max-w-xs">{article.title}</p>
                      <p className="text-xs text-gray-500">{article.read_time} min read</p>
                    </td>
                    <td className="px-5 py-4">
                      <span className="badge badge-primary text-xs">{article.category}</span>
                    </td>
                    <td className="px-5 py-4 text-sm text-gray-400">{article.author?.name || 'LexAI'}</td>
                    <td className="px-5 py-4 text-sm text-gray-500">
                      {new Date(article.created_at).toLocaleDateString()}
                    </td>
                    <td className="px-5 py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button onClick={() => openEdit(article)} className="p-2 rounded-lg hover:bg-white/10 text-primary-400 hover:text-primary-300 transition-colors">
                          <HiPencil className="w-4 h-4" />
                        </button>
                        <button onClick={() => handleDelete(article.id, article.title)} className="p-2 rounded-lg hover:bg-red-500/10 text-red-400 hover:text-red-300 transition-colors">
                          <HiTrash className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <AnimatePresence>
        {modalOpen && (
          <ArticleModal
            article={editingArticle}
            onClose={() => setModalOpen(false)}
            onSaved={fetchArticles}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

export default AdminArticles;
