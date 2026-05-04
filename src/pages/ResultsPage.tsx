import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Star, MapPin, IndianRupee, ArrowLeft, SlidersHorizontal, ChevronDown, LayoutGrid, Map as MapIcon, Bookmark } from 'lucide-react';
import { restaurants, type Restaurant } from '../data/restaurants';
import MapView from '../components/MapView';

const ResultsPage: React.FC = () => {
  const navigate = useNavigate();
  const [sortBy, setSortBy] = useState<'rating' | 'budget' | 'match'>('match');
  const [viewMode, setViewMode] = useState<'list' | 'map'>('list');
  const [displayData, setDisplayData] = useState<Restaurant[]>(restaurants);

  const handleSort = (type: 'rating' | 'budget' | 'match') => {
    setSortBy(type);
    const sorted = [...displayData].sort((a, b) => {
      if (type === 'rating') return b.rating - a.rating;
      if (type === 'budget') return a.budget - b.budget;
      return b.matchScore - a.matchScore;
    });
    setDisplayData(sorted);
  };

  return (
    <div className="min-h-screen bg-dark-bg py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
          <div>
            <button 
              onClick={() => navigate('/preferences')}
              className="flex items-center gap-2 text-text-muted hover:text-white mb-4 transition-colors font-bold text-xs uppercase tracking-widest"
            >
              <ArrowLeft size={16} />
              Refine Search
            </button>
            <h1 className="text-4xl font-black text-white tracking-tight">
              Best <span className="text-primary-500 italic">Matches</span>
            </h1>
            <p className="text-text-muted mt-2 text-sm font-medium">Curated selection for your palate.</p>
          </div>

          {/* Sorting and View Toggle */}
          <div className="flex flex-wrap items-center gap-4">
            {/* View Toggle */}
            <div className="flex p-1 bg-dark-surface border border-white/5 rounded-2xl">
              <button 
                onClick={() => setViewMode('list')}
                className={`flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-bold transition-all ${
                  viewMode === 'list' ? 'bg-primary-500 text-white shadow-lg shadow-orange-500/20' : 'text-text-muted hover:text-text-main'
                }`}
              >
                <LayoutGrid size={16} />
                List
              </button>
              <button 
                onClick={() => setViewMode('map')}
                className={`flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-bold transition-all ${
                  viewMode === 'map' ? 'bg-primary-500 text-white shadow-lg shadow-orange-500/20' : 'text-text-muted hover:text-text-main'
                }`}
              >
                <MapIcon size={16} />
                Map
              </button>
            </div>

            <div className="relative group">
              <button className="flex items-center gap-2 px-6 py-3.5 bg-dark-surface border border-white/5 rounded-2xl text-sm font-bold text-text-main hover:border-white/20 transition-all shadow-sm">
                <SlidersHorizontal size={16} className="text-primary-500" />
                Sort: {sortBy.charAt(0).toUpperCase() + sortBy.slice(1)}
                <ChevronDown size={16} />
              </button>
              
              <div className="absolute right-0 mt-2 w-56 bg-dark-card border border-white/10 rounded-2xl shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-20 overflow-hidden">
                <div className="p-2">
                  <button onClick={() => handleSort('match')} className="w-full text-left px-4 py-3 hover:bg-white/5 rounded-xl text-sm font-bold text-text-main transition-colors">Best Match</button>
                  <button onClick={() => handleSort('rating')} className="w-full text-left px-4 py-3 hover:bg-white/5 rounded-xl text-sm font-bold text-text-main transition-colors">Rating: High to Low</button>
                  <button onClick={() => handleSort('budget')} className="w-full text-left px-4 py-3 hover:bg-white/5 rounded-xl text-sm font-bold text-text-main transition-colors">Budget: Low to High</button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* View Content */}
        <motion.div
          key={viewMode}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {viewMode === 'list' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
              {displayData.map((restaurant, index) => (
                <motion.div
                  key={restaurant.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -10 }}
                  className="group bg-dark-card rounded-[2.5rem] overflow-hidden shadow-2xl border border-white/5 flex flex-col h-full"
                >
                  {/* Image Container */}
                  <div className="relative h-72 overflow-hidden">
                    <img 
                      src={restaurant.image} 
                      alt={restaurant.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute top-6 left-6 flex gap-2">
                      <div className="px-4 py-2 bg-dark-bg/60 backdrop-blur-md rounded-full text-[10px] font-black uppercase tracking-widest shadow-lg text-white border border-white/10">
                        {restaurant.matchScore}% Match
                      </div>
                    </div>
                    <button className="absolute top-6 right-6 w-10 h-10 bg-dark-bg/60 backdrop-blur-md rounded-full flex items-center justify-center text-white border border-white/10 hover:bg-primary-500 hover:border-primary-500 transition-all">
                      <Bookmark size={18} />
                    </button>
                    <div className="absolute bottom-6 left-6 flex items-center gap-2 px-3 py-1 bg-primary-500 rounded-lg text-white font-black text-xs shadow-lg">
                      {restaurant.rating} <Star size={12} className="fill-current" />
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-8 flex flex-col flex-grow">
                    <h3 className="text-2xl font-black text-white leading-tight mb-4">{restaurant.name}</h3>
                    
                    <div className="flex flex-wrap gap-2 mb-6">
                      {restaurant.cuisine.map(c => (
                        <span key={c} className="text-[10px] font-black uppercase tracking-widest text-text-muted px-3 py-1 bg-white/5 rounded-full">
                          {c}
                        </span>
                      ))}
                    </div>

                    <div className="mt-auto space-y-6 pt-6 border-t border-white/5">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2 text-text-muted font-bold text-xs uppercase tracking-widest">
                          <MapPin size={14} className="text-primary-500" />
                          <span>{restaurant.location.split(',')[0]}</span>
                        </div>
                        <div className="flex items-center gap-1 text-white font-black text-xl">
                          <IndianRupee size={16} />
                          <span>{restaurant.budget}</span>
                        </div>
                      </div>
                      
                      <button className="w-full py-5 bg-white/5 text-white border border-white/10 rounded-2xl font-black text-xs uppercase tracking-[0.2em] hover:bg-primary-500 hover:border-primary-500 transition-all duration-300 shadow-xl">
                        View Details
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <MapView restaurants={displayData} />
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default ResultsPage;
