import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Outlet, Navigate } from 'react-router-dom';
import { ThemeProvider, useTheme } from './context/ThemeContext';
import { AuthProvider, useAuth } from './context/AuthContext';
import Login from './pages/Login';
import clsx from 'clsx';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import PlayerBar from './components/PlayerBar';

import Home from './pages/Home';
import Search from './pages/Search';
import History from './pages/History';
import Liked from './pages/Liked';
import Playlist from './pages/Playlist';
import Profile from './pages/Profile';
import Settings from './pages/Settings';
import ArtistDetails from './pages/ArtistDetails';
import CategoryDetails from './pages/CategoryDetails';

import AdminLayout from './pages/admin/AdminLayout';
import Dashboard from './pages/admin/Dashboard';
import Songs from './pages/admin/Songs';
import Users from './pages/admin/Users';
import AdminSettings from './pages/admin/Settings';

// Placeholder Pages
const AdminPlaceholder = () => <div className="p-8">Admin Placeholder</div>;

const MainLayout = () => {
  const { theme } = useTheme();
  // Mobile sidebar state
  const [mobileOpen, setMobileOpen] = useState(false);
  // Desktop sidebar state: default open (false = open, true = collapsed)
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

  return (
    <div className={clsx(
      "min-h-screen flex transition-colors duration-300",
      theme === 'dark' ? "bg-darkBg text-white" : "bg-lightBg text-gray-900"
    )}>
      {/* Sidebar with collapse props */}
      <Sidebar
        mobileOpen={mobileOpen}
        setMobileOpen={setMobileOpen}
        isCollapsed={isSidebarCollapsed}
      />

      <div className="flex-1 flex flex-col h-screen overflow-hidden relative">
        {/* Navbar with toggle trigger */}
        <Navbar
          setMobileOpen={setMobileOpen}
          isSidebarCollapsed={isSidebarCollapsed}
          setIsSidebarCollapsed={setIsSidebarCollapsed}
        />

        <main className="flex-1 overflow-y-auto pb-24 scroll-smooth">
          <Outlet />
        </main>

        <PlayerBar />
      </div>
    </div>
  );
};

const AppContent = () => {
  return (
    <Routes>
      {/* Admin Routes - Separate Layout */}
      <Route path="/admin" element={<AdminLayout />}>
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="songs" element={<Songs />} />
        <Route path="users" element={<Users />} />
        <Route path="settings" element={<AdminSettings />} />
        <Route index element={<Dashboard />} />
      </Route>

      {/* Main Routes - MainLayout Wrapper */}
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/search" element={<Search />} />
        <Route path="/history" element={<History />} />
        <Route path="/liked" element={<Liked />} />
        <Route path="/playlist" element={<Playlist />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/settings" element={<Settings />} />
        {/* New Routes */}
        <Route path="/artist/:id" element={<ArtistDetails />} />
        <Route path="/category/:keyword" element={<CategoryDetails />} />
      </Route>
    </Routes>
  );
};

// Protected Route Component
const ProtectedRoute = ({ children }) => {
  const { isAuthenticated } = useAuth();
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  return children;
};

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <Router>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/*" element={
              <ProtectedRoute>
                <AppContent />
              </ProtectedRoute>
            } />
          </Routes>
        </Router>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
