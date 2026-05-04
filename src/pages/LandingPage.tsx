import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, Play } from 'lucide-react';

const LandingPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="relative min-h-screen bg-dark-bg overflow-hidden flex flex-col">
      {/* Background Image with Gradient Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&q=80&w=2000" 
          alt="Hero"
          className="w-full h-full object-cover opacity-40 scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-dark-bg via-dark-bg/60 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex-grow flex flex-col items-center justify-end px-6 pb-32 text-center max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="w-full"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/5 backdrop-blur-md border border-white/10 rounded-full text-xs font-bold mb-8 text-primary-300">
            <Sparkles size={14} />
            <span>Premium Culinary Experience</span>
          </div>
          
          <h1 className="text-6xl md:text-8xl font-black mb-8 leading-[1.1] tracking-tight">
            Discover the <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-primary-600">Perfect Taste</span>
          </h1>
          
          <p className="text-lg text-text-muted mb-12 max-w-xl mx-auto leading-relaxed">
            Uncover the finest kitchens and hidden gems curated specifically for your palate. Elevate your dining experience tonight.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate('/preferences')}
              className="group btn-primary text-lg px-12 py-5 flex items-center gap-3 w-full sm:w-auto"
            >
              Start Exploring
              <ArrowRight className="group-hover:translate-x-1 transition-transform" />
            </motion.button>
            
            <button className="flex items-center gap-3 text-white font-bold hover:text-primary-500 transition-colors px-8 py-5">
              <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center backdrop-blur-md">
                <Play size={20} className="fill-current ml-1" />
              </div>
              How it works
            </button>
          </div>
        </motion.div>
      </div>

      {/* Floating Preview Card (Like the image) */}
      <motion.div 
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.5, duration: 1 }}
        className="absolute bottom-20 right-10 hidden xl:block z-20"
      >
        <div className="bg-dark-card/90 backdrop-blur-xl border border-white/10 p-6 rounded-[2.5rem] shadow-2xl w-80">
          <div className="h-48 rounded-3xl overflow-hidden mb-6">
            <img src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&q=80&w=800" alt="Preview" className="w-full h-full object-cover" />
          </div>
          <h4 className="text-xl font-bold mb-2">Mediterranean Bowl</h4>
          <div className="flex justify-between items-center text-sm">
            <span className="text-primary-500 font-bold">★ 4.9</span>
            <span className="text-text-muted">High Protein</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default LandingPage;
