import { NavLink } from 'react-router-dom';
import {
    Home,
    Search,
    History,
    Favorite,
    LibraryMusic,
    AdminPanelSettings,
    Close,
    Settings as SettingsIcon,
    MusicNote // Import MusicNote
} from '@mui/icons-material';
import clsx from 'clsx';
import { useTheme } from '../context/ThemeContext';

const Sidebar = ({ mobileOpen, setMobileOpen, isCollapsed }) => {
    const { theme } = useTheme();

    const menuItems = [
        { text: 'Home', icon: <Home />, path: '/' },
        { text: 'Search', icon: <Search />, path: '/search' },
        { text: 'History', icon: <History />, path: '/history' },
        { text: 'Liked', icon: <Favorite />, path: '/liked' },
        { text: 'Playlist', icon: <LibraryMusic />, path: '/playlist' },
        { text: 'Admin', icon: <AdminPanelSettings />, path: '/admin/dashboard' },
    ];

    return (
        <>
            {/* Mobile Overlay */}
            <div
                className={clsx(
                    "fixed inset-0 z-40 bg-black/50 transition-opacity lg:hidden",
                    mobileOpen ? "opacity-100" : "opacity-0 pointer-events-none"
                )}
                onClick={() => setMobileOpen(false)}
            />

            {/* Sidebar Container */}
            <div className={clsx(
                "fixed inset-y-0 left-0 z-50 transform transition-all duration-300 lg:static lg:inset-auto",
                "border-r backdrop-blur-xl flex flex-col",
                theme === 'dark' ? "bg-darkCard/90 border-white/5" : "bg-white/90 border-gray-200",
                mobileOpen ? "translate-x-0 w-64" : "-translate-x-full lg:translate-x-0",
                // Desktop Collapse Width Logic
                isCollapsed ? "lg:w-20" : "lg:w-64"
            )}>
                {/* Header / Logo Area */}
                <div className={clsx(
                    "flex items-center h-20 border-b border-white/5 transition-all overflow-hidden",
                    isCollapsed ? "justify-center px-0" : "justify-between px-6"
                )}>
                    {/* NEW FUNKY LOGO (Sidebar Version) */}
                    <div className="flex items-center gap-3 group cursor-pointer">
                        <div className="relative shrink-0">
                            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center text-white font-black text-xl shadow-lg shadow-purple-500/40 rotate-3 group-hover:rotate-6 transition-transform">
                                <MusicNote fontSize="medium" />
                            </div>
                        </div>
                        <span className={clsx(
                            "text-2xl font-black bg-clip-text text-transparent bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 tracking-tighter transition-all duration-300",
                            isCollapsed ? "opacity-0 w-0" : "opacity-100"
                        )}>
                            My<span className="text-cyan-500">Music</span>
                        </span>
                    </div>

                    {/* Mobile Close Button */}
                    <button onClick={() => setMobileOpen(false)} className="lg:hidden text-gray-400 hover:text-white p-1">
                        <Close />
                    </button>
                </div>

                {/* Navigation Menu */}
                <nav className="flex-1 py-6 px-3 space-y-2 overflow-y-auto scrollbar-hide">
                    {menuItems.map((item) => (
                        <NavLink
                            key={item.text}
                            to={item.path}
                            onClick={() => setMobileOpen(false)}
                            className={({ isActive }) => clsx(
                                "flex items-center gap-4 px-3 py-3 rounded-2xl transition-all duration-200 group relative",
                                isActive
                                    ? "bg-primary text-white shadow-lg shadow-primary/30"
                                    : theme === 'dark' ? "text-gray-400 hover:bg-white/5 hover:text-white" : "text-gray-600 hover:bg-black/5 hover:text-black",
                                isCollapsed ? "justify-center" : ""
                            )}
                        >
                            {({ isActive }) => (
                                <>
                                    <span className={clsx("transition-transform duration-200", isActive && "scale-110")}>
                                        {item.icon}
                                    </span>

                                    <span className={clsx(
                                        "font-medium whitespace-nowrap transition-all duration-200 origin-left",
                                        isCollapsed ? "w-0 opacity-0 overflow-hidden" : "w-auto opacity-100"
                                    )}>
                                        {item.text}
                                    </span>

                                    {/* Tooltip for Collapsed Mode */}
                                    {isCollapsed && (
                                        <div className="absolute left-full ml-4 px-2 py-1 bg-gray-800 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-50">
                                            {item.text}
                                        </div>
                                    )}
                                </>
                            )}
                        </NavLink>
                    ))}
                </nav>

                {/* Bottom Settings Link */}
                <div className="p-3 border-t border-white/5">
                    <NavLink
                        to="/admin/settings"
                        className={({ isActive }) => clsx(
                            "flex items-center gap-4 px-3 py-3 rounded-2xl transition-all duration-200 group relative",
                            isActive
                                ? "bg-primary/10 text-primary"
                                : theme === 'dark' ? "text-gray-400 hover:bg-white/5 hover:text-white" : "text-gray-600 hover:bg-black/5 hover:text-black",
                            isCollapsed ? "justify-center" : ""
                        )}
                    >
                        {({ isActive }) => (
                            <>
                                <SettingsIcon />
                                <span className={clsx(
                                    "font-medium whitespace-nowrap transition-all duration-200",
                                    isCollapsed ? "w-0 opacity-0 overflow-hidden" : "w-auto opacity-100"
                                )}>
                                    Settings
                                </span>
                            </>
                        )}
                    </NavLink>
                </div>
            </div>
        </>
    );
};

export default Sidebar;
