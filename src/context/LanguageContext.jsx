import { createContext, useContext, useState } from 'react';

const LanguageContext = createContext();

export const useLanguage = () => useContext(LanguageContext);

export const LanguageProvider = ({ children }) => {
    const [language, setLanguage] = useState('en'); // 'en' or 'hi'

    const t = (key) => {
        const translations = {
            en: {
                profile: "My Profile",
                editProfile: "Edit Profile",
                followers: "Followers",
                following: "Following",
                playlists: "Playlists",
                musicDNA: "Music DNA",
                topArtists: "Top Artists",
                publicPlaylists: "Public Playlists",
                settings: "Settings",
                logout: "Logout",
                joined: "Joined"
            },
            hi: {
                profile: "मेरी प्रोफाइल",
                editProfile: "प्रोफाइल बदलें",
                followers: "फालोअर्स",
                following: "फॉलोइंग",
                playlists: "प्लेलिस्ट",
                musicDNA: "संगीत डीएनए",
                topArtists: "शीर्ष कलाकार",
                publicPlaylists: "सार्वजनिक प्लेलिस्ट",
                settings: "सेटिंग्स",
                logout: "लॉग आउट",
                joined: "शामिल हुए"
            }
        };
        return translations[language][key] || key;
    };

    return (
        <LanguageContext.Provider value={{ language, setLanguage, t }}>
            {children}
        </LanguageContext.Provider>
    );
};
