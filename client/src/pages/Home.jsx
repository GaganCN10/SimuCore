import React, { useState } from 'react';
import SimulationForm from '../components/SimulationForm';
import ResultsDisplay from '../components/ResultsDisplay';
import PerformanceCharts from '../components/PerformanceCharts';
import SimulationHistory from '../components/SimulationHistory';
import { runSimulation } from '../services/api';

const Home = () => {
  const [currentSimulation, setCurrentSimulation] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleRunSimulation = async (config) => {
    try {
      setLoading(true);
      setError(null);
      
      const result = await runSimulation(config);
      setCurrentSimulation(result.data);
      
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to run simulation');
      console.error('Simulation error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-8 rounded-lg shadow-lg">
        <h1 className="text-3xl font-bold mb-2">Welcome to SimuCore</h1>
        <p className="text-lg opacity-90">
          Simulate CPU & Cache behavior with configurable parameters and visualize performance metrics
        </p>
      </div>

      {/* Error Display */}
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded">
          <strong>Error:</strong> {error}
        </div>
      )}

      {/* Main Grid */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Simulation Form */}
        <div>
          <SimulationForm onSubmit={handleRunSimulation} loading={loading} />
        </div>

        {/* Results Display */}
        <div>
          {currentSimulation ? (
            <>
              <ResultsDisplay simulation={currentSimulation} />
              <div className="mt-6">
                <PerformanceCharts results={currentSimulation.results} />
              </div>
            </>
          ) : (
            <div className="bg-white p-12 rounded-lg shadow-md text-center text-gray-500">
              <svg className="w-24 h-24 mx-auto mb-4 opacity-20" fill="currentColor" viewBox="0 0 20 20">
                <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z" />
              </svg>
              <p className="text-lg">No simulation results yet</p>
              <p className="text-sm mt-2">Configure and run a simulation to see results here</p>
            </div>
          )}
        </div>
      </div>

      {/* History Section */}
      <SimulationHistory key={currentSimulation?._id} />
    </div>
  );
};

export default Home;
