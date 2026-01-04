import { useState, useEffect } from 'react';
import { Search as SearchIcon, Close, History, TrendingUp, PlayArrow, Pause, FavoriteBorder } from '@mui/icons-material';
import { useTheme } from '../context/ThemeContext';
import clsx from 'clsx';
import dummyData from '../data/musicData.json';
import { useAuth } from '../context/AuthContext';

const Search = () => {
    const { theme } = useTheme();
    const { user } = useAuth(); // Attempt to get auth state, but we support guest too
    const [query, setQuery] = useState('');
    const [songs, setSongs] = useState([]);
    const [loading, setLoading] = useState(false);
    const [currentlyPlaying, setCurrentlyPlaying] = useState(null);
    const [audio] = useState(new Audio());

    // Initialize history from LocalStorage to support Guests
    const [searchHistory, setSearchHistory] = useState(() => {
        const saved = localStorage.getItem('searchHistory');
        return saved ? JSON.parse(saved) : ["Arijit Singh", "Trending"];
    });

    // --- LOCAL SEARCH LOGIC ---
    const searchSongs = async () => {
        setLoading(true);
        // Simulate local latency for realistic feel
        setTimeout(() => {
            if (query.length > 0) {
                const lowerQ = query.toLowerCase();
                const filtered = dummyData.filter(song =>
                    song.title.toLowerCase().includes(lowerQ) ||
                    song.artist.toLowerCase().includes(lowerQ) ||
                    song.category.toLowerCase().includes(lowerQ)
                );
                setSongs(filtered);
            } else {
                setSongs([]);
            }
            setLoading(false);
        }, 300);
    };

    // --- DEBOUNCE ---
    useEffect(() => {
        const delayDebounceFn = setTimeout(() => {
            if (query.length > 0) {
                searchSongs();
            } else {
                setSongs([]);
            }
        }, 300);

        return () => clearTimeout(delayDebounceFn);
    }, [query]);

    // --- AUDIO PLAYBACK ---
    const togglePlay = (previewUrl) => {
        if (!previewUrl) return;

        if (currentlyPlaying === previewUrl) {
            audio.pause();
            setCurrentlyPlaying(null);
        } else {
            // Stop any previous
            audio.pause();
            audio.src = previewUrl;
            audio.play().catch(e => console.error("Playback error:", e));
            setCurrentlyPlaying(previewUrl);
        }
    };

    // Cleanup audio
    useEffect(() => {
        return () => {
            audio.pause();
            audio.src = "";
        };
    }, []);

    const handleClear = () => {
        setQuery('');
        setSongs([]);
    };

    const saveLocalHistory = (text) => {
        setSearchHistory(prev => {
            const newHist = [text, ...prev.filter(i => i !== text)].slice(0, 10);
            localStorage.setItem('searchHistory', JSON.stringify(newHist));
            return newHist;
        });
    };

    const handleHistoryClick = (item) => {
        setQuery(item);
        // useEffect will trigger search
    };

    return (
        <div className="pb-32 px-4 md:px-8 pt-6 max-w-7xl mx-auto min-h-screen">
            {/* --- SEARCH BAR --- */}
            <div className="relative mb-8 group sticky top-20 z-20">
                <div className={clsx(
                    "flex items-center px-6 py-4 rounded-full shadow-2xl transition-all duration-300",
                    theme === 'dark'
                        ? "bg-[#1e2738] border border-white/10 focus-within:ring-2 focus-within:ring-primary/50"
                        : "bg-white border border-gray-200 focus-within:ring-2 focus-within:ring-primary/50"
                )}>
                    <SearchIcon className={clsx("text-2xl mr-4", theme === 'dark' ? "text-gray-400" : "text-gray-500")} />
                    <input
                        type="text"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="Search for 'Arijit Singh', 'Haryanvi', 'Lo-Fi'..."
                        className={clsx(
                            "bg-transparent border-none outline-none w-full text-lg font-medium",
                            theme === 'dark' ? "text-white placeholder-gray-500" : "text-gray-900 placeholder-gray-400"
                        )}
                        autoFocus
                    />
                    {query && (
                        <button onClick={handleClear} className="p-1 hover:bg-white/10 rounded-full transition-colors">
                            <Close className={theme === 'dark' ? "text-gray-400" : "text-gray-500"} />
                        </button>
                    )}
                </div>
            </div>

            {/* --- CONTENT AREA --- */}
            {!query && songs.length === 0 ? (
                <div className="space-y-10 animate-fade-in px-2">
                    {/* --- HISTORY --- */}
                    {searchHistory.length > 0 && (
                        <section>
                            <h3 className={clsx("text-lg font-bold mb-4 flex items-center gap-2", theme === 'dark' ? 'text-gray-200' : 'text-gray-800')}>
                                <History className="text-primary" fontSize="small" /> Recent Searches
                            </h3>
                            <div className="flex flex-wrap gap-3">
                                {searchHistory.map((item, idx) => (
                                    <button
                                        key={idx}
                                        onClick={() => handleHistoryClick(item)}
                                        className={clsx(
                                            "px-5 py-2 rounded-full text-sm font-semibold transition-all hover:scale-105 active:scale-95 shadow-sm",
                                            theme === 'dark'
                                                ? "bg-white/5 hover:bg-white/10 text-gray-300 border border-white/5"
                                                : "bg-gray-100 hover:bg-gray-200 text-gray-700"
                                        )}
                                    >
                                        {item}
                                    </button>
                                ))}
                            </div>
                        </section>
                    )}

                    {/* --- CATEGORIES --- */}
                    <section>
                        <h3 className={clsx("text-lg font-bold mb-4 flex items-center gap-2", theme === 'dark' ? 'text-gray-200' : 'text-gray-800')}>
                            <TrendingUp className="text-cyan-500" fontSize="small" /> Browse Categories
                        </h3>
                        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
                            {dummyData.reduce((unique, item) => {
                                // Extract unique categories from musicData for display
                                const exists = unique.find(u => u.name === item.category);
                                if (!exists) {
                                    unique.push({
                                        id: item.id,
                                        name: item.category,
                                        color: "from-purple-500 to-indigo-600" // Default color for now
                                    });
                                }
                                return unique;
                            }, []).map((cat) => (
                                <div key={cat.id}
                                    onClick={() => handleHistoryClick(cat.name)}
                                    className={clsx(
                                        "h-32 rounded-2xl p-4 flex flex-col justify-end relative overflow-hidden cursor-pointer hover:scale-105 transition-transform shadow-lg group",
                                        "bg-gradient-to-br", cat.color
                                    )}>
                                    <span className="text-white font-bold text-xl relative z-10 capitalize">{cat.name}</span>
                                    <div className="absolute -top-4 -right-4 w-20 h-20 bg-white/20 rounded-full blur-xl group-hover:scale-150 transition-transform"></div>
                                </div>
                            ))}
                        </div>
                    </section>
                </div>
            ) : (
                <div className="space-y-6">
                    {/* --- LOADING --- */}
                    {loading && (
                        <div className="flex justify-center py-20">
                            <div className="relative">
                                <div className="h-12 w-12 border-4 border-gray-200 rounded-full"></div>
                                <div className="absolute top-0 left-0 h-12 w-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
                            </div>
                        </div>
                    )}

                    {/* --- RESULTS --- */}
                    {!loading && songs.length > 0 && (
                        <div className="grid grid-cols-1 gap-3">
                            <h3 className={clsx("text-xl font-bold mb-2 ml-1", theme === 'dark' ? 'text-white' : 'text-gray-900')}>
                                Top Results
                            </h3>
                            {songs.map(song => (
                                <div key={song.id} className={clsx(
                                    "flex items-center gap-4 p-3 rounded-2xl transition-all cursor-pointer group hover:scale-[1.01]",
                                    theme === 'dark'
                                        ? "bg-white/5 hover:bg-white/10 border border-white/5"
                                        : "bg-white hover:shadow-lg border border-gray-100",
                                    currentlyPlaying === song.audioFile && (theme === 'dark' ? "bg-primary/20 border-primary/30" : "bg-primary/5 border-primary/20")
                                )}>
                                    {/* Image */}
                                    <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-xl overflow-hidden shrink-0 shadow-lg group-hover:shadow-2xl transition-all" onClick={() => togglePlay(song.audioFile)}>
                                        <img src={song.songImage} alt={song.title} className="w-full h-full object-cover" />
                                        <div className={clsx(
                                            "absolute inset-0 bg-black/40 flex items-center justify-center transition-opacity",
                                            currentlyPlaying === song.audioFile ? "opacity-100" : "opacity-0 group-hover:opacity-100"
                                        )}>
                                            {currentlyPlaying === song.audioFile
                                                ? <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center animate-pulse"><Pause className="text-white text-lg" /></div>
                                                : <div className="w-8 h-8 bg-white/30 backdrop-blur-sm rounded-full flex items-center justify-center"><PlayArrow className="text-white text-lg" /></div>
                                            }
                                        </div>
                                    </div>

                                    {/* Info */}
                                    <div className="flex-1 min-w-0" onClick={() => togglePlay(song.audioFile)}>
                                        <h4 className={clsx("font-extrabold text-base sm:text-lg leading-tight mb-1 truncate",
                                            theme === 'dark' ? "text-white" : "text-gray-900",
                                            currentlyPlaying === song.audioFile && "text-primary"
                                        )}>
                                            {song.title}
                                        </h4>
                                        <p className={clsx("text-sm truncate", theme === 'dark' ? "text-gray-400" : "text-gray-500")}>
                                            {song.artist} • {song.album}
                                        </p>
                                    </div>

                                    {/* Actions */}
                                    <div className="flex items-center gap-2 sm:gap-4 pr-2">
                                        {/* Visualizer (Fake) if playing */}
                                        {currentlyPlaying === song.audioFile && (
                                            <div className="hidden sm:flex gap-1 h-4 items-end">
                                                <div className="w-1 bg-primary animate-[bounce_1s_infinite]"></div>
                                                <div className="w-1 bg-primary animate-[bounce_1.2s_infinite]"></div>
                                                <div className="w-1 bg-primary animate-[bounce_0.8s_infinite]"></div>
                                            </div>
                                        )}
                                        <button className={clsx(
                                            "p-2 rounded-full transition-colors",
                                            theme === 'dark' ? "hover:bg-white/10 text-gray-400" : "hover:bg-gray-100 text-gray-500"
                                        )}>
                                            <FavoriteBorder />
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}

                    {/* --- NO RESULTS --- */}
                    {!loading && query && songs.length === 0 && (
                        <div className="flex flex-col items-center justify-center py-24 opacity-70">
                            <div className="text-6xl mb-6 grayscale text-center">️</div>
                            <h3 className={clsx("text-2xl font-bold mb-2", theme === 'dark' ? 'text-white' : 'text-gray-900')}>
                                Found Nothing...
                            </h3>
                            <p className="text-gray-500 text-center max-w-sm">
                                We couldn't find matches for "{query}". <br />Try "Arijit Singh", "Punjabi", or "Top 50".
                            </p>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default Search;
