import React, { useState, useEffect } from 'react';
import { History as HistoryIcon, AccessTime, DeleteOutline, PlayArrow, Pause } from '@mui/icons-material';
import { useTheme } from '../context/ThemeContext';
import clsx from 'clsx';
import dummyData from '../data/musicData.json';

const History = () => {
    const { theme } = useTheme();
    const [history, setHistory] = useState([]);
    const [currentlyPlaying, setCurrentlyPlaying] = useState(null);
    const [audio] = useState(new Audio());

    useEffect(() => {
        const saved = localStorage.getItem('searchHistory');
        if (saved) {
            setHistory(JSON.parse(saved));
        }
    }, []);

    const clearHistory = () => {
        localStorage.removeItem('searchHistory');
        setHistory([]);
    };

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

    useEffect(() => {
        return () => {
            audio.pause();
            audio.src = "";
        };
    }, []);

    return (
        <div className="pb-32 px-4 md:px-8 pt-6 max-w-7xl mx-auto min-h-screen">
            <div className="flex items-center justify-between mb-8">
                <h2 className={clsx("text-3xl font-bold flex items-center gap-3", theme === 'dark' ? 'text-white' : 'text-gray-900')}>
                    <HistoryIcon className="text-primary" fontSize="large" /> History
                </h2>
                {history.length > 0 && (
                    <button onClick={clearHistory} className="flex items-center gap-2 px-4 py-2 rounded-full border border-red-500 text-red-500 hover:bg-red-500/10 transition-colors text-sm font-semibold">
                        <DeleteOutline fontSize="small" /> Clear All
                    </button>
                )}
            </div>

            {history.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-24 opacity-50">
                    <AccessTime style={{ fontSize: 80 }} className="mb-4 text-gray-400" />
                    <h3 className={clsx("text-xl font-bold mb-2", theme === 'dark' ? 'text-white' : 'text-gray-900')}>
                        No History Yet
                    </h3>
                    <p className="text-gray-500">Your recent searches and plays will appear here.</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 gap-3">
                    {history.map((term, idx) => (
                        <div key={idx} className={clsx(
                            "flex items-center justify-between p-4 rounded-xl transition-all",
                            theme === 'dark' ? "bg-white/5 hover:bg-white/10" : "bg-white border border-gray-100 shadow-sm"
                        )}>
                            <div className="flex items-center gap-4">
                                <AccessTime className="text-gray-400" fontSize="small" />
                                <span className={clsx("font-medium text-lg capitalize", theme === 'dark' ? "text-gray-200" : "text-gray-800")}>
                                    {term}
                                </span>
                            </div>
                            <span className="text-xs text-gray-500">Searched recently</span>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default History;
