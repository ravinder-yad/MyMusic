import { TrendingUp, MusicNote, People, PlaylistPlay, MoreVert } from '@mui/icons-material';
import { useTheme } from '../../context/ThemeContext';
import clsx from 'clsx';
import { dummyData } from '../dummyData'; // We can reuse song data for generic lists

const Dashboard = () => {
    const { theme } = useTheme();

    const stats = [
        { id: 1, title: 'Total Users', value: '12,450', change: '+12% this week', icon: <People />, color: 'from-blue-500 to-cyan-500' },
        { id: 2, title: 'Total Songs', value: '3,840', change: '+5% this week', icon: <MusicNote />, color: 'from-purple-500 to-pink-500' },
        { id: 3, title: 'Total Playlists', value: '890', change: '+8% this week', icon: <PlaylistPlay />, color: 'from-orange-500 to-red-500' },
        { id: 4, title: 'Active Streams', value: '1,200', change: 'Live Now', icon: <TrendingUp />, color: 'from-emerald-500 to-teal-500' },
    ];

    return (
        <div className="max-w-7xl mx-auto space-y-8 animate-fade-in">
            {/* --- STATS CARDS --- */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat) => (
                    <div key={stat.id} className={clsx(
                        "relative p-6 rounded-2xl shadow-lg overflow-hidden group hover:-translate-y-1 transition-transform",
                        theme === 'dark' ? "bg-[#1e2738]" : "bg-white"
                    )}>
                        <div className="relative z-10 flex justify-between items-start">
                            <div>
                                <p className="text-sm font-medium opacity-60 mb-1">{stat.title}</p>
                                <h3 className="text-2xl font-bold">{stat.value}</h3>
                                <div className="inline-flex items-center gap-1 mt-2 px-2 py-0.5 rounded-full bg-green-500/10 text-green-500 text-xs font-bold">
                                    {stat.change}
                                </div>
                            </div>
                            <div className={clsx(
                                "w-12 h-12 rounded-xl flex items-center justify-center text-white shadow-lg bg-gradient-to-br",
                                stat.color
                            )}>
                                {stat.icon}
                            </div>
                        </div>
                        {/* Blob decoration */}
                        <div className={clsx("absolute -bottom-4 -right-4 w-24 h-24 rounded-full opacity-10 bg-gradient-to-br", stat.color)}></div>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* --- RECENT ACTIVITY aka Trending Songs (Placeholder Chart) --- */}
                <div className={clsx(
                    "lg:col-span-2 rounded-2xl p-6 shadow-sm border",
                    theme === 'dark' ? "bg-[#1e2738] border-white/5" : "bg-white border-gray-100"
                )}>
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="font-bold text-lg">Platform Analytics</h3>
                        <select className={clsx("text-xs outline-none p-2 rounded-lg cursor-pointer", theme === 'dark' ? "bg-black/20" : "bg-gray-100")}>
                            <option>This Week</option>
                            <option>This Month</option>
                        </select>
                    </div>

                    {/* Fake Chart Bars */}
                    <div className="h-64 flex items-end justify-between gap-2 md:gap-4">
                        {[40, 60, 45, 80, 55, 70, 90, 65, 50, 75, 60, 85].map((h, i) => (
                            <div key={i} className="w-full flex flex-col justify-end group">
                                <div
                                    className="bg-primary/80 rounded-t-lg transition-all duration-500 group-hover:bg-primary"
                                    style={{ height: `${h}%` }}
                                ></div>
                                <span className="text-[10px] text-center mt-2 opacity-50 hidden sm:block">Oct {i + 1}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* --- QUICK ACTIONS / RECENT USERS --- */}
                <div className={clsx(
                    "rounded-2xl p-6 shadow-sm border flex flex-col",
                    theme === 'dark' ? "bg-[#1e2738] border-white/5" : "bg-white border-gray-100"
                )}>
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="font-bold text-lg">Recent Users</h3>
                        <button className="text-primary text-xs font-bold hover:underline">View All</button>
                    </div>

                    <div className="flex-1 space-y-4 overflow-y-auto pr-2 max-h-[300px] scrollbar-thin">
                        {[1, 2, 3, 4, 5].map((u) => (
                            <div key={u} className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-gray-500/20 overflow-hidden">
                                    <img src={`https://randomuser.me/api/portraits/thumb/men/${u + 10}.jpg`} alt="User" className="w-full h-full object-cover" />
                                </div>
                                <div className="flex-1">
                                    <h5 className="font-bold text-sm">User {u}</h5>
                                    <p className="text-xs opacity-50">Example User</p>
                                </div>
                                <span className="text-[10px] font-bold px-2 py-1 rounded bg-green-500/10 text-green-500">Active</span>
                            </div>
                        ))}
                    </div>

                    <button className="w-full mt-6 py-3 rounded-xl border border-dashed border-gray-500/30 text-sm font-medium hover:bg-gray-500/5 transition-colors">
                        + Add New Admin
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
