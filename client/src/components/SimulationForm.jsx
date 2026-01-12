import React, { useState } from 'react';
import { REPLACEMENT_POLICIES, PRESET_CONFIGS, SAMPLE_INSTRUCTIONS } from '../utils/constants';

const SimulationForm = ({ onSubmit, loading }) => {
  const [config, setConfig] = useState({
    cacheSize: 32,
    blockSize: 64,
    associativity: 4,
    policy: 'LRU',
    instructions: SAMPLE_INSTRUCTIONS
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setConfig(prev => ({
      ...prev,
      [name]: name === 'instructions' || name === 'policy' ? value : parseInt(value)
    }));
  };

  const handlePresetSelect = (e) => {
    const preset = PRESET_CONFIGS.find(p => p.name === e.target.value);
    if (preset) {
      setConfig(prev => ({
        ...prev,
        ...preset.config
      }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(config);
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-4">Simulation Configuration</h2>

      {/* Preset Selection */}
      <div className="mb-4">
        <label className="block text-sm font-medium mb-2">Preset Configurations</label>
        <select 
          onChange={handlePresetSelect}
          className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500"
        >
          <option value="">-- Select Preset --</option>
          {PRESET_CONFIGS.map(preset => (
            <option key={preset.name} value={preset.name}>{preset.name}</option>
          ))}
        </select>
      </div>

      <div className="grid md:grid-cols-2 gap-4 mb-4">
        {/* Cache Size */}
        <div>
          <label className="block text-sm font-medium mb-2">
            Cache Size (KB)
          </label>
          <input
            type="number"
            name="cacheSize"
            value={config.cacheSize}
            onChange={handleChange}
            min="1"
            max="1024"
            required
            className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Block Size */}
        <div>
          <label className="block text-sm font-medium mb-2">
            Block Size (Bytes)
          </label>
          <input
            type="number"
            name="blockSize"
            value={config.blockSize}
            onChange={handleChange}
            min="1"
            max="256"
            required
            className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Associativity */}
        <div>
          <label className="block text-sm font-medium mb-2">
            Associativity
          </label>
          <input
            type="number"
            name="associativity"
            value={config.associativity}
            onChange={handleChange}
            min="1"
            max="16"
            required
            className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500"
          />
          <p className="text-xs text-gray-500 mt-1">
            1 = Direct-mapped, Full = Fully associative
          </p>
        </div>

        {/* Replacement Policy */}
        <div>
          <label className="block text-sm font-medium mb-2">
            Replacement Policy
          </label>
          <select
            name="policy"
            value={config.policy}
            onChange={handleChange}
            required
            className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500"
          >
            {REPLACEMENT_POLICIES.map(policy => (
              <option key={policy} value={policy}>{policy}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Instructions */}
      <div className="mb-4">
        <label className="block text-sm font-medium mb-2">
          Instruction File Content
        </label>
        <textarea
          name="instructions"
          value={config.instructions}
          onChange={handleChange}
          rows="10"
          required
          className="w-full p-2 border rounded font-mono text-sm focus:ring-2 focus:ring-blue-500"
          placeholder="Enter memory access instructions..."
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-blue-600 text-white py-3 rounded font-semibold hover:bg-blue-700 disabled:bg-gray-400 transition"
      >
        {loading ? 'Running Simulation...' : 'Run Simulation'}
      </button>
    </form>
  );
};

export default SimulationForm;
