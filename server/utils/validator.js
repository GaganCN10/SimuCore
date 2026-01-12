export const validateSimulationConfig = (config) => {
  const errors = [];

  if (!config.cacheSize || config.cacheSize < 1 || config.cacheSize > 1024) {
    errors.push('Cache size must be between 1 and 1024 KB');
  }

  if (!config.blockSize || config.blockSize < 1 || config.blockSize > 256) {
    errors.push('Block size must be between 1 and 256 bytes');
  }

  if (!config.associativity || config.associativity < 1 || config.associativity > 16) {
    errors.push('Associativity must be between 1 and 16');
  }

  const validPolicies = ['LRU', 'FIFO', 'LFU', 'RANDOM'];
  if (!config.policy || !validPolicies.includes(config.policy.toUpperCase())) {
    errors.push(`Policy must be one of: ${validPolicies.join(', ')}`);
  }

  const cacheBlocks = (config.cacheSize * 1024) / config.blockSize;
  if (cacheBlocks < config.associativity) {
    errors.push('Invalid configuration: cache blocks cannot be less than associativity');
  }

  return {
    isValid: errors.length === 0,
    errors
  };
};
