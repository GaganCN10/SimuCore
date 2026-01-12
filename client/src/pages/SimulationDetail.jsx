import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getSimulationById } from '../services/api';
import ResultsDisplay from '../components/ResultsDisplay';
import PerformanceCharts from '../components/PerformanceCharts';

const SimulationDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [simulation, setSimulation] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadSimulation();
  }, [id]);

  const loadSimulation = async () => {
    try {
      const data = await getSimulationById(id);
      setSimulation(data.data);
    } catch (error) {
      console.error('Failed to load simulation:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="text-center py-12">Loading...</div>;
  }

  if (!simulation) {
    return (
      <div className="text-center py-12">
        <p className="text-xl text-gray-600">Simulation not found</p>
        <button
          onClick={() => navigate('/')}
          className="mt-4 text-blue-600 hover:text-blue-800"
        >
          Back to Home
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <button
        onClick={() => navigate('/')}
        className="text-blue-600 hover:text-blue-800 flex items-center gap-2"
      >
        ← Back to Home
      </button>

      <ResultsDisplay simulation={simulation} />
      <PerformanceCharts results={simulation.results} />
    </div>
  );
};

export default SimulationDetail;
