import { useState } from 'react';
import { Search, Add, Edit, Delete, PlayArrow } from '@mui/icons-material';
import { useTheme } from '../../context/ThemeContext';
import clsx from 'clsx';
import { dummyData } from '../dummyData'; // Using shared dummy data

const Songs = () => {
    const { theme } = useTheme();
    // Flatten songs from dummyData for a unified list
    const allSongs = [...dummyData.trending, ...dummyData.history.today, ...dummyData.likedSongs]
        .filter((v, i, a) => a.findIndex(t => (t.title === v.title)) === i); // Unique by title

    const [songs, setSongs] = useState(allSongs);
    const [searchTerm, setSearchTerm] = useState('');

    const filteredSongs = songs.filter(song =>
        song.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        song.artist.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const handleDelete = (id) => {
        if (window.confirm('Delete this song from database?')) {
            setSongs(songs.filter(s => s.id !== id));
        }
    };

    return (
        <div className="max-w-7xl mx-auto animate-fade-in">
            {/* Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
                <div>
                    <h2 className={clsx("text-3xl font-bold", theme === 'dark' ? "text-white" : "text-gray-900")}>
                        Songs Library
                    </h2>
                    <p className="text-gray-500 text-sm mt-1">Manage all music tracks</p>
                </div>
                <button className="bg-primary text-white px-6 py-2.5 rounded-xl font-bold shadow-lg hover:shadow-primary/40 flex items-center gap-2">
                    <Add /> Add New Song
                </button>
            </div>

            {/* Search & Filter */}
            <div className={clsx(
                "p-4 rounded-2xl mb-6 flex items-center gap-4 shadow-sm border",
                theme === 'dark' ? "bg-[#1e2738] border-white/5" : "bg-white border-gray-100"
            )}>
                <Search className="text-gray-400" />
                <input
                    type="text"
                    placeholder="Search songs by name or artist..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="bg-transparent outline-none flex-1 text-sm font-medium"
                />
            </div>

            {/* Songs Table */}
            <div className={clsx(
                "rounded-2xl shadow-sm border overflow-hidden",
                theme === 'dark' ? "bg-[#1e2738] border-white/5" : "bg-white border-gray-100"
            )}>
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className={clsx("text-xs uppercase tracking-wider", theme === 'dark' ? "text-gray-400 border-b border-white/5" : "text-gray-500 border-b border-gray-100")}>
                                <th className="p-4 font-semibold">#</th>
                                <th className="p-4 font-semibold">Track</th>
                                <th className="p-4 font-semibold">Artist</th>
                                <th className="p-4 font-semibold">Album</th>
                                <th className="p-4 font-semibold">Date Added</th>
                                <th className="p-4 font-semibold text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-500/10">
                            {filteredSongs.map((song, idx) => (
                                <tr key={song.id} className={clsx("group transition-colors", theme === 'dark' ? "hover:bg-white/5" : "hover:bg-gray-50")}>
                                    <td className="p-4 text-sm opacity-60">{idx + 1}</td>
                                    <td className="p-4">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-lg overflow-hidden relative shadow-sm">
                                                <img src={song.image} alt="" className="w-full h-full object-cover" />
                                                <div className="absolute inset-0 bg-black/30 hidden group-hover:flex items-center justify-center">
                                                    <PlayArrow className="text-white text-xs" />
                                                </div>
                                            </div>
                                            <span className="font-semibold text-sm line-clamp-1">{song.title}</span>
                                        </div>
                                    </td>
                                    <td className="p-4 text-sm opacity-80">{song.artist}</td>
                                    <td className="p-4 text-sm opacity-60">{song.album || 'Single'}</td>
                                    <td className="p-4 text-xs opacity-50">Jan 04, 2026</td>
                                    <td className="p-4 text-right">
                                        <div className="flex items-center justify-end gap-2">
                                            <button className="p-2 rounded-lg hover:bg-blue-500/10 text-blue-500 transition-colors">
                                                <Edit fontSize="small" />
                                            </button>
                                            <button onClick={() => handleDelete(song.id)} className="p-2 rounded-lg hover:bg-red-500/10 text-red-500 transition-colors">
                                                <Delete fontSize="small" />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Pagination (Fake) */}
                <div className="p-4 flex justify-between items-center border-t border-gray-500/10 text-xs opacity-60">
                    <span>Showing {filteredSongs.length} entries</span>
                    <div className="flex gap-2">
                        <button className="px-3 py-1 rounded hover:bg-gray-500/10">Prev</button>
                        <button className="px-3 py-1 rounded bg-primary text-white">1</button>
                        <button className="px-3 py-1 rounded hover:bg-gray-500/10">Next</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Songs;
