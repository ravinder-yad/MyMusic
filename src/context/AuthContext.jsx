import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
    // Check localStorage for persisted login
    const [user, setUser] = useState(() => {
        const storedUser = localStorage.getItem('music_app_user');
        return storedUser ? JSON.parse(storedUser) : null;
    });

    const login = (mobileNumber) => {
        // Simulate a successful login
        // In a real app, this would happen after OTP verification
        const userData = {
            name: "Amit Sharma", // Dummy name for now
            mobile: mobileNumber,
            avatar: `https://ui-avatars.com/api/?name=Amit+Sharma&background=random`,
            role: "user"
        };

        setUser(userData);
        localStorage.setItem('music_app_user', JSON.stringify(userData));
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('music_app_user');
    };

    const value = {
        user,
        login,
        logout,
        isAuthenticated: !!user
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};
