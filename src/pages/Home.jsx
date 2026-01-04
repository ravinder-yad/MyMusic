import { PlayArrow, MoreVert, FavoriteBorder, PlayCircleFilled } from '@mui/icons-material';
import { useTheme } from '../context/ThemeContext';
import clsx from 'clsx';
import { dummyData } from './dummyData';

const Home = () => {
    const { theme } = useTheme();

    return (
        <div className="pb-32 space-y-12 px-4 md:px-8 pt-6 animate-fade-in">

            {/* --- 1. HERO SECTION (Trending / Featured) --- */}
            <div className={clsx(
                "relative overflow-hidden rounded-[2.5rem] p-8 md:p-14 shadow-2xl transition-all hover:shadow-primary/30 group",
                "bg-gradient-to-br from-indigo-700 via-purple-700 to-cyan-600"
            )}>
                {/* Animated Gradient Background */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent skew-x-12 translate-x-[-150%] group-hover:translate-x-[150%] transition-transform duration-1000 ease-in-out"></div>

                {/* Glass overlay */}
                <div className="absolute inset-0 bg-black/10 backdrop-blur-[1px]"></div>

                {/* Content */}
                <div className="relative z-10 text-white w-full md:w-3/4">
                    <p className="text-md md:text-lg font-medium opacity-90 tracking-widest uppercase mb-3 flex items-center gap-2">
                        <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
                        Editor's Pick
                    </p>
                    <h1 className="text-4xl md:text-6xl font-black leading-tight mb-8 drop-shadow-lg">
                        Feel the Music, <br className="hidden md:block" /> Feel the Vibes.
                    </h1>

                    <div className="flex flex-wrap gap-4">
                        <button className="bg-white text-black px-8 py-4 rounded-full font-bold hover:scale-105 active:scale-95 transition-all shadow-xl flex items-center gap-2 text-lg">
                            <PlayArrow /> Play Now
                        </button>
                        <button className="bg-white/10 backdrop-blur-md text-white px-8 py-4 rounded-full font-bold border border-white/20 hover:bg-white/20 active:scale-95 transition-all text-lg">
                            Add to Library
                        </button>
                    </div>
                </div>

                {/* Decorative Blobs */}
                <div className="absolute -top-24 -right-24 w-96 h-96 bg-cyan-400 rounded-full blur-[120px] opacity-40 animate-pulse"></div>
                <div className="absolute -bottom-24 -left-24 w-80 h-80 bg-purple-500 rounded-full blur-[100px] opacity-40"></div>
            </div>

            {/* --- 2. POPULAR ARTISTS (Circle Avatars) --- */}
            <section>
                <div className="flex justify-between items-end mb-6">
                    <h3 className={clsx("text-2xl font-bold tracking-tight", theme === 'dark' ? 'text-white' : 'text-gray-900')}>
                        Popular Artists
                    </h3>
                </div>

                <div className="flex gap-8 overflow-x-auto pb-6 scrollbar-hide snap-x px-2">
                    {dummyData.artists.map(artist => (
                        <div key={artist.id} className="flex flex-col items-center gap-4 min-w-[7rem] snap-start cursor-pointer hover:scale-105 transition-transform group">
                            <div className="w-28 h-28 rounded-full overflow-hidden shadow-xl border-4 border-transparent group-hover:border-primary transition-all relative">
                                <img src={artist.image} alt={artist.name} className="w-full h-full object-cover" />
                                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors"></div>
                            </div>
                            <span className="text-sm font-bold text-center line-clamp-1 opacity-90 group-hover:text-primary transition-colors">
                                {artist.name}
                            </span>
                        </div>
                    ))}
                </div>
            </section>

            {/* --- 3. TRENDING SONGS (Cards + Images) --- */}
            <section>
                <h3 className={clsx("text-2xl font-bold mb-6", theme === 'dark' ? 'text-white' : 'text-gray-900')}>
                    Trending Songs
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6">
                    {dummyData.trending.map(song => (
                        <div key={song.id} className={clsx(
                            "relative group cursor-pointer p-3 rounded-2xl transition-all duration-300 hover:scale-[1.02]",
                            theme === 'dark' ? "hover:bg-white/5" : "hover:bg-white hover:shadow-xl"
                        )}>
                            <div className="relative rounded-xl overflow-hidden aspect-square shadow-lg mb-4">
                                <img src={song.image} alt={song.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />

                                {/* Overlay Play Button */}
                                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-[1px]">
                                    <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white scale-0 group-hover:scale-100 transition-transform duration-300 shadow-xl">
                                        <PlayArrow fontSize="medium" />
                                    </div>
                                </div>
                            </div>

                            <h4 className={clsx("font-bold text-base line-clamp-1 mb-1", theme === 'dark' ? "text-white" : "text-gray-900")}>{song.title}</h4>
                            <p className="text-sm text-gray-500 line-clamp-1">{song.artist}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* --- 4. LATEST ALBUMS (New Section) --- */}
            <section>
                <h3 className={clsx("text-2xl font-bold mb-6", theme === 'dark' ? 'text-white' : 'text-gray-900')}>
                    Latest Albums
                </h3>
                <div className="flex gap-6 overflow-x-auto pb-4 scrollbar-hide snap-x">
                    {dummyData.albums.map(album => (
                        <div key={album.id} className="min-w-[160px] md:min-w-[200px] snap-start cursor-pointer group">
                            <div className="relative rounded-2xl overflow-hidden aspect-square shadow-md mb-3">
                                <img src={album.image} alt={album.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-3">
                                    <span className="text-white text-xs font-bold uppercase tracking-wider bg-primary/80 px-2 py-1 rounded w-fit backdrop-blur-sm">Album</span>
                                </div>
                            </div>
                            <h4 className={clsx("font-bold text-base line-clamp-1", theme === 'dark' ? "text-white" : "text-gray-900")}>{album.title}</h4>
                            <p className="text-sm text-gray-500">{album.artist}</p>
                        </div>
                    ))}
                </div>
            </section>


            {/* --- 5. GRID LAYOUT: RECENTLY PLAYED & RECOMMENDED --- */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

                {/* RECENTLY PLAYED (Left Column) */}
                <div className="lg:col-span-4">
                    <h3 className={clsx("text-2xl font-bold mb-6", theme === 'dark' ? 'text-white' : 'text-gray-900')}>
                        Recently Played
                    </h3>
                    <div className={clsx(
                        "rounded-3xl p-5 space-y-2 h-fit",
                        theme === 'dark' ? "bg-white/5 border border-white/5" : "bg-white shadow-xl shadow-gray-100"
                    )}>
                        {dummyData.recentlyPlayed.map((item, idx) => (
                            <div key={item.id} className={clsx(
                                "flex items-center gap-3 p-3 rounded-xl cursor-pointer group transition-colors",
                                theme === 'dark' ? "hover:bg-white/5" : "hover:bg-gray-50"
                            )}>
                                <div className="w-12 h-12 rounded-lg bg-gray-500/20 flex-shrink-0 relative overflow-hidden">
                                    {/* Placeholder image logic since dummyData recent doesn't have img, using trending as fallback or generic */}
                                    <img src={`https://source.unsplash.com/random/100x100?music,${idx}`} onError={(e) => e.target.src = 'https://c.saavncdn.com/197/Aashiqui-2-Hindi-2013-500x500.jpg'} alt="" className="w-full h-full object-cover" />
                                    <div className="absolute inset-0 bg-black/30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                        <PlayArrow className="text-white text-xs" />
                                    </div>
                                </div>
                                <div className="flex-1 min-w-0">
                                    <h4 className={clsx("font-bold text-sm truncate", theme === 'dark' ? "text-gray-200" : "text-gray-800")}>{item.title}</h4>
                                    <p className="text-xs text-gray-500 truncate">{item.artist}</p>
                                </div>
                                {/* Waveform animation placeholder */}
                                <div className="flex gap-0.5 items-end h-3 group-hover:h-4 transition-all">
                                    <div className="w-0.5 bg-primary h-2 group-hover:h-full animate-bounce"></div>
                                    <div className="w-0.5 bg-primary h-1 group-hover:h-3 animate-bounce [animation-delay:0.1s]"></div>
                                    <div className="w-0.5 bg-primary h-3 group-hover:h-2 animate-bounce [animation-delay:0.2s]"></div>
                                </div>
                            </div>
                        ))}
                        <button className="w-full py-3 text-xs font-bold text-center text-gray-500 hover:text-primary transition-colors uppercase tracking-widest">
                            View All History
                        </button>
                    </div>
                </div>

                {/* RECOMMENDED (Right Column) */}
                <div className="lg:col-span-8">
                    <h3 className={clsx("text-2xl font-bold mb-6", theme === 'dark' ? 'text-white' : 'text-gray-900')}>
                        Recommended For You
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {dummyData.recommended.map(item => (
                            <div key={item.id} className={clsx(
                                "flex items-center gap-4 p-4 rounded-2xl transition-all border group cursor-pointer relative overflow-hidden",
                                theme === 'dark' ? "bg-[#1A1F2E] border-white/5 hover:border-white/10" : "bg-white border-gray-100 shadow-sm hover:shadow-lg"
                            )}>
                                <div className="w-24 h-24 rounded-xl overflow-hidden shrink-0 shadow-md z-10">
                                    <img src={item.image} alt={item.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                                </div>
                                <div className="flex-1 min-w-0 z-10">
                                    <span className="text-xs font-bold text-primary uppercase tracking-wider mb-1 block">Mix</span>
                                    <h4 className={clsx("font-bold text-lg leading-tight mb-1", theme === 'dark' ? "text-white" : "text-gray-900")}>{item.title}</h4>
                                    <p className="text-sm opacity-60 line-clamp-2">{item.subtitle}</p>
                                </div>
                                <div className="absolute right-4 bottom-4 w-10 h-10 bg-primary rounded-full flex items-center justify-center text-white opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 shadow-lg z-20">
                                    <PlayArrow />
                                </div>
                                {/* Subtle BG Gradient */}
                                <div className="absolute inset-0 bg-gradient-to-r from-transparent to-primary/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* --- 6. MOODS (Bottom) --- */}
            <section>
                <h3 className={clsx("text-2xl font-bold mb-6", theme === 'dark' ? 'text-white' : 'text-gray-900')}>
                    Browse by Mood
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
                    {dummyData.moods.map(mood => (
                        <div key={mood.id} className={clsx(
                            "rounded-2xl p-6 relative overflow-hidden cursor-pointer hover:-translate-y-1 transition-transform shadow-lg group",
                            "bg-gradient-to-br", mood.color
                        )}>
                            <div className="relative z-10 flex flex-col items-center gap-2">
                                <span className="text-4xl drop-shadow-md group-hover:scale-125 transition-transform duration-300">{mood.emoji}</span>
                                <span className="text-white font-bold text-lg tracking-wide drop-shadow-sm">{mood.name}</span>
                            </div>
                            <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors"></div>
                        </div>
                    ))}
                </div>
            </section>

        </div>
    );
};

export default Home;
