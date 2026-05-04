import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Home, Search, Bookmark, User, Plus } from 'lucide-react';

const BottomNav: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { icon: <Home size={24} />, path: '/', label: 'Home' },
    { icon: <Search size={24} />, path: '/preferences', label: 'Search' },
    { icon: <Plus size={24} />, path: '/add', label: 'Add', isCenter: true },
    { icon: <Bookmark size={24} />, path: '/saved', label: 'Saved' },
    { icon: <User size={24} />, path: '/profile', label: 'Profile' },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 px-6 pb-8">
      <div className="max-w-md mx-auto nav-blur rounded-full px-4 py-3 flex justify-between items-center shadow-2xl">
        {navItems.map((item) => (
          <button
            key={item.path}
            onClick={() => navigate(item.path)}
            className={`flex flex-col items-center justify-center transition-all duration-300 ${
              item.isCenter 
                ? 'bg-primary-500 text-white p-3 rounded-full -mt-10 shadow-lg shadow-orange-500/40' 
                : location.pathname === item.path 
                  ? 'text-primary-500' 
                  : 'text-text-muted hover:text-text-main'
            }`}
          >
            {item.icon}
          </button>
        ))}
      </div>
    </div>
  );
};

export default BottomNav;
