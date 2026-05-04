import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Utensils, ArrowRight, Sparkles } from 'lucide-react';

const LandingPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-[#fefae0]">
      {/* Background Blobs */}
      <div className="blob w-[600px] h-[600px] bg-sage-200 -top-48 -left-48" />
      <div className="blob w-[500px] h-[500px] bg-primary-200 -bottom-48 -right-48" />
      <div className="blob w-[400px] h-[400px] bg-sage-300 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />

      {/* Hero Content */}
      <div className="z-10 w-full max-w-7xl px-8 flex flex-col lg:flex-row items-center justify-between gap-16 py-20">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex-1 text-left"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-sage-100 text-sage-600 rounded-full text-xs font-bold mb-10 tracking-widest uppercase">
            <Sparkles size={14} />
            <span>Discover Gourmet Dining</span>
          </div>
          
          <h1 className="text-7xl md:text-8xl font-black text-sage-600 mb-8 leading-[0.9] font-serif">
            DineX <br />
            <span className="text-primary-500 italic">Experience</span>
          </h1>
          
          <p className="text-xl text-sage-600/70 mb-12 max-w-lg leading-relaxed font-medium">
            Find the perfect place to eat based on your taste. Curated recommendations from the finest kitchens in the city.
          </p>

          <div className="flex flex-col sm:flex-row gap-6">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate('/preferences')}
              className="group btn-primary text-lg px-10 py-5 flex items-center gap-3"
            >
              Find Restaurants
              <ArrowRight className="group-hover:translate-x-1 transition-transform" />
            </motion.button>
            
            <button className="px-10 py-5 border-2 border-sage-500 text-sage-600 rounded-full font-bold text-lg hover:bg-sage-50 transition-all">
              View Our Menu
            </button>
          </div>
        </motion.div>

        {/* Right Side Image Composition */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8, rotate: 10 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="flex-1 relative"
        >
          {/* Main Large Image */}
          <div className="relative w-[500px] h-[500px] md:w-[600px] md:h-[600px] rounded-[10rem] overflow-hidden border-[12px] border-sage-100 shadow-2xl">
            <img 
              src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=1200" 
              alt="Gourmet Dish"
              className="w-full h-full object-cover"
            />
          </div>
          
          {/* Decorative Shape (Greenish circle in the back) */}
          <div className="absolute -top-10 -right-10 w-64 h-64 bg-sage-500/20 rounded-full -z-10" />
          
          {/* Floating Card (Small preview) */}
          <motion.div 
            animate={{ y: [0, -20, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -bottom-10 -left-10 bg-white p-6 rounded-[2rem] shadow-2xl border border-sage-100 max-w-[240px]"
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 rounded-xl overflow-hidden">
                <img src="https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&q=80&w=100" alt="Quick Dish" />
              </div>
              <div>
                <h4 className="font-serif font-bold text-sage-600">Spicy Ramen</h4>
                <p className="text-xs text-sage-400">★ 4.9 (2k+)</p>
              </div>
            </div>
            <div className="h-1.5 w-full bg-sage-50 rounded-full overflow-hidden">
              <div className="h-full w-[90%] bg-primary-500" />
            </div>
            <p className="text-[10px] text-sage-400 mt-2 font-bold uppercase tracking-widest">Top Rated Choice</p>
          </motion.div>
        </motion.div>
      </div>

      <footer className="absolute bottom-10 w-full max-w-7xl px-8 flex justify-between items-center text-sage-400 text-sm font-bold tracking-widest uppercase">
        <div className="flex gap-8">
          <span>Instagram</span>
          <span>Facebook</span>
          <span>Twitter</span>
        </div>
        <div>© 2026 DineX Studio</div>
      </footer>
    </div>
  );
};

export default LandingPage;
