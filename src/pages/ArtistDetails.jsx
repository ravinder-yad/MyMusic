import { useEffect, useState, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { PlayArrow, Pause, FavoriteBorder, ArrowBack } from '@mui/icons-material';
import { useTheme } from '../context/ThemeContext';
import clsx from 'clsx';
import musicData from '../data/musicData.json';

const ArtistDetails = () => {
    const { id } = useParams(); // id might be artist ID or we can treat as artist Name for local similarity
    const artistName = "Arijit Singh"; // Just for context, but we will filter by id/name logic
    const navigate = useNavigate();
    const { theme } = useTheme();
    const [artist, setArtist] = useState(null);
    const [loading, setLoading] = useState(true);
    const [currentlyPlaying, setCurrentlyPlaying] = useState(null);
    const audioRef = useRef(new Audio());

    useEffect(() => {
        const fetchArtist = () => {
            const foundSongs = musicData.filter(s => s.artist.toLowerCase().includes(artistName.toLowerCase()) || s.id.toString() === id);

            if (foundSongs.length > 0) {
                // Simulate artist object from the first found song
                const rep = foundSongs[0];
                setArtist({
                    id: rep.id,
                    name: rep.artist,
                    image: rep.artistImage,
                    nb_fan: 1234500, // Dummy
                    tracklist: foundSongs.map(s => ({
                        id: s.id,
                        title: s.title,
                        preview: s.audioFile,
                        image: s.songImage,
                        duration: s.duration,
                        album: s.album
                    }))
                });
            }
            setLoading(false);
        };
        fetchArtist();

        // Cleanup audio on unmount
        return () => {
            audioRef.current.pause();
        };
    }, [id]);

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
    if (!artist) return <div className="text-center p-20">Artist not found</div>;

    return (
        <div className="pb-32 px-4 md:px-8 py-6 max-w-7xl mx-auto animate-fade-in">
            {/* Header */}
            <button onClick={() => navigate(-1)} className={clsx("mb-6 flex items-center gap-2 font-medium", theme === 'dark' ? "text-gray-300 hover:text-white" : "text-gray-600 hover:text-black")}>
                <ArrowBack /> Back
            </button>

            {/* Artist Hero */}
            <div className="relative h-64 md:h-80 rounded-3xl overflow-hidden mb-10 shadow-2xl">
                <img src={artist.image} alt={artist.name} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-8">
                    <h1 className="text-4xl md:text-6xl font-black text-white mb-2">{artist.name}</h1>
                    <p className="text-gray-300 font-medium text-lg">{artist.nb_fan ? artist.nb_fan.toLocaleString() + ' Fans' : 'Popular Artist'}</p>
                </div>
            </div>

            {/* Top Songs */}
            <h2 className={clsx("text-2xl font-bold mb-6", theme === 'dark' ? "text-white" : "text-gray-900")}>Popular Songs</h2>
            <div className="grid grid-cols-1 gap-3">
                {artist.tracklist.map((song, index) => (
                    <div key={song.id} className={clsx(
                        "flex items-center gap-4 p-3 rounded-2xl transition-all cursor-pointer group hover:scale-[1.01]",
                        theme === 'dark'
                            ? "bg-white/5 hover:bg-white/10 border border-white/5"
                            : "bg-white hover:shadow-lg border border-gray-100",
                        currentlyPlaying === song.preview && "border-primary/50 bg-primary/10"
                    )}>
                        <div className="relative w-14 h-14 rounded-xl overflow-hidden shrink-0 shadow-md group-hover:shadow-xl transition-all" onClick={() => togglePlay(song.preview)}>
                            <img src={song.image || artist.image} alt={song.title} className="w-full h-full object-cover" />
                            <div className={clsx("absolute inset-0 bg-black/40 flex items-center justify-center transition-opacity", currentlyPlaying === song.preview ? "opacity-100" : "opacity-0 group-hover:opacity-100")}>
                                {currentlyPlaying === song.preview ? <Pause className="text-white" /> : <PlayArrow className="text-white" />}
                            </div>
                        </div>

                        <div className="text-gray-500 font-bold w-6 text-center">{index + 1}</div>

                        <div className="flex-1 min-w-0" onClick={() => togglePlay(song.preview)}>
                            <h4 className={clsx("font-bold text-base truncate", theme === 'dark' ? "text-white" : "text-gray-900", currentlyPlaying === song.preview && "text-primary")}>
                                {song.title}
                            </h4>
                            <p className="text-xs text-gray-500">{song.album}</p>
                        </div>

                        <div className="hidden sm:block text-xs font-medium text-gray-500">
                            {Math.floor(song.duration / 60)}:{String(song.duration % 60).padStart(2, '0')}
                        </div>

                        <button className={clsx("p-2 rounded-full", theme === 'dark' ? "hover:bg-white/10 text-gray-400" : "hover:bg-gray-100 text-gray-500")}>
                            <FavoriteBorder fontSize="small" />
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ArtistDetails;
