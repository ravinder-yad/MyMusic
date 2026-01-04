import { useState } from 'react';
import { Search, MoreVert, Block, Delete, CheckCircle } from '@mui/icons-material';
import { useTheme } from '../../context/ThemeContext';
import clsx from 'clsx';

const Users = () => {
    const { theme } = useTheme();

    // Dummy Users Data
    const [users, setUsers] = useState([
        { id: 1, name: 'Amit Sharma', email: 'amit@example.com', role: 'User', status: 'Active', avatar: 'https://randomuser.me/api/portraits/men/1.jpg' },
        { id: 2, name: 'Priya Verma', email: 'priya@example.com', role: 'Premium', status: 'Active', avatar: 'https://randomuser.me/api/portraits/women/2.jpg' },
        { id: 3, name: 'Rahul Singh', email: 'rahul@example.com', role: 'User', status: 'Blocked', avatar: 'https://randomuser.me/api/portraits/men/3.jpg' },
        { id: 4, name: 'MyMusic Admin', email: 'admin@mymusic.com', role: 'Admin', status: 'Active', avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&q=80' },
        { id: 5, name: 'Sneha Gupta', email: 'sneha@example.com', role: 'User', status: 'Active', avatar: 'https://randomuser.me/api/portraits/women/5.jpg' },
    ]);

    const handleBlock = (id) => {
        setUsers(users.map(u => u.id === id ? { ...u, status: u.status === 'Active' ? 'Blocked' : 'Active' } : u));
    };

    const handleDelete = (id) => {
        if (window.confirm('Permanently delete this user?')) {
            setUsers(users.filter(u => u.id !== id));
        }
    };

    return (
        <div className="max-w-7xl mx-auto animate-fade-in">
            {/* Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
                <div>
                    <h2 className={clsx("text-3xl font-bold", theme === 'dark' ? "text-white" : "text-gray-900")}>
                        Users Management
                    </h2>
                    <p className="text-gray-500 text-sm mt-1">Manage user access and roles</p>
                </div>
            </div>

            {/* Users Table */}
            <div className={clsx(
                "rounded-2xl shadow-sm border overflow-hidden",
                theme === 'dark' ? "bg-[#1e2738] border-white/5" : "bg-white border-gray-100"
            )}>
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className={clsx("text-xs uppercase tracking-wider", theme === 'dark' ? "text-gray-400 border-b border-white/5" : "text-gray-500 border-b border-gray-100")}>
                                <th className="p-4 font-semibold">User</th>
                                <th className="p-4 font-semibold">Role</th>
                                <th className="p-4 font-semibold">Status</th>
                                <th className="p-4 font-semibold">Last Active</th>
                                <th className="p-4 font-semibold text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-500/10">
                            {users.map((user) => (
                                <tr key={user.id} className={clsx("group transition-colors", theme === 'dark' ? "hover:bg-white/5" : "hover:bg-gray-50")}>
                                    <td className="p-4">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-full overflow-hidden shadow-sm">
                                                <img src={user.avatar} alt="" className="w-full h-full object-cover" />
                                            </div>
                                            <div>
                                                <h5 className="font-bold text-sm">{user.name}</h5>
                                                <p className="text-xs opacity-50">{user.email}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="p-4">
                                        <span className={clsx(
                                            "px-2 py-1 rounded text-xs font-bold",
                                            user.role === 'Admin' ? "bg-purple-500/10 text-purple-500" :
                                                user.role === 'Premium' ? "bg-amber-500/10 text-amber-500" :
                                                    "bg-gray-500/10 text-gray-500"
                                        )}>
                                            {user.role}
                                        </span>
                                    </td>
                                    <td className="p-4">
                                        <span className={clsx(
                                            "flex items-center gap-1 text-xs font-bold",
                                            user.status === 'Active' ? "text-green-500" : "text-red-500"
                                        )}>
                                            {user.status === 'Active' ? <CheckCircle style={{ fontSize: 14 }} /> : <Block style={{ fontSize: 14 }} />}
                                            {user.status}
                                        </span>
                                    </td>
                                    <td className="p-4 text-xs opacity-50">
                                        Just now
                                    </td>
                                    <td className="p-4 text-right">
                                        <div className="flex items-center justify-end gap-2">
                                            <button onClick={() => handleBlock(user.id)} className={clsx("p-2 rounded-lg transition-colors text-xs font-bold", user.status === 'Active' ? "text-orange-500 hover:bg-orange-500/10" : "text-green-500 hover:bg-green-500/10")}>
                                                {user.status === 'Active' ? "Block" : "Unblock"}
                                            </button>
                                            <button onClick={() => handleDelete(user.id)} className="p-2 rounded-lg hover:bg-red-500/10 text-red-500 transition-colors">
                                                <Delete fontSize="small" />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default Users;
