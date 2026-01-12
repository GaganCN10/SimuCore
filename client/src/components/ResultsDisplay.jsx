import React from 'react';

const ResultsDisplay = ({ simulation }) => {
  const { config, results, executionTime, createdAt } = simulation;

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-4">Simulation Results</h2>

      {/* Configuration Summary */}
      <div className="mb-6">
        <h3 className="text-lg font-semibold mb-2 text-gray-700">Configuration</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
          <div className="bg-gray-50 p-3 rounded">
            <p className="text-gray-600">Cache Size</p>
            <p className="font-bold">{config.cacheSize} KB</p>
          </div>
          <div className="bg-gray-50 p-3 rounded">
            <p className="text-gray-600">Block Size</p>
            <p className="font-bold">{config.blockSize} B</p>
          </div>
          <div className="bg-gray-50 p-3 rounded">
            <p className="text-gray-600">Associativity</p>
            <p className="font-bold">{config.associativity}-way</p>
          </div>
          <div className="bg-gray-50 p-3 rounded">
            <p className="text-gray-600">Policy</p>
            <p className="font-bold">{config.policy}</p>
          </div>
        </div>
      </div>

      {/* Performance Metrics */}
      <div className="mb-6">
        <h3 className="text-lg font-semibold mb-2 text-gray-700">Performance Metrics</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          <MetricCard
            label="Total Cycles"
            value={results.cycles.toLocaleString()}
            color="blue"
          />
          <MetricCard
            label="Instructions"
            value={results.instructions.toLocaleString()}
            color="green"
          />
          <MetricCard
            label="IPC"
            value={results.ipc.toFixed(3)}
            color="purple"
          />
          <MetricCard
            label="CPI"
            value={results.cpi.toFixed(3)}
            color="orange"
          />
          <MetricCard
            label="Execution Time"
            value={`${executionTime}ms`}
            color="gray"
          />
        </div>
      </div>

      {/* Cache Statistics */}
      <div>
        <h3 className="text-lg font-semibold mb-2 text-gray-700">Cache Statistics</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <MetricCard
            label="Cache Hits"
            value={results.cacheHits.toLocaleString()}
            color="green"
          />
          <MetricCard
            label="Cache Misses"
            value={results.cacheMisses.toLocaleString()}
            color="red"
          />
          <MetricCard
            label="Hit Rate"
            value={`${results.hitRate.toFixed(2)}%`}
            color="green"
          />
          <MetricCard
            label="Miss Rate"
            value={`${results.missRate.toFixed(2)}%`}
            color="red"
          />
        </div>
      </div>

      <p className="text-xs text-gray-500 mt-4">
        Simulated on: {new Date(createdAt).toLocaleString()}
      </p>
    </div>
  );
};

const MetricCard = ({ label, value, color }) => {
  const colorClasses = {
    blue: 'bg-blue-50 border-blue-200 text-blue-700',
    green: 'bg-green-50 border-green-200 text-green-700',
    purple: 'bg-purple-50 border-purple-200 text-purple-700',
    orange: 'bg-orange-50 border-orange-200 text-orange-700',
    red: 'bg-red-50 border-red-200 text-red-700',
    gray: 'bg-gray-50 border-gray-200 text-gray-700'
  };

  return (
    <div className={`p-4 rounded border-2 ${colorClasses[color]}`}>
      <p className="text-sm opacity-80 mb-1">{label}</p>
      <p className="text-2xl font-bold">{value}</p>
    </div>
  );
};

export default ResultsDisplay;
