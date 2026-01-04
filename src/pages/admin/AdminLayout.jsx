import { useState } from 'react';
import { Outlet, Link, useLocation, useNavigate, NavLink } from 'react-router-dom';
import {
    Dashboard, LibraryMusic, People, Settings, Logout,
    Menu, Notifications, Search, Person, DarkMode, LightMode
} from '@mui/icons-material';
import { useTheme } from '../../context/ThemeContext';
import clsx from 'clsx';

const AdminLayout = () => {
    const { theme, toggleTheme } = useTheme();
    const [sidebarOpen, setSidebarOpen] = useState(true);
    const location = useLocation();
    const navigate = useNavigate();

    const adminLinks = [
        { path: '/admin/dashboard', icon: <Dashboard />, text: 'Dashboard' },
        { path: '/admin/songs', icon: <LibraryMusic />, text: 'Songs' },
        { path: '/admin/users', icon: <People />, text: 'Users' },
        { path: '/admin/settings', icon: <Settings />, text: 'Settings' },
    ];

    const handleLogout = () => {
        // Clear auth logic here
        navigate('/');
    };

    return (
        <div className={clsx(
            "min-h-screen flex transition-colors duration-300 font-sans",
            theme === 'dark' ? "bg-[#0B0F19] text-white" : "bg-[#F7F8FA] text-gray-900"
        )}>
            {/* --- SIDEBAR --- */}
            <aside className={clsx(
                "fixed top-0 left-0 z-40 h-screen transition-transform duration-300 border-r",
                sidebarOpen ? "translate-x-0 w-64" : "-translate-x-full w-64 md:translate-x-0 md:w-20",
                theme === 'dark' ? "bg-[#131A2A] border-white/5" : "bg-white border-gray-200"
            )}>
                <div className="h-full flex flex-col">
                    {/* Logo Area */}
                    <div className="h-16 flex items-center justify-center border-b border-gray-500/10">
                        {sidebarOpen ? (
                            <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-purple-500">
                                MyMusic Admin
                            </span>
                        ) : (
                            <span className="text-xl font-bold text-purple-500">M</span>
                        )}
                    </div>

                    {/* Menu */}
                    <nav className="flex-1 py-6 px-3 space-y-1">
                        {adminLinks.map((item) => (
                            <NavLink
                                key={item.path}
                                to={item.path}
                                className={({ isActive }) => clsx(
                                    "flex items-center gap-3 px-3 py-3 rounded-xl transition-all group",
                                    isActive
                                        ? "bg-primary text-white shadow-lg shadow-primary/30"
                                        : "hover:bg-gray-500/10 opacity-70 hover:opacity-100"
                                )}
                            >
                                <span className={clsx(!sidebarOpen && "mx-auto")}>{item.icon}</span>
                                {sidebarOpen && <span className="font-medium text-sm">{item.text}</span>}
                            </NavLink>
                        ))}

                        {/* Back to App Button */}
                        <hr className="border-white/10 my-2" />
                        <NavLink
                            to="/"
                            className={clsx(
                                "flex items-center gap-3 px-3 py-3 rounded-xl text-cyan-400 hover:bg-cyan-500/10 transition-all font-bold",
                                !sidebarOpen && "justify-center"
                            )}
                        >
                            <span>←</span>
                            {sidebarOpen && <span>Back to Music App</span>}
                        </NavLink>
                    </nav>

                    {/* Logout */}
                    <div className="p-4 border-t border-gray-500/10">
                        <button
                            onClick={handleLogout}
                            className={clsx(
                                "flex items-center gap-3 w-full px-3 py-3 rounded-xl transition-all hover:bg-red-500/10 text-red-500",
                                !sidebarOpen && "justify-center"
                            )}
                        >
                            <Logout />
                            {sidebarOpen && <span className="font-medium text-sm">Logout</span>}
                        </button>
                    </div>
                </div>
            </aside>

            {/* --- MAIN CONTENT --- */}
            <div className={clsx(
                "flex-1 flex flex-col transition-all duration-300",
                sidebarOpen ? "ml-64 bg-opacity-50" : "ml-0 md:ml-20"
            )}>

                {/* --- TOP NAVBAR --- */}
                <header className={clsx(
                    "sticky top-0 z-30 h-16 px-6 flex items-center justify-between backdrop-blur-md border-b",
                    theme === 'dark' ? "bg-[#0B0F19]/80 border-white/5" : "bg-white/80 border-gray-200"
                )}>
                    <div className="flex items-center gap-4">
                        <button onClick={() => setSidebarOpen(!sidebarOpen)} className="p-2 rounded-lg hover:bg-gray-500/10">
                            <Menu />
                        </button>
                        <h2 className="text-lg font-bold capitalize hidden sm:block">
                            {location.pathname.split('/').pop() || 'Dashboard'}
                        </h2>
                    </div>

                    <div className="flex items-center gap-4">
                        <div className={clsx(
                            "hidden md:flex items-center gap-2 px-3 py-1.5 rounded-full border",
                            theme === 'dark' ? "bg-white/5 border-white/10" : "bg-gray-100 border-gray-200"
                        )}>
                            <Search fontSize="small" className="opacity-50" />
                            <input type="text" placeholder="Search..." className="bg-transparent text-sm outline-none w-32 md:w-48 placeholder-opacity-50" />
                        </div>

                        <button onClick={toggleTheme} className="p-2 rounded-full hover:bg-gray-500/10 transition-colors">
                            {theme === 'dark' ? <LightMode fontSize="small" className="text-yellow-400" /> : <DarkMode fontSize="small" className="text-gray-600" />}
                        </button>

                        <button className="relative p-2 rounded-full hover:bg-gray-500/10 transition-colors">
                            <Notifications fontSize="small" />
                            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
                        </button>

                        <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-cyan-400 to-blue-600 p-[2px]">
                            <div className="w-full h-full rounded-full bg-black/20 flex items-center justify-center overflow-hidden">
                                <img src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&q=80" alt="Admin" className="w-full h-full object-cover" />
                            </div>
                        </div>
                    </div>
                </header>

                {/* --- PAGE CONTENT --- */}
                <main className="flex-1 p-6 overflow-y-auto">
                    <Outlet />
                </main>
            </div>
        </div>
    );
};

export default AdminLayout;
