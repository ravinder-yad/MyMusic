import React, { useState } from 'react';
import { QueueMusic, Add, PlayArrow } from '@mui/icons-material';
import { useTheme } from '../context/ThemeContext';
import clsx from 'clsx';
import dummyData from '../data/musicData.json';

const Playlist = () => {
    const { theme } = useTheme();
    // Demo playlists
    const [playlists] = useState([
        { id: 1, name: "My Driving Mix", count: 12, cover: dummyData[3]?.songImage },
        { id: 2, name: "Gym Motivation", count: 8, cover: dummyData[4]?.songImage },
        { id: 3, name: "Chill Vibes", count: 24, cover: dummyData[0]?.songImage },
    ]);

    return (
        <div className="pb-32 px-4 md:px-8 pt-6 max-w-7xl mx-auto min-h-screen">
            <div className="flex items-center justify-between mb-8">
                <h2 className={clsx("text-3xl font-bold flex items-center gap-3", theme === 'dark' ? 'text-white' : 'text-gray-900')}>
                    <QueueMusic className="text-purple-500" fontSize="large" /> Your Playlists
                </h2>
                <button className={clsx(
                    "flex items-center gap-2 px-5 py-2.5 rounded-full font-semibold shadow-lg transition-transform active:scale-95",
                    "bg-primary text-white hover:bg-primary/90"
                )}>
                    <Add /> Create New
                </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
                {playlists.map(pl => (
                    <div key={pl.id} className="group cursor-pointer">
                        <div className="relative aspect-square rounded-2xl overflow-hidden mb-3 shadow-lg group-hover:shadow-2xl transition-shadow">
                            <img src={pl.cover} alt={pl.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center shadow-xl">
                                    <PlayArrow className="text-white text-xl" />
                                </div>
                            </div>
                        </div>
                        <h3 className={clsx("font-bold text-lg leading-tight", theme === 'dark' ? "text-white" : "text-gray-900")}>
                            {pl.name}
                        </h3>
                        <p className={clsx("text-sm font-medium", theme === 'dark' ? "text-gray-400" : "text-gray-500")}>
                            {pl.count} Songs
                        </p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Playlist;
