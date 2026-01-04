import { useEffect, useState, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { PlayArrow, Pause, FavoriteBorder, ArrowBack } from '@mui/icons-material';
import { useTheme } from '../context/ThemeContext';
import clsx from 'clsx';
import musicData from '../data/musicData.json';

const CategoryDetails = () => {
    const { keyword } = useParams(); // "happy", "sad", "party"
    const navigate = useNavigate();
    const { theme } = useTheme();
    const [songs, setSongs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [currentlyPlaying, setCurrentlyPlaying] = useState(null);
    const audioRef = useRef(new Audio());

    useEffect(() => {
        setLoading(true);
        // Local Filter
        const filtered = musicData.filter(song =>
            song.category.toLowerCase() === keyword.toLowerCase() ||
            song.title.toLowerCase().includes(keyword.toLowerCase())
        );
        setSongs(filtered.map(s => ({
            ...s,
            image: s.songImage, // Map to component expectations
            preview: s.audioFile // Map to component expectations
        })));
        setLoading(false);

        return () => {
            audioRef.current.pause();
        };
    }, [keyword]);

    const togglePlay = (previewUrl) => {
        if (!previewUrl) return;

        if (currentlyPlaying === previewUrl) {
            audioRef.current.pause();
            setCurrentlyPlaying(null);
        } else {
            audioRef.current.src = previewUrl;
            audioRef.current.play();
            setCurrentlyPlaying(previewUrl);
        }
    };

    if (loading) return <div className="flex justify-center p-20"><CircularProgress /></div>;

    return (
        <div className="pb-32 px-4 md:px-8 py-6 max-w-7xl mx-auto animate-fade-in">
            <button onClick={() => navigate(-1)} className={clsx("mb-6 flex items-center gap-2 font-medium", theme === 'dark' ? "text-gray-300 hover:text-white" : "text-gray-600 hover:text-black")}>
                <ArrowBack /> Back
            </button>

            <div className="mb-8">
                <h1 className="text-4xl font-black capitalize mb-2 bg-clip-text text-transparent bg-gradient-to-r from-primary to-purple-500">
                    {keyword} Vibes
                </h1>
                <p className={clsx("text-lg", theme === 'dark' ? "text-gray-400" : "text-gray-600")}>
                    Top selected songs for your {keyword} mood
                </p>
            </div>

            <div className="grid grid-cols-1 gap-3">
                {songs.map((song) => (
                    <div key={song.id} className={clsx(
                        "flex items-center gap-4 p-3 rounded-2xl transition-all cursor-pointer group hover:scale-[1.01]",
                        theme === 'dark'
                            ? "bg-white/5 hover:bg-white/10 border border-white/5"
                            : "bg-white hover:shadow-lg border border-gray-100",
                        currentlyPlaying === song.preview && "border-primary/50 bg-primary/10"
                    )}>
                        <div className="relative w-16 h-16 rounded-xl overflow-hidden shrink-0 shadow-lg" onClick={() => togglePlay(song.preview)}>
                            <img src={song.image} alt={song.title} className="w-full h-full object-cover" />
                            <div className={clsx("absolute inset-0 bg-black/40 flex items-center justify-center transition-opacity", currentlyPlaying === song.preview ? "opacity-100" : "opacity-0 group-hover:opacity-100")}>
                                {currentlyPlaying === song.preview ? <Pause className="text-white" /> : <PlayArrow className="text-white" />}
                            </div>
                        </div>

                        <div className="flex-1 min-w-0" onClick={() => togglePlay(song.preview)}>
                            <h4 className={clsx("font-bold text-lg truncate", theme === 'dark' ? "text-white" : "text-gray-900", currentlyPlaying === song.preview && "text-primary")}>{song.title}</h4>
                            <p className="text-sm text-gray-500">{song.artist}</p>
                        </div>

                        <button className={clsx("p-2 rounded-full", theme === 'dark' ? "hover:bg-white/10 text-gray-400" : "hover:bg-gray-100 text-gray-500")}>
                            <FavoriteBorder />
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default CategoryDetails;
