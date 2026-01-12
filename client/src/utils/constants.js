export const REPLACEMENT_POLICIES = ['LRU', 'FIFO', 'LFU', 'RANDOM'];

export const PRESET_CONFIGS = [
  {
    name: 'Small Direct-Mapped',
    config: {
      cacheSize: 8,
      blockSize: 32,
      associativity: 1,
      policy: 'LRU'
    }
  },
  {
    name: 'Medium 4-Way Set-Associative',
    config: {
      cacheSize: 32,
      blockSize: 64,
      associativity: 4,
      policy: 'LRU'
    }
  },
  {
    name: 'Large 8-Way Set-Associative',
    config: {
      cacheSize: 128,
      blockSize: 64,
      associativity: 8,
      policy: 'LRU'
    }
  },
  {
    name: 'Fully Associative (16-way)',
    config: {
      cacheSize: 16,
      blockSize: 32,
      associativity: 16,
      policy: 'LFU'
    }
  }
];

export const SAMPLE_INSTRUCTIONS = `# Sample Memory Access Pattern
# Format: <operation> <address>
LOAD 0x1000
LOAD 0x1004
STORE 0x2000
LOAD 0x1008
LOAD 0x1000
STORE 0x2004
LOAD 0x3000
LOAD 0x1004
LOAD 0x100C
STORE 0x2008
LOAD 0x4000
LOAD 0x1010
LOAD 0x1000
STORE 0x200C
LOAD 0x5000
LOAD 0x1014
LOAD 0x1004
LOAD 0x1018
STORE 0x2010
LOAD 0x6000`;
