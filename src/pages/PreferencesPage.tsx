import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MapPin, ChefHat, Wallet, Star, ChevronLeft } from 'lucide-react';

const cuisines = ['Indian', 'Chinese', 'Italian', 'Fast Food', 'Mexican', 'Japanese', 'Continental'];

const PreferencesPage: React.FC = () => {
  const navigate = useNavigate();
  const [budget, setBudget] = useState(1000);
  const [selectedCuisines, setSelectedCuisines] = useState<string[]>([]);
  const [minRating, setMinRating] = useState(4.0);
  const [location, setLocation] = useState('Pune');

  const toggleCuisine = (cuisine: string) => {
    setSelectedCuisines(prev => 
      prev.includes(cuisine) ? prev.filter(c => c !== cuisine) : [...prev, cuisine]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/results');
  };

  return (
    <div className="min-h-screen bg-cream py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background Blobs */}
      <div className="blob w-96 h-96 bg-sage-200 -top-24 -left-24" />
      <div className="blob w-96 h-96 bg-primary-200 -bottom-24 -right-24" />

      <div className="max-w-2xl mx-auto relative z-10">
        <button 
          onClick={() => navigate('/')}
          className="flex items-center gap-2 text-sage-400 hover:text-sage-600 mb-8 transition-colors font-bold uppercase tracking-widest text-xs"
        >
          <ChevronLeft size={16} />
          Back to Home
        </button>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="card bg-white/60"
        >
          <div className="text-center mb-12">
            <h2 className="text-4xl font-black text-sage-600 mb-2 font-serif">Set Your Taste</h2>
            <p className="text-sage-400 font-medium">Fine dining begins with your preferences.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-10">
            {/* Location */}
            <div className="space-y-4">
              <label className="flex items-center gap-3 text-sm font-bold text-sage-600 uppercase tracking-widest">
                <MapPin size={18} className="text-primary-500" />
                Location
              </label>
              <input 
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="input-field"
                placeholder="Where should we look?"
              />
            </div>

            {/* Budget */}
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <label className="flex items-center gap-3 text-sm font-bold text-sage-600 uppercase tracking-widest">
                  <Wallet size={18} className="text-primary-500" />
                  Your Budget
                </label>
                <span className="text-primary-500 font-black text-lg">₹{budget}</span>
              </div>
              <input 
                type="range"
                min="100"
                max="2000"
                step="50"
                value={budget}
                onChange={(e) => setBudget(parseInt(e.target.value))}
                className="w-full h-2 bg-sage-100 rounded-lg appearance-none cursor-pointer accent-sage-500"
              />
            </div>

            {/* Cuisine */}
            <div className="space-y-4">
              <label className="flex items-center gap-3 text-sm font-bold text-sage-600 uppercase tracking-widest">
                <ChefHat size={18} className="text-primary-500" />
                Cuisines
              </label>
              <div className="flex flex-wrap gap-2">
                {cuisines.map(cuisine => (
                  <button
                    key={cuisine}
                    type="button"
                    onClick={() => toggleCuisine(cuisine)}
                    className={`px-6 py-3 rounded-xl text-sm font-bold transition-all duration-300 ${
                      selectedCuisines.includes(cuisine)
                        ? 'bg-sage-500 text-cream shadow-xl shadow-sage-200'
                        : 'bg-white border-2 border-sage-50 text-sage-400 hover:border-sage-200'
                    }`}
                  >
                    {cuisine}
                  </button>
                ))}
              </div>
            </div>

            {/* Minimum Rating */}
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <label className="flex items-center gap-3 text-sm font-bold text-sage-600 uppercase tracking-widest">
                  <Star size={18} className="text-primary-500" />
                  Min Rating
                </label>
                <span className="text-sage-500 font-black">{minRating} ⭐</span>
              </div>
              <input 
                type="range"
                min="3.0"
                max="5.0"
                step="0.1"
                value={minRating}
                onChange={(e) => setMinRating(parseFloat(e.target.value))}
                className="w-full h-2 bg-sage-100 rounded-lg appearance-none cursor-pointer accent-sage-500"
              />
            </div>

            <button 
              type="submit"
              className="w-full btn-primary text-xl py-6 shadow-2xl shadow-sage-200"
            >
              Reveal Results
            </button>
          </form>
        </motion.div>
      </div>
    </div>
  );
};

export default PreferencesPage;
