import React from 'react';
import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const PerformanceCharts = ({ results }) => {
  // Data for Hit/Miss chart
  const hitMissData = [
    { name: 'Hits', value: results.cacheHits, color: '#10b981' },
    { name: 'Misses', value: results.cacheMisses, color: '#ef4444' }
  ];

  // Data for performance metrics
  const metricsData = [
    { name: 'IPC', value: results.ipc },
    { name: 'CPI', value: results.cpi }
  ];

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-4">Performance Visualization</h2>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Cache Hit/Miss Pie Chart */}
        <div>
          <h3 className="text-lg font-semibold mb-2 text-center">Cache Hit vs Miss</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={hitMissData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={100}
                label={({ name, value, percent }) => 
                  `${name}: ${value} (${(percent * 100).toFixed(1)}%)`
                }
              >
                {hitMissData.map((entry, index) => (
                  <Cell key={index} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* IPC/CPI Bar Chart */}
        <div>
          <h3 className="text-lg font-semibold mb-2 text-center">IPC & CPI Metrics</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={metricsData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="value" fill="#3b82f6" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
        <div className="bg-blue-50 p-3 rounded">
          <p className="text-sm text-gray-600">Total Accesses</p>
          <p className="text-xl font-bold text-blue-700">
            {results.cacheHits + results.cacheMisses}
          </p>
        </div>
        <div className="bg-green-50 p-3 rounded">
          <p className="text-sm text-gray-600">Hit Rate</p>
          <p className="text-xl font-bold text-green-700">
            {results.hitRate.toFixed(2)}%
          </p>
        </div>
        <div className="bg-purple-50 p-3 rounded">
          <p className="text-sm text-gray-600">Total Cycles</p>
          <p className="text-xl font-bold text-purple-700">
            {results.cycles.toLocaleString()}
          </p>
        </div>
        <div className="bg-orange-50 p-3 rounded">
          <p className="text-sm text-gray-600">Instructions</p>
          <p className="text-xl font-bold text-orange-700">
            {results.instructions.toLocaleString()}
          </p>
        </div>
      </div>
    </div>
  );
};

export default PerformanceCharts;
