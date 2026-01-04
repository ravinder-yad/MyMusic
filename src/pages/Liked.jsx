import React, { useState, useEffect } from 'react';
import { Favorite, PlayArrow, Pause, DeleteOutline } from '@mui/icons-material';
import { useTheme } from '../context/ThemeContext';
import clsx from 'clsx';
import dummyData from '../data/musicData.json';

const Liked = () => {
    const { theme } = useTheme();
    const [likedSongs, setLikedSongs] = useState([]);
    const [currentlyPlaying, setCurrentlyPlaying] = useState(null);
    const [audio] = useState(new Audio());

    useEffect(() => {
        // Mocking liked songs from local data for demo if storage is empty
        const saved = localStorage.getItem('likedSongs');
        if (saved) {
            setLikedSongs(JSON.parse(saved));
        } else {
            // Default demo liked songs
            setLikedSongs([dummyData[0], dummyData[2], dummyData[5]].filter(Boolean));
        }
    }, []);

    const togglePlay = (previewUrl) => {
        if (!previewUrl) return;
        if (currentlyPlaying === previewUrl) {
            audio.pause();
            setCurrentlyPlaying(null);
        } else {
            audio.pause();
            audio.src = previewUrl;
            audio.play().catch(console.error);
            setCurrentlyPlaying(previewUrl);
        }
    };

    const removeSong = (id) => {
        const updated = likedSongs.filter(s => s.id !== id);
        setLikedSongs(updated);
        localStorage.setItem('likedSongs', JSON.stringify(updated));
    };

    useEffect(() => {
        return () => {
            audio.pause();
            audio.src = "";
        };
    }, []);

    return (
        <div className="pb-32 px-4 md:px-8 pt-6 max-w-7xl mx-auto min-h-screen">
            <div className="mb-8">
                <h2 className={clsx("text-3xl font-bold flex items-center gap-3", theme === 'dark' ? 'text-white' : 'text-gray-900')}>
                    <Favorite className="text-red-500" fontSize="large" /> Liked Songs
                </h2>
                <p className={clsx("mt-2", theme === 'dark' ? "text-gray-400" : "text-gray-600")}>
                    {likedSongs.length} songs you love
                </p>
            </div>

            {likedSongs.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-24 opacity-50">
                    <Favorite style={{ fontSize: 80 }} className="mb-4 text-gray-400" />
                    <h3 className={clsx("text-xl font-bold mb-2", theme === 'dark' ? 'text-white' : 'text-gray-900')}>
                        No Liked Songs
                    </h3>
                    <p className="text-gray-500">Go explore and heart some tunes!</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 gap-3">
                    {likedSongs.map(song => (
                        <div key={song.id} className={clsx(
                            "flex items-center gap-4 p-3 rounded-2xl transition-all group hover:scale-[1.01]",
                            theme === 'dark' ? "bg-white/5 hover:bg-white/10" : "bg-white shadow-sm border border-gray-100",
                            currentlyPlaying === song.audioFile && (theme === 'dark' ? "bg-primary/20 border-primary/30" : "bg-primary/5 border-primary/20")
                        )}>
                            {/* Image */}
                            <div className="relative w-16 h-16 rounded-xl overflow-hidden shrink-0 cursor-pointer" onClick={() => togglePlay(song.audioFile)}>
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
                            <div className="flex-1 min-w-0 cursor-pointer" onClick={() => togglePlay(song.audioFile)}>
                                <h4 className={clsx("font-bold text-lg truncate", theme === 'dark' ? "text-white" : "text-gray-900")}>
                                    {song.title}
                                </h4>
                                <p className={clsx("text-sm truncate", theme === 'dark' ? "text-gray-400" : "text-gray-500")}>
                                    {song.artist}
                                </p>
                            </div>

                            {/* Actions */}
                            <button onClick={() => removeSong(song.id)} className={clsx(
                                "p-2 rounded-full transition-colors",
                                theme === 'dark' ? "hover:bg-red-500/20 text-red-400" : "hover:bg-red-50 text-red-500"
                            )}>
                                <Favorite />
                            </button>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Liked;
