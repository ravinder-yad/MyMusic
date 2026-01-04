import { LightMode, DarkMode } from '@mui/icons-material';
import { useTheme } from '../context/ThemeContext';
import { IconButton } from '@mui/material';

const ThemeToggle = () => {
    const { theme, toggleTheme } = useTheme();

    return (
        <IconButton
            onClick={toggleTheme}
            sx={{
                color: theme === 'dark' ? '#FBBF24' : '#7C3AED',
                transition: 'all 0.3s ease',
                '&:hover': {
                    transform: 'rotate(180deg)',
                    backgroundColor: theme === 'dark' ? 'rgba(255, 255, 255, 0.1)' : 'rgba(124, 58, 237, 0.1)'
                }
            }}
        >
            {theme === 'dark' ? <LightMode /> : <DarkMode />}
        </IconButton>
    );
};

export default ThemeToggle;
