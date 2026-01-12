import React, { useState, useEffect } from 'react';
import { getAllSimulations } from '../services/api';
import { useNavigate } from 'react-router-dom';

const SimulationHistory = () => {
  const [simulations, setSimulations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    loadSimulations();
  }, [filter]);

  const loadSimulations = async () => {
    try {
      setLoading(true);
      const data = await getAllSimulations(filter || null);
      setSimulations(data.data);
    } catch (error) {
      console.error('Failed to load simulations:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="text-center py-8">Loading history...</div>;
  }

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold">Simulation History</h2>
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="p-2 border rounded"
        >
          <option value="">All Policies</option>
          <option value="LRU">LRU</option>
          <option value="FIFO">FIFO</option>
          <option value="LFU">LFU</option>
          <option value="RANDOM">RANDOM</option>
        </select>
      </div>

      {simulations.length === 0 ? (
        <p className="text-gray-500 text-center py-8">No simulations found</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50">
              <tr>
                <th className="p-3 text-left">Date</th>
                <th className="p-3 text-left">Config</th>
                <th className="p-3 text-left">Policy</th>
                <th className="p-3 text-right">Hit Rate</th>
                <th className="p-3 text-right">IPC</th>
                <th className="p-3 text-center">Action</th>
              </tr>
            </thead>
            <tbody>
              {simulations.map((sim) => (
                <tr key={sim._id} className="border-t hover:bg-gray-50">
                  <td className="p-3">
                    {new Date(sim.createdAt).toLocaleDateString()}
                  </td>
                  <td className="p-3">
                    {sim.config.cacheSize}KB / {sim.config.blockSize}B / {sim.config.associativity}-way
                  </td>
                  <td className="p-3">
                    <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs font-semibold">
                      {sim.config.policy}
                    </span>
                  </td>
                  <td className="p-3 text-right font-semibold">
                    {sim.results.hitRate.toFixed(2)}%
                  </td>
                  <td className="p-3 text-right">
                    {sim.results.ipc.toFixed(3)}
                  </td>
                  <td className="p-3 text-center">
                    <button
                      onClick={() => navigate(`/simulation/${sim._id}`)}
                      className="text-blue-600 hover:text-blue-800 font-medium"
                    >
                      View
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default SimulationHistory;
