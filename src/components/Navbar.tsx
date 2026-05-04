import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Utensils, User } from 'lucide-react';

const Navbar: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <nav className="sticky top-0 z-50 bg-[#fefae0]/80 backdrop-blur-xl border-b border-sage-100">
      <div className="max-w-7xl mx-auto px-6 h-20 flex justify-between items-center">
        <div 
          onClick={() => navigate('/')} 
          className="flex items-center gap-2 font-black text-3xl tracking-tighter text-sage-600 cursor-pointer"
        >
          <div className="bg-sage-500 p-2 rounded-xl text-cream">
            <Utensils size={20} />
          </div>
          <span className="font-serif">DineX</span>
        </div>

        <div className="hidden md:flex items-center gap-10">
          <button 
            onClick={() => navigate('/')}
            className={`text-sm font-bold transition-colors ${location.pathname === '/' ? 'text-sage-600' : 'text-sage-400 hover:text-sage-600'}`}
          >
            Home
          </button>
          <button 
            onClick={() => navigate('/preferences')}
            className={`text-sm font-bold transition-colors ${location.pathname === '/preferences' ? 'text-sage-600' : 'text-sage-400 hover:text-sage-600'}`}
          >
            Find Food
          </button>
          <button className="text-sm font-bold text-sage-400 hover:text-sage-600 transition-colors">
            Our Menu
          </button>
        </div>

        <div className="flex items-center gap-4">
          <button className="hidden sm:block px-6 py-2 border-2 border-sage-500 text-sage-600 rounded-full font-bold text-sm hover:bg-sage-500 hover:text-cream transition-all">
            Join Now
          </button>
          <div className="w-10 h-10 bg-sage-100 rounded-full flex items-center justify-center text-sage-600 hover:bg-sage-500 hover:text-cream transition-all cursor-pointer">
            <User size={20} />
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
