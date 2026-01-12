import express from 'express';
import {
  runSimulation,
  getAllSimulations,
  getSimulationById,
  deleteSimulation
} from '../controllers/simulationController.js';

const router = express.Router();

router.post('/simulate', runSimulation);
router.get('/simulations', getAllSimulations);
router.get('/simulations/:id', getSimulationById);
router.delete('/simulations/:id', deleteSimulation);

export default router;
