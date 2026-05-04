import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import PreferencesPage from './pages/PreferencesPage';
import ResultsPage from './pages/ResultsPage';
import Navbar from './components/Navbar';

const App: React.FC = () => {
  return (
    <Router>
      <div className="min-h-screen bg-[#fafafa] text-gray-900 font-sans">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route 
            path="/preferences" 
            element={<><Navbar /><PreferencesPage /></>} 
          />
          <Route 
            path="/results" 
            element={<><Navbar /><ResultsPage /></>} 
          />
        </Routes>
      </div>
    </Router>
  );
};

export default App;
