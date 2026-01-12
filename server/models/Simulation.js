import mongoose from 'mongoose';

const simulationSchema = new mongoose.Schema({
  config: {
    cacheSize: { type: Number, required: true, min: 1 },
    blockSize: { type: Number, required: true, min: 1 },
    associativity: { type: Number, required: true, min: 1 },
    policy: { 
      type: String, 
      required: true,
      enum: ['LRU', 'FIFO', 'LFU', 'RANDOM']
    }
  },
  results: {
    cycles: { type: Number, required: true },
    instructions: { type: Number, required: true },
    ipc: { type: Number, required: true },
    cpi: { type: Number, required: true },
    cacheHits: { type: Number, required: true },
    cacheMisses: { type: Number, required: true },
    hitRate: { type: Number, required: true },
    missRate: { type: Number, required: true }
  },
  executionTime: { type: Number, default: 0 },
  status: {
    type: String,
    enum: ['success', 'failed'],
    default: 'success'
  }
}, {
  timestamps: true
});

simulationSchema.index({ createdAt: -1 });
simulationSchema.index({ 'config.policy': 1 });

export default mongoose.model('Simulation', simulationSchema);
