import { Edit, Settings, Share, AccessTime, MusicNote, Favorite } from '@mui/icons-material';
import { useTheme } from '../context/ThemeContext';
import clsx from 'clsx';
import { dummyData } from './dummyData';

import { useNavigate } from 'react-router-dom';

const Profile = () => {
    const { theme } = useTheme();
    const navigate = useNavigate();

    const stats = [
        { label: 'Followers', value: '2.5k' },
        { label: 'Following', value: '150' },
        { label: 'Playlists', value: '12' },
    ];

    return (
        <div className="pb-32 px-4 md:px-8 pt-6 animate-fade-in max-w-6xl mx-auto">

            {/* --- HERO / WALL --- */}
            <div className="relative mb-24 md:mb-20">
                {/* Banner Image */}
                <div className="h-48 md:h-64 rounded-[2rem] overflow-hidden relative shadow-lg">
                    <img
                        src="https://images.unsplash.com/photo-1514525253440-b393452e8d26?w=1200&q=80"
                        alt="Cover"
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                    <button className="absolute top-4 right-4 bg-black/40 backdrop-blur-md text-white px-4 py-2 rounded-xl text-sm font-bold flex items-center gap-2 hover:bg-black/60 transition-colors border border-white/20">
                        <Edit fontSize="small" /> Edit Cover
                    </button>
                </div>

                {/* Profile Info Card (Overlapping) */}
                <div className="absolute bottom-0 left-6 right-6 translate-y-1/2 flex flex-col md:flex-row items-end md:items-center gap-6">
                    {/* Avatar */}
                    <div className="relative group">
                        <div className="w-32 h-32 md:w-40 md:h-40 rounded-full border-4 border-white shadow-2xl overflow-hidden bg-gray-900">
                            <img src="https://ui-avatars.com/api/?name=User&background=random&size=256" alt="Profile" className="w-full h-full object-cover" />
                        </div>
                        <button className="absolute inset-0 bg-black/40 rounded-full opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white backdrop-blur-[1px]">
                            <Edit />
                        </button>
                    </div>

                    {/* Info */}
                    <div className="flex-1 pb-2 md:pb-0 text-center md:text-left pt-16 md:pt-0">
                        <h1 className={clsx("text-3xl md:text-4xl font-black mb-1", theme === 'dark' ? "text-white" : "text-gray-900")}>
                            Amit Sharma
                        </h1>
                        <p className={clsx("font-medium mb-4 flex items-center justify-center md:justify-start gap-2", theme === 'dark' ? "text-gray-400" : "text-gray-600")}>
                            <span className="text-primary">@amit_music_lover</span> • 🇮🇳 India
                        </p>

                        {/* Stats Row */}
                        <div className="flex items-center justify-center md:justify-start gap-6 md:gap-10">
                            {stats.map((stat, idx) => (
                                <div key={idx} className="text-center md:text-left">
                                    <span className={clsx("block text-xl font-bold", theme === 'dark' ? "text-white" : "text-gray-900")}>{stat.value}</span>
                                    <span className="text-xs uppercase tracking-wider opacity-60 font-semibold">{stat.label}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Actions */}
                    <div className="flex gap-3 mb-2 md:mb-0">
                        <button className="bg-primary text-white px-6 py-2.5 rounded-full font-bold shadow-lg shadow-primary/30 hover:shadow-primary/50 hover:scale-105 active:scale-95 transition-all">
                            Edit Profile
                        </button>
                        <button className={clsx(
                            "p-2.5 rounded-full border transition-all hover:scale-105 active:scale-95",
                            theme === 'dark' ? "bg-white/10 border-white/10 text-white" : "bg-white border-gray-200 text-gray-700"
                        )}>
                            <Share />
                        </button>
                        <button
                            onClick={() => navigate('/settings')}
                            className={clsx(
                                "p-2.5 rounded-full border transition-all hover:scale-105 active:scale-95",
                                theme === 'dark' ? "bg-white/10 border-white/10 text-white" : "bg-white border-gray-200 text-gray-700"
                            )}
                        >
                            <Settings />
                        </button>
                    </div>
                </div>
            </div>

            {/* --- CONTENT SECTION --- */}
            <div className="mt-28 md:mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">

                {/* Left: Music DNA */}
                <div className="md:col-span-1 space-y-6">
                    <div className={clsx(
                        "rounded-2xl p-6 shadow-sm border",
                        theme === 'dark' ? "bg-white/5 border-white/5" : "bg-white border-gray-100"
                    )}>
                        <h3 className={clsx("font-bold text-lg mb-4 flex items-center gap-2", theme === 'dark' ? "text-white" : "text-gray-900")}>
                            <MusicNote className="text-primary" /> Music DNA
                        </h3>
                        <div className="space-y-4">
                            <div>
                                <div className="flex justify-between text-sm mb-1 opacity-80">
                                    <span>Top Genre</span>
                                    <span className="font-bold">Bollywood Pop</span>
                                </div>
                                <div className="h-1.5 w-full bg-gray-500/10 rounded-full overflow-hidden">
                                    <div className="h-full bg-gradient-to-r from-purple-500 to-pink-500 w-[85%] rounded-full"></div>
                                </div>
                            </div>
                            <div>
                                <div className="flex justify-between text-sm mb-1 opacity-80">
                                    <span>Vibe</span>
                                    <span className="font-bold">Romantic & Chill</span>
                                </div>
                                <div className="h-1.5 w-full bg-gray-500/10 rounded-full overflow-hidden">
                                    <div className="h-full bg-gradient-to-r from-blue-500 to-cyan-500 w-[60%] rounded-full"></div>
                                </div>
                            </div>
                            <div className="pt-4 border-t border-dashed border-gray-500/20">
                                <div className="flex items-center gap-3 mb-2">
                                    <AccessTime fontSize="small" className="opacity-50" />
                                    <span className="text-sm font-medium opacity-80">Total Listening Time</span>
                                </div>
                                <p className={clsx("text-2xl font-black", theme === 'dark' ? "text-white" : "text-gray-900")}>
                                    128 <span className="text-lg font-normal opacity-60">Hrs</span>
                                    <span className="text-sm font-normal opacity-40 ml-2">this year</span>
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className={clsx(
                        "rounded-2xl p-6 shadow-sm border",
                        theme === 'dark' ? "bg-white/5 border-white/5" : "bg-white border-gray-100"
                    )}>
                        <h3 className={clsx("font-bold text-lg mb-4", theme === 'dark' ? "text-white" : "text-gray-900")}>
                            Top Artists
                        </h3>
                        <div className="flex flex-wrap gap-3">
                            {dummyData.artists.slice(0, 4).map(artist => (
                                <div key={artist.id} className="relative w-14 h-14 rounded-full overflow-hidden border-2 border-transparent hover:border-primary transition-all cursor-pointer" title={artist.name}>
                                    <img src={artist.image} alt={artist.name} className="w-full h-full object-cover" />
                                </div>
                            ))}
                            <div className="w-14 h-14 rounded-full bg-gray-500/10 flex items-center justify-center text-xs font-bold cursor-pointer hover:bg-gray-500/20">
                                +10
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right: Public Playlists */}
                <div className="md:col-span-2">
                    <h3 className={clsx("font-bold text-2xl mb-6", theme === 'dark' ? "text-white" : "text-gray-900")}>
                        Public Playlists
                    </h3>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {dummyData.allPlaylists.user.map(pl => (
                            <div key={pl.id} className={clsx(
                                "flex items-center gap-4 p-4 rounded-2xl group cursor-pointer border transition-all hover:scale-[1.02]",
                                theme === 'dark' ? "bg-white/5 border-white/5 hover:bg-white/10" : "bg-white border-gray-100 shadow-sm hover:shadow-md"
                            )}>
                                <div className="w-20 h-20 rounded-xl overflow-hidden shadow-md relative">
                                    <img src={pl.cover} alt={pl.name} className="w-full h-full object-cover" />
                                    <div className="absolute inset-0 bg-black/30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                        <Favorite className="text-white text-sm" />
                                    </div>
                                </div>
                                <div>
                                    <h4 className={clsx("font-bold text-lg", theme === 'dark' ? "text-white" : "text-gray-900")}>{pl.name}</h4>
                                    <p className="text-sm opacity-60 mb-2">{pl.count} Songs</p>
                                    <div className="flex gap-2">
                                        <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-primary/10 text-primary">Public</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                        <div className={clsx(
                            "flex items-center justify-center gap-2 p-4 rounded-2xl cursor-pointer border-2 border-dashed transition-all",
                            theme === 'dark' ? "border-white/10 text-gray-400 hover:border-white/30 hover:text-white" : "border-gray-200 text-gray-500 hover:border-primary/50 hover:text-primary"
                        )}>
                            <div className="text-center py-4">
                                <span className="block text-2xl mb-1">+</span>
                                <span className="font-bold text-sm">Create New</span>
                            </div>
                        </div>
                    </div>
                </div>

            </div>

        </div>
    );
};

export default Profile;
