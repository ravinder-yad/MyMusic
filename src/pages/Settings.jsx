import { useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import clsx from 'clsx';
import { Notifications, Lock, Person, Language, DarkMode, VolumeUp } from '@mui/icons-material';

const Settings = () => {
    const { theme, toggleTheme } = useTheme();
    const [activeTab, setActiveTab] = useState('general');

    const tabs = [
        { id: 'general', label: 'General', icon: <Person /> },
        { id: 'security', label: 'Security', icon: <Lock /> },
        { id: 'notifications', label: 'Notifications', icon: <Notifications /> },
    ];

    return (
        <div className="p-6 md:p-10 max-w-5xl mx-auto pb-32 animate-fade-in">
            <h1 className={clsx("text-3xl font-bold mb-8", theme === 'dark' ? "text-white" : "text-gray-900")}>
                Settings
            </h1>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                {/* Sidebar Tabs */}
                <div className="space-y-2">
                    {tabs.map(tab => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={clsx(
                                "w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all text-sm",
                                activeTab === tab.id
                                    ? "bg-primary text-white shadow-lg shadow-primary/30"
                                    : theme === 'dark' ? "text-gray-400 hover:bg-white/5 hover:text-white" : "text-gray-600 hover:bg-black/5 hover:text-black"
                            )}
                        >
                            {tab.icon}
                            {tab.label}
                        </button>
                    ))}
                </div>

                {/* Content Area */}
                <div className="md:col-span-3">
                    <div className={clsx(
                        "rounded-3xl p-6 md:p-8 shadow-sm border min-h-[500px]",
                        theme === 'dark' ? "bg-white/5 border-white/5" : "bg-white border-gray-100"
                    )}>

                        {/* --- GENERAL TAB --- */}
                        {activeTab === 'general' && (
                            <div className="space-y-8 animate-fade-in">
                                <h2 className={clsx("text-xl font-bold border-b pb-4", theme === 'dark' ? "border-white/10 text-white" : "border-gray-100 text-gray-800")}>
                                    General Preferences
                                </h2>

                                {/* Theme */}
                                <div className="flex items-center justify-between">
                                    <div className="flex gap-4">
                                        <div className={clsx("w-10 h-10 rounded-full flex items-center justify-center", theme === 'dark' ? "bg-white/10" : "bg-gray-100")}>
                                            <DarkMode className="text-gray-500" />
                                        </div>
                                        <div>
                                            <h3 className={clsx("font-medium", theme === 'dark' ? "text-white" : "text-gray-900")}>Appearance</h3>
                                            <p className="text-sm opacity-60">Customize how the app looks</p>
                                        </div>
                                    </div>
                                    <button
                                        onClick={toggleTheme}
                                        className={clsx(
                                            "px-4 py-2 rounded-lg text-sm font-medium border transition-all",
                                            theme === 'dark' ? "border-white/20 hover:bg-white/10 text-white" : "border-gray-200 hover:bg-gray-50 text-gray-800"
                                        )}
                                    >
                                        {theme === 'dark' ? 'Switch to Light' : 'Switch to Dark'}
                                    </button>
                                </div>

                                {/* Language */}
                                <div className="flex items-center justify-between">
                                    <div className="flex gap-4">
                                        <div className={clsx("w-10 h-10 rounded-full flex items-center justify-center", theme === 'dark' ? "bg-white/10" : "bg-gray-100")}>
                                            <Language className="text-gray-500" />
                                        </div>
                                        <div>
                                            <h3 className={clsx("font-medium", theme === 'dark' ? "text-white" : "text-gray-900")}>Language</h3>
                                            <p className="text-sm opacity-60">Change your preferred language</p>
                                        </div>
                                    </div>
                                    <select className={clsx(
                                        "px-4 py-2 rounded-lg text-sm font-medium border bg-transparent outline-none cursor-pointer",
                                        theme === 'dark' ? "border-white/20 text-white" : "border-gray-200 text-gray-800"
                                    )}>
                                        <option value="en">English (US)</option>
                                        <option value="hi">Hindi (India)</option>
                                        <option value="es">Spanish</option>
                                    </select>
                                </div>

                                {/* Audio Quality */}
                                <div className="flex items-center justify-between">
                                    <div className="flex gap-4">
                                        <div className={clsx("w-10 h-10 rounded-full flex items-center justify-center", theme === 'dark' ? "bg-white/10" : "bg-gray-100")}>
                                            <VolumeUp className="text-gray-500" />
                                        </div>
                                        <div>
                                            <h3 className={clsx("font-medium", theme === 'dark' ? "text-white" : "text-gray-900")}>Streaming Quality</h3>
                                            <p className="text-sm opacity-60">Adjust audio playback quality</p>
                                        </div>
                                    </div>
                                    <select className={clsx(
                                        "px-4 py-2 rounded-lg text-sm font-medium border bg-transparent outline-none cursor-pointer",
                                        theme === 'dark' ? "border-white/20 text-white" : "border-gray-200 text-gray-800"
                                    )}>
                                        <option>High (320kbps)</option>
                                        <option>Normal (128kbps)</option>
                                        <option>Data Saver</option>
                                    </select>
                                </div>
                            </div>
                        )}

                        {/* --- SECURITY TAB --- */}
                        {activeTab === 'security' && (
                            <div className="space-y-8 animate-fade-in">
                                <h2 className={clsx("text-xl font-bold border-b pb-4", theme === 'dark' ? "border-white/10 text-white" : "border-gray-100 text-gray-800")}>
                                    Security & Login
                                </h2>

                                <div className="space-y-4">
                                    <div>
                                        <label className="block text-sm font-medium mb-1 opacity-70">Current Password</label>
                                        <input type="password" placeholder="••••••••" className={clsx(
                                            "w-full px-4 py-3 rounded-xl outline-none focus:ring-2 focus:ring-primary/50",
                                            theme === 'dark' ? "bg-white/5 border border-white/10 text-white" : "bg-gray-50 border border-gray-200 text-gray-900"
                                        )} />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium mb-1 opacity-70">New Password</label>
                                        <input type="password" placeholder="••••••••" className={clsx(
                                            "w-full px-4 py-3 rounded-xl outline-none focus:ring-2 focus:ring-primary/50",
                                            theme === 'dark' ? "bg-white/5 border border-white/10 text-white" : "bg-gray-50 border border-gray-200 text-gray-900"
                                        )} />
                                    </div>
                                    <button className="bg-primary text-white px-6 py-3 rounded-xl font-bold shadow-lg shadow-primary/20 hover:bg-primary/90 transition-colors">
                                        Update Password
                                    </button>
                                </div>
                            </div>
                        )}

                        {/* --- NOTIFICATIONS TAB --- */}
                        {activeTab === 'notifications' && (
                            <div className="space-y-8 animate-fade-in">
                                <h2 className={clsx("text-xl font-bold border-b pb-4", theme === 'dark' ? "border-white/10 text-white" : "border-gray-100 text-gray-800")}>
                                    Notification Settings
                                </h2>

                                <div className="space-y-4">
                                    {['Email Notifications', 'Push Notifications', 'New Followers', 'Product Updates'].map((item, idx) => (
                                        <div key={idx} className="flex items-center justify-between p-3 rounded-xl hover:bg-white/5 transition-colors">
                                            <span className={clsx("font-medium", theme === 'dark' ? "text-white" : "text-gray-900")}>{item}</span>
                                            <label className="relative inline-flex items-center cursor-pointer">
                                                <input type="checkbox" className="sr-only peer" defaultChecked />
                                                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary/30 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                                            </label>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                    </div>
                </div>
            </div>
        </div>
    );
};

export default Settings;
