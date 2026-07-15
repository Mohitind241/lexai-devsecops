import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { HiSearch, HiTrash, HiUsers } from 'react-icons/hi';
import { adminService } from '../../services';
import toast from 'react-hot-toast';
import { format } from 'date-fns';

const AdminUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [pagination, setPagination] = useState({});
  const [deletingId, setDeletingId] = useState(null);

  const fetchUsers = async (params = {}) => {
    setLoading(true);
    try {
      const { data } = await adminService.getUsers({
        page: 1, limit: 20,
        search: params.search || undefined,
      });
      setUsers(data.data.users);
      setPagination(data.data.pagination);
    } catch (err) {
      toast.error('Failed to load users.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchUsers(); }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    fetchUsers({ search });
  };

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Delete user "${name}"? This action cannot be undone.`)) return;
    setDeletingId(id);
    try {
      await adminService.deleteUser(id);
      setUsers((prev) => prev.filter((u) => u.id !== id));
      toast.success(`User "${name}" deleted.`);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to delete user.');
    } finally {
      setDeletingId(null);
    }
  };

  const handleRoleUpdate = async (id, newRole) => {
    try {
      await adminService.updateUserRole(id, newRole);
      setUsers((prev) => prev.map((u) => u.id === id ? { ...u, role: newRole } : u));
      toast.success('Role updated.');
    } catch {
      toast.error('Failed to update role.');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-heading font-bold text-2xl text-white mb-1">User Management</h1>
          <p className="text-gray-400 text-sm">
            {pagination.total ?? 0} total users
          </p>
        </div>

        <form onSubmit={handleSearch} className="flex gap-2">
          <div className="relative">
            <HiSearch className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search users..."
              className="input-field pl-9 text-sm py-2"
              id="admin-user-search"
            />
          </div>
          <button type="submit" className="btn-primary btn-sm text-sm">Search</button>
        </form>
      </div>

      <div className="glass-card overflow-hidden">
        {loading ? (
          <div className="p-8 text-center">
            <div className="spinner w-8 h-8 mx-auto" />
          </div>
        ) : users.length === 0 ? (
          <div className="p-12 text-center">
            <HiUsers className="w-12 h-12 text-gray-700 mx-auto mb-3" />
            <p className="text-gray-400">No users found.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="text-xs text-gray-500 border-b border-white/10 bg-white/2">
                  <th className="text-left px-5 py-3 font-medium">User</th>
                  <th className="text-left px-5 py-3 font-medium">Role</th>
                  <th className="text-left px-5 py-3 font-medium">Joined</th>
                  <th className="text-right px-5 py-3 font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user, i) => (
                  <motion.tr
                    key={user.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: i * 0.03 }}
                    className="border-b border-white/5 hover:bg-white/3 transition-colors"
                  >
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-500 to-accent-600 flex items-center justify-center text-xs font-bold text-white">
                          {user.name?.charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <p className="text-sm text-white font-medium">{user.name}</p>
                          <p className="text-xs text-gray-500">{user.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-4">
                      <select
                        value={user.role}
                        onChange={(e) => handleRoleUpdate(user.id, e.target.value)}
                        className={`text-xs px-2 py-1 rounded-lg border font-medium bg-transparent transition-colors cursor-pointer ${
                          user.role === 'admin' ? 'text-accent-300 border-accent-500/30' :
                          user.role === 'lawyer' ? 'text-gold-300 border-gold-500/30' :
                          'text-primary-300 border-primary-500/30'
                        }`}
                      >
                        <option value="user" className="bg-dark-700">user</option>
                        <option value="lawyer" className="bg-dark-700">lawyer</option>
                        <option value="admin" className="bg-dark-700">admin</option>
                      </select>
                    </td>
                    <td className="px-5 py-4 text-sm text-gray-400">
                      {format(new Date(user.created_at), 'MMM d, yyyy')}
                    </td>
                    <td className="px-5 py-4 text-right">
                      {user.role !== 'admin' && (
                        <button
                          onClick={() => handleDelete(user.id, user.name)}
                          disabled={deletingId === user.id}
                          className="btn-danger btn-sm text-xs"
                          id={`delete-user-${user.id}`}
                        >
                          {deletingId === user.id ? <div className="spinner w-3 h-3" /> : <HiTrash className="w-3.5 h-3.5" />}
                          Delete
                        </button>
                      )}
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminUsers;
