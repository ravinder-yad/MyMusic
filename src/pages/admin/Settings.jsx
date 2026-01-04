import { useState } from 'react';
import { Save, Lock, Notifications, Language, ColorLens, CloudUpload, DeleteOutline, Logout, Visibility, VisibilityOff } from '@mui/icons-material';
import { useTheme } from '../../context/ThemeContext';
import clsx from 'clsx';

const Settings = () => {
    const { theme, toggleTheme } = useTheme();
    const [activeTab, setActiveTab] = useState('general'); // general, security, notifications
    const [showPassword, setShowPassword] = useState(false);

    const tabs = [
        { id: 'general', label: 'General', icon: <ColorLens /> },
        { id: 'security', label: 'Security', icon: <Lock /> },
        { id: 'notifications', label: 'Notifications', icon: <Notifications /> },
    ];

    return (
        <div className="max-w-5xl mx-auto animate-fade-in pb-10">
            {/* Header */}
            <div className="mb-8">
                <h2 className={clsx("text-3xl font-bold", theme === 'dark' ? "text-white" : "text-gray-900")}>
                    Settings
                </h2>
                <p className="text-gray-500 text-sm mt-1">Manage app preferences and admin account</p>
            </div>

            <div className="flex flex-col md:flex-row gap-8">
                {/* --- SIDEBAR TABS --- */}
                <div className={clsx(
                    "w-full md:w-64 flex-shrink-0 rounded-2xl p-4 self-start shadow-sm border",
                    theme === 'dark' ? "bg-[#1e2738] border-white/5" : "bg-white border-gray-100"
                )}>
                    {tabs.map(tab => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={clsx(
                                "w-full flex items-center gap-3 px-4 py-3 rounded-xl mb-2 transition-all font-medium text-sm",
                                activeTab === tab.id
                                    ? "bg-primary text-white shadow-lg shadow-primary/30"
                                    : theme === 'dark' ? "text-gray-400 hover:bg-white/5" : "text-gray-600 hover:bg-gray-100"
                            )}
                        >
                            {tab.icon}
                            {tab.label}
                        </button>
                    ))}
                    <button
                        className="w-full flex items-center gap-3 px-4 py-3 rounded-xl mt-4 text-red-500 hover:bg-red-500/10 transition-all font-medium text-sm"
                    >
                        <Logout /> Logout
                    </button>
                </div>

                {/* --- MAIN CONTENT --- */}
                <div className="flex-1">
                    {/* PROFILE CARD */}
                    <div className={clsx(
                        "rounded-2xl p-6 mb-6 shadow-sm border flex items-center gap-6",
                        theme === 'dark' ? "bg-[#1e2738] border-white/5" : "bg-white border-gray-100"
                    )}>
                        <div className="w-20 h-20 rounded-full overflow-hidden shadow-lg border-2 border-primary/20">
                            <img src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200&q=80" alt="Admin" className="w-full h-full object-cover" />
                        </div>
                        <div className="flex-1">
                            <h3 className={clsx("text-xl font-bold", theme === 'dark' ? "text-white" : "text-gray-900")}>MyMusic Admin</h3>
                            <p className="text-gray-500 text-sm">admin@mymusic.com</p>
                            <span className="inline-block mt-2 px-3 py-1 bg-purple-500/10 text-purple-500 text-xs font-bold rounded-lg border border-purple-500/20">
                                Super Admin
                            </span>
                        </div>
                        <button className={clsx("px-4 py-2 rounded-lg text-sm font-medium border transition-colors", theme === 'dark' ? "border-white/10 hover:bg-white/5" : "border-gray-200 hover:bg-gray-50")}>
                            Edit Profile
                        </button>
                    </div>

                    {/* GENERAL SETTINGS */}
                    {activeTab === 'general' && (
                        <div className="space-y-6">
                            <div className={clsx(
                                "rounded-2xl p-6 shadow-sm border",
                                theme === 'dark' ? "bg-[#1e2738] border-white/5" : "bg-white border-gray-100"
                            )}>
                                <h4 className="text-lg font-bold mb-4">App Appearance</h4>
                                <div className="space-y-4">
                                    <div className="flex items-center justify-between p-4 rounded-xl bg-gray-500/5">
                                        <div className="flex items-center gap-3">
                                            <div className="p-2 rounded-lg bg-blue-500/10 text-blue-500">
                                                <ColorLens />
                                            </div>
                                            <div>
                                                <p className="font-semibold text-sm">Theme Preference</p>
                                                <p className="text-xs text-gray-500">Switch between dark and light mode</p>
                                            </div>
                                        </div>
                                        <button
                                            onClick={toggleTheme}
                                            className={clsx(
                                                "px-4 py-2 rounded-lg text-xs font-bold transition-all",
                                                theme === 'dark' ? "bg-white text-black" : "bg-black text-white"
                                            )}
                                        >
                                            Switch to {theme === 'dark' ? 'Light' : 'Dark'}
                                        </button>
                                    </div>

                                    <div className="flex items-center justify-between p-4 rounded-xl bg-gray-500/5">
                                        <div className="flex items-center gap-3">
                                            <div className="p-2 rounded-lg bg-orange-500/10 text-orange-500">
                                                <Language />
                                            </div>
                                            <div>
                                                <p className="font-semibold text-sm">App Language</p>
                                                <p className="text-xs text-gray-500">Default language for new users</p>
                                            </div>
                                        </div>
                                        <select className={clsx("bg-transparent text-sm font-medium outline-none p-2 rounded border", theme === 'dark' ? "border-white/10" : "border-gray-300")}>
                                            <option>English (US)</option>
                                            <option>Hindi</option>
                                            <option>Spanish</option>
                                        </select>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* SECURITY SETTINGS */}
                    {activeTab === 'security' && (
                        <div className="space-y-6">
                            <div className={clsx(
                                "rounded-2xl p-6 shadow-sm border",
                                theme === 'dark' ? "bg-[#1e2738] border-white/5" : "bg-white border-gray-100"
                            )}>
                                <h4 className="text-lg font-bold mb-6">Change Password</h4>
                                <div className="space-y-4 max-w-md">
                                    <div>
                                        <label className="text-xs font-bold opacity-70 mb-1 block uppercase">Current Password</label>
                                        <div className="relative">
                                            <input
                                                type={showPassword ? 'text' : 'password'}
                                                className={clsx(
                                                    "w-full px-4 py-3 rounded-xl outline-none border transition-colors",
                                                    theme === 'dark' ? "bg-black/20 border-white/10 focus:border-primary" : "bg-gray-50 border-gray-200 focus:border-primary"
                                                )}
                                                value="password123"
                                                readOnly
                                            />
                                        </div>
                                    </div>
                                    <div>
                                        <label className="text-xs font-bold opacity-70 mb-1 block uppercase">New Password</label>
                                        <div className="relative">
                                            <input
                                                type={showPassword ? 'text' : 'password'}
                                                className={clsx(
                                                    "w-full px-4 py-3 rounded-xl outline-none border transition-colors",
                                                    theme === 'dark' ? "bg-black/20 border-white/10 focus:border-primary" : "bg-gray-50 border-gray-200 focus:border-primary"
                                                )}
                                                placeholder="Enter new password"
                                            />
                                            <button
                                                onClick={() => setShowPassword(!showPassword)}
                                                className="absolute right-3 top-1/2 -translate-y-1/2 opacity-50 hover:opacity-100"
                                            >
                                                {showPassword ? <VisibilityOff fontSize="small" /> : <Visibility fontSize="small" />}
                                            </button>
                                        </div>
                                    </div>
                                    <button className="bg-primary text-white px-6 py-2.5 rounded-xl font-bold shadow-lg hover:shadow-primary/40 flex items-center gap-2 mt-4">
                                        <Save fontSize="small" /> Update Password
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* NOTIFICATIONS SETTINGS */}
                    {activeTab === 'notifications' && (
                        <div className="space-y-6">
                            <div className={clsx(
                                "rounded-2xl p-6 shadow-sm border",
                                theme === 'dark' ? "bg-[#1e2738] border-white/5" : "bg-white border-gray-100"
                            )}>
                                <h4 className="text-lg font-bold mb-4">Email Notifications</h4>
                                <div className="space-y-4">
                                    {['New User Registration', 'Song Report Issues', 'Server Downtime Alerts', 'Weekly Analytics Report'].map((item, i) => (
                                        <div key={i} className="flex items-center justify-between p-3 hover:bg-gray-500/5 rounded-lg transition-colors">
                                            <span className="text-sm font-medium">{item}</span>
                                            <div className={clsx("w-10 h-5 rounded-full relative cursor-pointer transition-colors", i < 2 ? "bg-primary" : "bg-gray-500/30")}>
                                                <div className={clsx("w-4 h-4 bg-white rounded-full absolute top-0.5 transition-transform shadow-sm", i < 2 ? "left-[22px]" : "left-0.5")}></div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    )}

                </div>
            </div>
        </div>
    );
};

export default Settings;
