import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import SimulationDetail from './pages/SimulationDetail';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <header className="bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg">
          <div className="container mx-auto px-4 py-6">
            <Link to="/" className="block">
              <h1 className="text-4xl font-bold tracking-tight">SimuCore</h1>
              <p className="text-blue-100 mt-1">CPU & Cache Simulator with Real-Time Visualization</p>
            </Link>
          </div>
        </header>
        
        {/* Main Content */}
        <main className="container mx-auto px-4 py-8">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/simulation/:id" element={<SimulationDetail />} />
          </Routes>
        </main>

        {/* Footer */}
        <footer className="bg-gray-800 text-gray-300 mt-12">
          <div className="container mx-auto px-4 py-6 text-center">
            <p className="text-sm">
              SimuCore - Built with <span className="text-red-400">♥</span> using C++ & MERN Stack
            </p>
            <p className="text-xs text-gray-500 mt-2">
              Demonstrates clean separation between simulation engine and web interface
            </p>
          </div>
        </footer>
      </div>
    </Router>
  );
}

export default App;
