import { useState } from 'react';
import { Add, PlayArrow, MoreVert, AutoAwesome, Favorite, AccessTime, Shuffle, Delete, Edit, ArrowBack } from '@mui/icons-material';
import { useTheme } from '../context/ThemeContext';
import clsx from 'clsx';
import { dummyData } from './dummyData';
import { Link } from 'react-router-dom';

const Playlists = () => {
    const { theme } = useTheme();
    const [userPlaylists, setUserPlaylists] = useState(dummyData.allPlaylists.user);
    const [showCreateModal, setShowCreateModal] = useState(false);
    const [newPlaylistName, setNewPlaylistName] = useState('');
    const [selectedPlaylist, setSelectedPlaylist] = useState(null); // For detail view

    const handleCreatePlaylist = () => {
        if (!newPlaylistName.trim()) return;
        const newPlaylist = {
            id: Date.now(),
            name: newPlaylistName,
            count: 0,
            cover: 'https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?w=500&q=80',
            gradient: 'from-gray-500 to-gray-700'
        };
        setUserPlaylists([...userPlaylists, newPlaylist]);
        setNewPlaylistName('');
        setShowCreateModal(false);
    };

    // --- PLAYLIST DETAIL VIEW ---
    if (selectedPlaylist) {
        return (
            <div className="pb-32 px-4 md:px-8 pt-6 max-w-6xl mx-auto animate-fade-in">
                <button onClick={() => setSelectedPlaylist(null)} className={clsx("mb-6 flex items-center gap-2 font-medium hover:underline", theme === 'dark' ? "text-gray-300" : "text-gray-600")}>
                    <ArrowBack /> Back to Playlists
                </button>

                {/* Hero */}
                <div className={clsx(
                    "relative overflow-hidden rounded-[2rem] p-8 md:p-10 mb-10 shadow-2xl",
                    "bg-gradient-to-br", selectedPlaylist.gradient || 'from-indigo-600 to-purple-700'
                )}>
                    <div className="relative z-10 flex flex-col md:flex-row items-center md:items-end gap-8">
                        <div className="w-48 h-48 rounded-xl overflow-hidden shadow-2xl border-4 border-white/10">
                            {selectedPlaylist.cover === 'liked' ? (
                                <div className="w-full h-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                                    <Favorite style={{ fontSize: 60 }} className="text-white" />
                                </div>
                            ) : selectedPlaylist.cover === 'recent' ? (
                                <div className="w-full h-full bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center">
                                    <AccessTime style={{ fontSize: 60 }} className="text-white" />
                                </div>
                            ) : (
                                <img src={selectedPlaylist.cover} alt={selectedPlaylist.name} className="w-full h-full object-cover" />
                            )}
                        </div>
                        <div className="text-center md:text-left flex-1 text-white">
                            <p className="uppercase tracking-widest text-xs font-bold opacity-80 mb-2">Playlist</p>
                            <h1 className="text-4xl md:text-6xl font-black mb-4 drop-shadow-md">{selectedPlaylist.name}</h1>
                            <p className="font-medium opacity-90">{selectedPlaylist.count} Songs</p>

                            <div className="flex gap-4 mt-6 justify-center md:justify-start">
                                <button className="w-12 h-12 bg-white text-black rounded-full flex items-center justify-center hover:scale-110 transition-transform">
                                    <PlayArrow />
                                </button>
                                <button className="w-12 h-12 bg-white/20 backdrop-blur-md text-white rounded-full flex items-center justify-center hover:bg-white/30 transition-colors">
                                    <Shuffle />
                                </button>
                                {selectedPlaylist.gradient && ( // Show edit options for user playlists only (checking generic prop)
                                    <>
                                        <button className="w-12 h-12 bg-white/20 backdrop-blur-md text-white rounded-full flex items-center justify-center hover:bg-white/30 transition-colors">
                                            <Edit />
                                        </button>
                                        <button className="w-12 h-12 bg-white/20 backdrop-blur-md text-white rounded-full flex items-center justify-center hover:bg-red-500/80 transition-colors">
                                            <Delete />
                                        </button>
                                    </>
                                )}
                            </div>
                        </div>
                    </div>
                    {/* bg decoration */}
                    <div className="absolute top-0 right-0 w-96 h-96 bg-white opacity-10 blur-[100px] rounded-full translate-x-1/3 -translate-y-1/3"></div>
                </div>

                {/* Dummy Song List */}
                <div className="space-y-2">
                    {dummyData.likedSongs.slice(0, 4).map((song, idx) => (
                        <div key={idx} className={clsx(
                            "flex items-center gap-4 p-3 rounded-xl transition-all hover:bg-primary/5 cursor-pointer border border-transparent",
                            theme === 'dark' ? "hover:bg-white/5" : "hover:bg-gray-100"
                        )}>
                            <span className="w-6 text-center text-gray-400 text-sm">{idx + 1}</span>
                            <img src={song.image} alt="" className="w-12 h-12 rounded-lg object-cover" />
                            <div className="flex-1">
                                <h4 className={clsx("font-bold text-base", theme === 'dark' ? "text-white" : "text-gray-900")}>{song.title}</h4>
                                <p className="text-sm text-gray-500">{song.artist}</p>
                            </div>
                            <span className="text-sm text-gray-400">{song.duration}</span>
                            <MoreVert className="text-gray-400" fontSize="small" />
                        </div>
                    ))}
                </div>
            </div>
        );
    }

    return (
        <div className="pb-32 px-4 md:px-8 pt-6 max-w-7xl mx-auto">

            {/* --- HEADER --- */}
            <div className="flex justify-between items-end mb-8">
                <div>
                    <h2 className={clsx("text-3xl font-bold", theme === 'dark' ? "text-white" : "text-gray-900")}>
                        Your Playlists
                    </h2>
                    <p className="text-gray-500 text-sm mt-1">Your music, your vibe</p>
                </div>
                <button
                    onClick={() => setShowCreateModal(true)}
                    className="bg-primary text-white px-5 py-2.5 rounded-full font-bold shadow-lg hover:shadow-primary/40 hover:scale-105 active:scale-95 transition-all flex items-center gap-2"
                >
                    <Add /> <span className="hidden sm:inline">Create Playlist</span>
                </button>
            </div>

            {/* --- SMART PLAYLISTS --- */}
            <h3 className={clsx("text-lg font-bold mb-4 flex items-center gap-2", theme === 'dark' ? 'text-gray-200' : 'text-gray-800')}>
                <AutoAwesome fontSize="small" className="text-purple-500" /> Smart Playlists
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
                {dummyData.allPlaylists.smart.map(pl => (
                    <div key={pl.id} onClick={() => setSelectedPlaylist(pl)} className={clsx(
                        "relative h-40 rounded-2xl p-5 flex flex-col justify-end overflow-hidden cursor-pointer group shadow-lg transition-transform hover:-translate-y-1",
                        "bg-gradient-to-br", pl.gradient
                    )}>
                        <h4 className="text-white font-bold text-xl relative z-10">{pl.name}</h4>
                        <p className="text-white/80 text-sm relative z-10">{pl.count} Songs</p>

                        {/* Icon */}
                        <div className="absolute top-4 right-4 text-white/20 group-hover:text-white/40 transition-colors group-hover:scale-110 transform duration-500">
                            {pl.cover === 'liked' ? <Favorite style={{ fontSize: 60 }} /> : <AccessTime style={{ fontSize: 60 }} />}
                        </div>
                    </div>
                ))}
            </div>

            {/* --- MY PLAYLISTS --- */}
            <h3 className={clsx("text-lg font-bold mb-4", theme === 'dark' ? 'text-gray-200' : 'text-gray-800')}>
                My Collection
            </h3>

            {userPlaylists.length > 0 ? (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 mb-10">
                    {userPlaylists.map(pl => (
                        <div key={pl.id} onClick={() => setSelectedPlaylist(pl)} className="cursor-pointer group">
                            <div className="relative aspect-square rounded-2xl overflow-hidden mb-3 shadow-md group-hover:shadow-xl transition-shadow">
                                <img src={pl.cover} alt={pl.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100 backdrop-blur-[1px]">
                                    <PlayArrow className="text-white transform scale-150" />
                                </div>
                            </div>
                            <h4 className={clsx("font-bold text-base truncate", theme === 'dark' ? "text-white" : "text-gray-900")}>{pl.name}</h4>
                            <p className="text-sm text-gray-500">{pl.count} Songs</p>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="p-10 text-center border-2 border-dashed border-gray-500/20 rounded-2xl mb-10">
                    <p className="text-gray-500 mb-4">No custom playlists yet</p>
                    <button onClick={() => setShowCreateModal(true)} className="text-primary font-bold hover:underline">Create One Now</button>
                </div>
            )}

            {/* --- FEATURED PLAYLISTS --- */}
            <h3 className={clsx("text-lg font-bold mb-4", theme === 'dark' ? 'text-gray-200' : 'text-gray-800')}>
                Featured
            </h3>
            <div className="flex gap-4 overflow-x-auto pb-6 scrollbar-hide snap-x">
                {dummyData.allPlaylists.featured.map(pl => (
                    <div key={pl.id} onClick={() => setSelectedPlaylist(pl)} className="min-w-[160px] cursor-pointer snap-start">
                        <div className="w-full aspect-square rounded-xl overflow-hidden mb-2 shadow-sm">
                            <img src={pl.cover} alt={pl.name} className="w-full h-full object-cover" />
                        </div>
                        <h4 className={clsx("font-bold text-sm truncate", theme === 'dark' ? "text-white" : "text-gray-900")}>{pl.name}</h4>
                        <p className="text-xs text-gray-500">{pl.count} Songs</p>
                    </div>
                ))}
            </div>


            {/* --- CREATE MODAL --- */}
            {showCreateModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
                    <div className={clsx(
                        "w-full max-w-md rounded-3xl p-6 shadow-2xl scale-100 transition-transform",
                        theme === 'dark' ? "bg-[#1e2738] text-white" : "bg-white text-gray-900"
                    )}>
                        <h3 className="text-2xl font-bold mb-2">Create Playlist</h3>
                        <p className="text-sm opacity-60 mb-6">Give your playlist a cool name!</p>

                        <input
                            type="text"
                            placeholder="My Awesome Playlist"
                            value={newPlaylistName}
                            onChange={(e) => setNewPlaylistName(e.target.value)}
                            className={clsx(
                                "w-full px-4 py-3 rounded-xl outline-none border mb-6 transition-colors",
                                theme === 'dark' ? "bg-black/20 border-white/10 focus:border-primary" : "bg-gray-50 border-gray-200 focus:border-primary"
                            )}
                            autoFocus
                        />

                        <div className="flex gap-3 justify-end">
                            <button onClick={() => setShowCreateModal(false)} className="px-5 py-2.5 rounded-xl font-medium hover:bg-gray-500/10">Cancel</button>
                            <button onClick={handleCreatePlaylist} className="bg-primary text-white px-6 py-2.5 rounded-xl font-bold shadow-lg hover:bg-primary/90">Create</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Playlists;
