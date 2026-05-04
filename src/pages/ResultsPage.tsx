import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Star, MapPin, IndianRupee, ArrowLeft, SlidersHorizontal, ChevronDown, LayoutGrid, Map as MapIcon } from 'lucide-react';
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
    <div className="min-h-screen bg-cream py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 mb-16">
          <div>
            <button 
              onClick={() => navigate('/preferences')}
              className="flex items-center gap-2 text-sage-400 hover:text-sage-600 mb-4 transition-colors font-bold uppercase tracking-widest text-xs"
            >
              <ArrowLeft size={16} />
              Refine Search
            </button>
            <h1 className="text-5xl font-black text-sage-600 tracking-tight font-serif">
              DineX <span className="text-primary-500 italic">Curations</span>
            </h1>
            <p className="text-sage-400 mt-2 font-medium">Exceptional dining matches found in your area.</p>
          </div>

          {/* Sorting and View Toggle */}
          <div className="flex flex-wrap items-center gap-4">
            {/* View Toggle */}
            <div className="flex p-1 bg-sage-50 border border-sage-100 rounded-2xl">
              <button 
                onClick={() => setViewMode('list')}
                className={`flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-bold transition-all ${
                  viewMode === 'list' ? 'bg-sage-500 text-cream shadow-lg shadow-sage-200' : 'text-sage-400 hover:text-sage-600'
                }`}
              >
                <LayoutGrid size={16} />
                List
              </button>
              <button 
                onClick={() => setViewMode('map')}
                className={`flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-bold transition-all ${
                  viewMode === 'map' ? 'bg-sage-500 text-cream shadow-lg shadow-sage-200' : 'text-sage-400 hover:text-sage-600'
                }`}
              >
                <MapIcon size={16} />
                Map
              </button>
            </div>

            <div className="relative group">
              <button className="flex items-center gap-2 px-6 py-3.5 bg-white border border-sage-100 rounded-2xl text-sm font-bold text-sage-600 hover:border-sage-300 transition-all shadow-sm">
                <SlidersHorizontal size={16} className="text-primary-500" />
                Sort: {sortBy.charAt(0).toUpperCase() + sortBy.slice(1)}
                <ChevronDown size={16} />
              </button>
              
              <div className="absolute right-0 mt-2 w-56 bg-white border border-sage-50 rounded-2xl shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-20 overflow-hidden">
                <div className="p-2">
                  <button onClick={() => handleSort('match')} className="w-full text-left px-4 py-3 hover:bg-sage-50 rounded-xl text-sm font-bold text-sage-500 transition-colors">Best Match</button>
                  <button onClick={() => handleSort('rating')} className="w-full text-left px-4 py-3 hover:bg-sage-50 rounded-xl text-sm font-bold text-sage-500 transition-colors">Rating: High to Low</button>
                  <button onClick={() => handleSort('budget')} className="w-full text-left px-4 py-3 hover:bg-sage-50 rounded-xl text-sm font-bold text-sage-500 transition-colors">Budget: Low to High</button>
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
                  className={`group rounded-[3rem] overflow-hidden shadow-2xl border transition-all duration-500 flex flex-col h-full ${
                    index % 3 === 1 ? 'bg-sage-100/50 border-sage-200' : 'bg-white/80 border-white/50'
                  }`}
                >
                  {/* Image Container */}
                  <div className="relative h-72 p-4">
                    <div className="w-full h-full rounded-[2.5rem] overflow-hidden shadow-inner">
                      <img 
                        src={restaurant.image} 
                        alt={restaurant.name}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                    </div>
                    <div className="absolute top-8 left-8 flex gap-2">
                      <div className="px-4 py-2 bg-white/90 backdrop-blur-md rounded-full text-[10px] font-black uppercase tracking-widest shadow-lg text-sage-600">
                        {restaurant.matchScore}% Match
                      </div>
                    </div>
                    <div className="absolute bottom-8 right-8">
                      <div className="w-14 h-14 bg-primary-500 text-cream rounded-full flex items-center justify-center shadow-xl font-black text-xs group-hover:rotate-12 transition-transform">
                        HOT
                      </div>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-10 pt-4 flex flex-col flex-grow">
                    <div className="flex justify-between items-start mb-6">
                      <h3 className="text-3xl font-black text-sage-600 leading-tight font-serif">{restaurant.name}</h3>
                      <div className="flex items-center gap-1.5 px-3 py-1 bg-primary-50 text-primary-600 rounded-lg font-black text-xs">
                        {restaurant.rating} <Star size={12} className="fill-current" />
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2 mb-8">
                      {restaurant.cuisine.map(c => (
                        <span key={c} className="text-[10px] font-black uppercase tracking-widest text-sage-400 px-3 py-1 bg-sage-50 rounded-full">
                          {c}
                        </span>
                      ))}
                    </div>

                    <div className="mt-auto space-y-4 pt-8 border-t border-sage-100">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2 text-sage-400 font-bold text-xs uppercase tracking-widest">
                          <MapPin size={14} className="text-primary-500" />
                          <span>{restaurant.location.split(',')[0]}</span>
                        </div>
                        <div className="flex items-center gap-1 text-sage-600 font-black text-xl">
                          <IndianRupee size={16} />
                          <span>{restaurant.budget}</span>
                        </div>
                      </div>
                      
                      <button className="w-full py-5 bg-sage-600 text-cream rounded-2xl font-black text-xs uppercase tracking-[0.2em] hover:bg-primary-500 transition-all duration-300 shadow-xl shadow-sage-100 group-hover:shadow-primary-100">
                        Reserve Table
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
