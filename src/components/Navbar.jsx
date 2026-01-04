import { useState, useRef, useEffect } from 'react';
import { Search, Notifications, Menu as MenuIcon, MenuOpen, Person, Settings, Logout, MusicNote, Close } from '@mui/icons-material';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext'; // Import useAuth
import clsx from 'clsx';
import { IconButton } from '@mui/material';
import ThemeToggle from './ThemeToggle';
import { Link, useNavigate } from 'react-router-dom';

const Navbar = ({ setMobileOpen, isSidebarCollapsed, setIsSidebarCollapsed }) => {
    const { theme } = useTheme();
    const { user, logout } = useAuth(); // Use Auth Context
    const [showProfileMenu, setShowProfileMenu] = useState(false);
    const [showNotifications, setShowNotifications] = useState(false); // Notification State
    const menuRef = useRef(null);
    const notifRef = useRef(null);
    const navigate = useNavigate();

    // Close menus when clicking outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (menuRef.current && !menuRef.current.contains(event.target)) {
                setShowProfileMenu(false);
            }
            if (notifRef.current && !notifRef.current.contains(event.target)) {
                setShowNotifications(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const handleNavigate = (path) => {
        navigate(path);
        setShowProfileMenu(false);
    };

    // Dummy Notifications
    const notifications = [
        { id: 1, text: "New song 'Animal' added to trending!", time: "2 min ago", new: true },
        { id: 2, text: "Admin updated the privacy policy.", time: "1 hour ago", new: false },
        { id: 3, text: "Welcome to MyMusic 2026! 🎧", time: "Yesterday", new: false },
    ];

    return (
        <div className={clsx(
            "sticky top-0 z-30 flex items-center justify-between px-4 py-3 lg:px-8",
            "backdrop-blur-xl border-b transition-all duration-300",
            theme === 'dark' ? "bg-darkBg/80 border-white/5" : "bg-lightBg/80 border-gray-200/50"
        )}>

            {/* --- LEFT SECTION --- */}
            <div className="flex items-center gap-4">
                <IconButton
                    onClick={() => {
                        if (window.innerWidth < 1024) {
                            setMobileOpen(true);
                        } else {
                            setIsSidebarCollapsed(!isSidebarCollapsed);
                        }
                    }}
                    sx={{ color: theme === 'dark' ? 'white' : 'black' }}
                >
                    {isSidebarCollapsed ? <Menu /> : <MenuIcon />}
                </IconButton>

                {/* --- NEW FUNKY LOGO (Visible on Mobile or when Sidebar collapsed) --- */}
                <div className="lg:hidden flex items-center gap-2 group cursor-pointer" onClick={() => navigate('/')}>
                    <div className="relative">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center text-white font-black text-xl shadow-lg shadow-purple-500/40 rotate-3 group-hover:rotate-6 transition-transform">
                            <MusicNote fontSize="medium" />
                        </div>
                        <div className="absolute -top-1 -right-1 w-3 h-3 bg-cyan-400 rounded-full border-2 border-white animate-pulse"></div>
                    </div>
                    <span className="text-2xl font-black bg-clip-text text-transparent bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 tracking-tighter">
                        My<span className="text-cyan-500">Music</span>
                    </span>
                </div>
            </div>

            {/* --- CENTER SECTION (SEARCH) --- */}
            <div className="flex-1 max-w-2xl px-4 lg:px-8 hidden md:block">
                <div className={clsx(
                    "flex items-center px-4 py-2.5 rounded-full transition-all duration-300 group",
                    theme === 'dark'
                        ? "bg-white/5 hover:bg-white/10 ring-1 ring-white/5 focus-within:ring-primary/50 focus-within:bg-black/40"
                        : "bg-black/5 hover:bg-black/10 ring-1 ring-black/5 focus-within:ring-primary/50 focus-within:bg-white"
                )}>
                    <Search className="text-gray-400 mr-3 group-focus-within:text-primary transition-colors" />
                    <input
                        type="text"
                        placeholder="Search songs, artists, albums..."
                        className={clsx(
                            "bg-transparent border-none outline-none w-full text-sm font-medium",
                            theme === 'dark' ? "text-white placeholder-gray-500" : "text-gray-800 placeholder-gray-500"
                        )}
                    />
                </div>
            </div>

            {/* --- RIGHT SECTION (CONTROLS) --- */}
            <div className="flex items-center gap-2 sm:gap-4 relative">
                <ThemeToggle />

                {/* Notification Dropdown */}
                <div ref={notifRef} className="relative">
                    <IconButton
                        onClick={() => setShowNotifications(!showNotifications)}
                        className="relative"
                    >
                        <Notifications sx={{ color: theme === 'dark' ? 'rgba(255,255,255,0.7)' : 'rgba(0,0,0,0.6)' }} />
                        <span className="absolute top-2 right-2 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white"></span>
                    </IconButton>

                    {showNotifications && (
                        <div className={clsx(
                            "absolute right-0 top-12 w-80 rounded-2xl shadow-2xl overflow-hidden animate-fade-in border z-50",
                            theme === 'dark' ? "bg-[#1e2738] border-white/10 text-white" : "bg-white border-gray-100 text-gray-800"
                        )}>
                            <div className="p-4 border-b border-gray-500/10 flex justify-between items-center">
                                <h3 className="font-bold">Notifications</h3>
                                <div className="text-xs text-primary font-bold cursor-pointer">Mark all read</div>
                            </div>
                            <div className="max-h-64 overflow-y-auto">
                                {notifications.map(notif => (
                                    <div key={notif.id} className={clsx(
                                        "p-4 border-b border-gray-500/5 hover:bg-gray-500/5 transition-colors cursor-pointer flex gap-3",
                                        notif.new && "bg-primary/5"
                                    )}>
                                        <div className="w-2 h-2 mt-2 rounded-full bg-primary shrink-0" style={{ opacity: notif.new ? 1 : 0 }}></div>
                                        <div>
                                            <p className="text-sm font-medium leading-tight mb-1">{notif.text}</p>
                                            <p className="text-xs opacity-50">{notif.time}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <div className="p-2 text-center border-t border-gray-500/10">
                                <button className="text-xs font-bold text-gray-500 hover:text-primary uppercase tracking-wider">View All</button>
                            </div>
                        </div>
                    )}
                </div>

                {/* Profile Avatar with Dropdown */}
                <div ref={menuRef} className="relative">
                    <div
                        onClick={() => setShowProfileMenu(!showProfileMenu)}
                        className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-cyan-400 p-[2px] cursor-pointer hover:scale-105 transition-transform active:scale-95 shadow-md"
                    >
                        <div className="w-full h-full rounded-full bg-gray-900 overflow-hidden">
                            <img src={user?.avatar || "https://ui-avatars.com/api/?name=User&background=random"} alt="Profile" className="w-full h-full object-cover" />
                        </div>
                    </div>

                    {/* Dropdown Menu */}
                    {showProfileMenu && (
                        <div className={clsx(
                            "absolute right-0 top-12 w-56 rounded-2xl shadow-xl overflow-hidden animate-fade-in border z-50",
                            theme === 'dark' ? "bg-[#1e2738] border-white/10 text-white" : "bg-white border-gray-100 text-gray-800"
                        )}>
                            <div className="p-4 border-b border-gray-500/10 mb-1 bg-gradient-to-r from-primary/10 to-transparent">
                                <p className="font-bold text-sm truncate">{user?.name || "Guest User"}</p>
                                <p className="text-xs opacity-60 truncate">{user?.mobile || "No Mobile"}</p>
                            </div>
                            <div className="p-1 space-y-1">
                                <button onClick={() => handleNavigate('/profile')} className="w-full text-left px-3 py-2.5 rounded-lg text-sm hover:bg-gray-500/10 flex items-center gap-3 transition-colors">
                                    <Person fontSize="small" className="text-cyan-500" /> My Profile
                                </button>
                                <button onClick={() => handleNavigate('/settings')} className="w-full text-left px-3 py-2.5 rounded-lg text-sm hover:bg-gray-500/10 flex items-center gap-3 transition-colors">
                                    <Settings fontSize="small" className="text-purple-500" /> Settings
                                </button>
                                <hr className="opacity-10 my-1" />
                                <button onClick={handleLogout} className="w-full text-left px-3 py-2.5 rounded-lg text-sm hover:bg-red-500/10 text-red-500 flex items-center gap-3 transition-colors font-medium">
                                    <Logout fontSize="small" /> Logout
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

// Simple helper component to avoid import error if MenuOpen not found in some versions
const Menu = () => (
    <svg xmlns="http://www.w3.org/2000/svg" height="24" viewBox="0 0 24 24" width="24" fill="currentColor">
        <path d="M0 0h24v24H0V0z" fill="none" /><path d="M3 18h13v-2H3v2zm0-5h10v-2H3v2zm0-7v2h13V6H3zm18 9.59L17.42 12 21 8.41 19.59 7l-5 5 5 5L21 15.59z" />
    </svg>
);

export default Navbar;
