import { PlayArrow, SkipNext, SkipPrevious, VolumeUp, FavoriteBorder } from '@mui/icons-material';
import { useTheme } from '../context/ThemeContext';
import clsx from 'clsx';
import { Slider } from '@mui/material';

const PlayerBar = () => {
    const { theme } = useTheme();

    return (
        <div className={clsx(
            "fixed bottom-0 left-0 right-0 h-20 px-4 flex items-center justify-between z-50 border-t backdrop-blur-xl",
            theme === 'dark' ? "bg-darkCard/90 border-white/5 text-white" : "bg-white/90 border-gray-200 text-gray-900"
        )}>
            {/* Song Info */}
            <div className="flex items-center gap-3 w-1/3">
                <div className="w-12 h-12 rounded-lg bg-gray-800 bg-cover bg-center" style={{ backgroundImage: 'url(https://source.unsplash.com/random/100x100?music)' }}></div>
                <div className="hidden sm:block">
                    <h4 className="text-sm font-semibold">Tujh Mein Rab Dikhta Hai</h4>
                    <p className="text-xs text-gray-500">Roop Kumar Rathod</p>
                </div>
                <FavoriteBorder className="w-5 h-5 text-gray-400 cursor-pointer hover:text-primary ml-2 hidden sm:block" />
            </div>

            {/* Controls */}
            <div className="flex flex-col items-center gap-1 w-1/3">
                <div className="flex items-center gap-4">
                    <SkipPrevious className="cursor-pointer hover:text-primary" />
                    <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center shadow-lg shadow-primary/40 cursor-pointer hover:scale-105 transition-transform text-white">
                        <PlayArrow />
                    </div>
                    <SkipNext className="cursor-pointer hover:text-primary" />
                </div>
                <div className="w-full max-w-xs flex items-center gap-2 text-xs text-gray-500">
                    <span>1:20</span>
                    <Slider
                        size="small"
                        defaultValue={30}
                        sx={{
                            color: '#7C3AED',
                            height: 4,
                            '& .MuiSlider-thumb': { width: 8, height: 8 }
                        }}
                    />
                    <span>4:45</span>
                </div>
            </div>

            {/* Volume */}
            <div className="flex items-center justify-end gap-2 w-1/3">
                <VolumeUp className="text-gray-400" />
                <div className="w-24 hidden sm:block">
                    <Slider
                        size="small"
                        defaultValue={70}
                        sx={{
                            color: '#7C3AED',
                            height: 4
                        }}
                    />
                </div>
            </div>
        </div>
    );
};

export default PlayerBar;
