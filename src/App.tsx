import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import PreferencesPage from './pages/PreferencesPage';
import ResultsPage from './pages/ResultsPage';
import Navbar from './components/Navbar';
import BottomNav from './components/BottomNav';

const App: React.FC = () => {
  return (
    <Router>
      <div className="min-h-screen bg-dark-bg text-text-main font-sans selection:bg-primary-500/30 pb-24">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route 
            path="/preferences" 
            element={<><Navbar /><PreferencesPage /><BottomNav /></>} 
          />
          <Route 
            path="/results" 
            element={<><Navbar /><ResultsPage /><BottomNav /></>} 
          />
        </Routes>
      </div>
    </Router>
  );
};

export default App;
