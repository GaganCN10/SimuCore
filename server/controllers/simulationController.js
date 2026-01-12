import Simulation from '../models/Simulation.js';
import simulatorService from '../services/simulatorService.js';
import { validateSimulationConfig } from '../utils/validator.js';

export const runSimulation = async (req, res) => {
  try {
    const { cacheSize, blockSize, associativity, policy, instructions } = req.body;

    const validation = validateSimulationConfig({
      cacheSize: parseInt(cacheSize),
      blockSize: parseInt(blockSize),
      associativity: parseInt(associativity),
      policy
    });

    if (!validation.isValid) {
      return res.status(400).json({
        error: 'Invalid configuration',
        details: validation.errors
      });
    }

    if (!instructions || instructions.trim().length === 0) {
      return res.status(400).json({
        error: 'Instructions file content is required'
      });
    }

    const config = {
      cacheSize: parseInt(cacheSize),
      blockSize: parseInt(blockSize),
      associativity: parseInt(associativity),
      policy: policy.toUpperCase()
    };

    const result = await simulatorService.runSimulation(config, instructions);

    if (!result.success) {
      return res.status(500).json({
        error: 'Simulation failed',
        message: result.error
      });
    }

    const simulation = new Simulation({
      config,
      results: result.results,
      executionTime: result.executionTime,
      status: 'success'
    });

    await simulation.save();

    res.status(201).json({
      message: 'Simulation completed successfully',
      data: simulation
    });

  } catch (error) {
    console.error('Controller error:', error);
    res.status(500).json({
      error: 'Internal server error',
      message: error.message
    });
  }
};

export const getAllSimulations = async (req, res) => {
  try {
    const { policy, limit = 50 } = req.query;

    const filter = {};
    if (policy) {
      filter['config.policy'] = policy.toUpperCase();
    }

    const simulations = await Simulation
      .find(filter)
      .sort({ createdAt: -1 })
      .limit(parseInt(limit));

    res.json({
      count: simulations.length,
      data: simulations
    });

  } catch (error) {
    res.status(500).json({
      error: 'Failed to fetch simulations',
      message: error.message
    });
  }
};

export const getSimulationById = async (req, res) => {
  try {
    const { id } = req.params;

    const simulation = await Simulation.findById(id);

    if (!simulation) {
      return res.status(404).json({
        error: 'Simulation not found'
      });
    }

    res.json({ data: simulation });

  } catch (error) {
    res.status(500).json({
      error: 'Failed to fetch simulation',
      message: error.message
    });
  }
};

export const deleteSimulation = async (req, res) => {
  try {
    const { id } = req.params;

    const simulation = await Simulation.findByIdAndDelete(id);

    if (!simulation) {
      return res.status(404).json({
        error: 'Simulation not found'
      });
    }

    res.json({
      message: 'Simulation deleted successfully'
    });

  } catch (error) {
    res.status(500).json({
      error: 'Failed to delete simulation',
      message: error.message
    });
  }
};
