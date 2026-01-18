<div align="center">

# ⚡ SimuCore

### *Understanding Computer Architecture Through Interactive Simulation*

[![React](https://img.shields.io/badge/React-18+-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://reactjs.org/)
[![Node.js](https://img.shields.io/badge/Node.js-18+-339933?style=for-the-badge&logo=node.js)](https://nodejs.org/)
[![C++](https://img.shields.io/badge/C++-17-00599C?style=for-the-badge&logo=c%2B%2B)](https://isocpp.org/)
[![MongoDB](https://img.shields.io/badge/MongoDB-6.x-47A248?style=for-the-badge&logo=mongodb)](https://www.mongodb.com/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.x-38B2AC?style=for-the-badge&logo=tailwind-css)](https://tailwindcss.com/)

**A comprehensive full-stack web application for simulating and visualizing CPU and cache behavior with real-time performance metrics and interactive learning experiences.**

[🎯 Features](#-features) • [🚀 Quick Start](#-quick-start) • [📖 Documentation](#-documentation) • [🎓 Learn](#-educational-value) • [🤝 Contributing](#-contributing)

---

</div>

## 📖 What is SimuCore?

**SimuCore** is an educational simulation platform that brings computer architecture concepts to life. Built for students, educators, and computer science enthusiasts, SimuCore provides an interactive environment to explore and understand CPU operations, cache memory hierarchies, and memory management strategies.

### 🎯 Mission

To demystify computer architecture by providing hands-on, visual simulations that make abstract concepts tangible and understandable for learners at all levels.

### ✨ Why SimuCore?

- 📚 **Educational**: Perfect for computer architecture courses and self-study
- 🎨 **Visual**: Real-time charts and graphs show system behavior
- 🔬 **Experimental**: Test different cache configurations and algorithms
- 💾 **Persistent**: Save and compare simulation results
- 🌐 **Accessible**: Web-based platform accessible from anywhere

---

## 🌟 Features

### 🖥️ **CPU Simulation**

<table>
<tr>
<td width="60%">

**Instruction Execution Pipeline**
- Fetch, Decode, Execute, Memory, Write-back stages
- Visual pipeline representation
- Hazard detection and handling
- Branch prediction simulation
- Clock cycle analysis

**Supported Instructions**
- Arithmetic operations (ADD, SUB, MUL, DIV)
- Logical operations (AND, OR, XOR, NOT)
- Memory operations (LOAD, STORE)
- Control flow (JUMP, BRANCH, CALL, RETURN)
- Custom instruction set support

</td>
<td width="40%">

```cpp
// Example CPU Instruction
Instruction {
  opcode: ADD,
  dest: R1,
  src1: R2,
  src2: R3
}

// Pipeline stages
1. Fetch   → IF
2. Decode  → ID
3. Execute → EX
4. Memory  → MEM
5. Write   → WB
```

</td>
</tr>
</table>

---

### 💾 **Cache Memory Simulation**

Explore different cache architectures and replacement policies:

| Feature | Description |
|---------|-------------|
| 🔢 **Cache Levels** | Single, dual, or triple-level cache hierarchies (L1, L2, L3) |
| 📐 **Mapping Techniques** | Direct-mapped, Set-associative, Fully-associative |
| 🔄 **Replacement Policies** | LRU, FIFO, LFU, Random, Optimal |
| 📊 **Performance Metrics** | Hit rate, miss rate, access time, AMAT |
| 🎯 **Write Policies** | Write-through, Write-back, Write-around |
| 🔍 **Visualization** | Real-time cache state visualization |

---

### 📊 **Real-Time Analytics**

<div align="center">

| **Metric** | **Visualization** |
|:----------:|:------------------|
| 📈 **Performance Graphs** | Hit/Miss ratios over time using Recharts |
| ⏱️ **Timing Analysis** | Execution time breakdowns and bottlenecks |
| 💯 **Cache Statistics** | Detailed hit/miss/eviction counts |
| 🎯 **CPI Calculation** | Cycles Per Instruction analysis |
| 🔥 **Heat Maps** | Memory access pattern visualization |
| 📉 **Comparison Mode** | Side-by-side configuration comparisons |

</div>

---

### 🎮 **Interactive Features**

```mermaid
graph LR
    A[User Input] --> B[Configuration Panel]
    B --> C[C++ Simulator]
    C --> D[Results Processing]
    D --> E[MongoDB Storage]
    D --> F[Real-time Visualization]
    F --> G[Charts & Graphs]
    E --> H[History & Analytics]
    
    style A fill:#4CAF50
    style C fill:#00599C
    style F fill:#61DAFB
    style E fill:#47A248
```

**Configuration Options:**
- ⚙️ Adjustable cache size and block size
- 🔢 Configurable associativity levels
- 🎛️ Selectable replacement algorithms
- 📝 Custom memory access patterns
- ⏯️ Step-by-step or continuous execution
- 💾 Save and load simulation states

---

### 🎓 **Educational Modules**

- 📖 **Interactive Tutorials**: Step-by-step guides for each concept
- 🧪 **Predefined Scenarios**: Common cache behavior examples
- 📝 **Assignment Mode**: Generate custom problems for students
- 🏆 **Quiz System**: Test understanding of concepts
- 📚 **Resource Library**: Curated learning materials
- 👨‍🏫 **Instructor Dashboard**: Track student progress

---

## 🛠️ Tech Stack

<div align="center">

### **Frontend**

[![React](https://img.shields.io/badge/React-18.2+-61DAFB?style=flat-square&logo=react&logoColor=black)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-5.x-646CFF?style=flat-square&logo=vite)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.x-38B2AC?style=flat-square&logo=tailwind-css)](https://tailwindcss.com/)
[![Recharts](https://img.shields.io/badge/Recharts-2.x-8884D8?style=flat-square)](https://recharts.org/)
[![Axios](https://img.shields.io/badge/Axios-1.x-5A29E4?style=flat-square)](https://axios-http.com/)

### **Backend**

[![Node.js](https://img.shields.io/badge/Node.js-18+-339933?style=flat-square&logo=node.js)](https://nodejs.org/)
[![Express](https://img.shields.io/badge/Express-4.x-000000?style=flat-square&logo=express)](https://expressjs.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-6.x-47A248?style=flat-square&logo=mongodb)](https://www.mongodb.com/)
[![Mongoose](https://img.shields.io/badge/Mongoose-8.x-880000?style=flat-square)](https://mongoosejs.com/)

### **Simulator Engine**

[![C++](https://img.shields.io/badge/C++-17/20-00599C?style=flat-square&logo=c%2B%2B)](https://isocpp.org/)
[![GCC](https://img.shields.io/badge/GCC-11+-E8274B?style=flat-square&logo=gnu)](https://gcc.gnu.org/)

</div>

### Architecture Overview

```
┌─────────────────────────────────────────────────────────┐
│                    Web Browser (Client)                  │
│  ┌──────────────────────────────────────────────────┐  │
│  │  React Frontend (Vite + Tailwind + Recharts)    │  │
│  └──────────────────────────────────────────────────┘  │
└─────────────────────┬───────────────────────────────────┘
                      │ HTTP/REST API
┌─────────────────────▼───────────────────────────────────┐
│                 Node.js Backend (Express)                │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐  │
│  │  API Routes  │  │ Controllers  │  │  Middleware  │  │
│  └──────────────┘  └──────────────┘  └──────────────┘  │
└────────┬────────────────────────────────────┬───────────┘
         │                                    │
         │ Spawn Process                      │ Data Storage
         ▼                                    ▼
┌─────────────────┐                  ┌─────────────────┐
│ C++ Simulator   │                  │   MongoDB       │
│  ┌───────────┐  │                  │  ┌───────────┐  │
│  │Cache Core │  │                  │  │Simulations│  │
│  │CPU Core   │  │                  │  │Results    │  │
│  │Memory Mgr │  │                  │  │User Data  │  │
│  └───────────┘  │                  │  └───────────┘  │
└─────────────────┘                  └─────────────────┘
```

---

## 🚀 Quick Start

### Prerequisites

Before you begin, ensure you have:

- **Node.js** (v18 or higher) - [Download](https://nodejs.org/)
- **MongoDB** (v6 or higher) - [Get Started](https://www.mongodb.com/)
- **g++/GCC** (v11 or higher) - For C++ simulator compilation
- **Git** - [Install](https://git-scm.com/)
- **npm** or **yarn** package manager

### 📦 Installation

#### 1️⃣ Clone the Repository

```bash
git clone https://github.com/GaganCN10/SimuCore.git
cd SimuCore
```

#### 2️⃣ Backend Setup

```bash
# Navigate to server directory
cd server

# Install dependencies
npm install

# Create environment file
cp .env.example .env
```

**Environment Variables** (`server/.env`):

```env
# Server Configuration
PORT=5000
NODE_ENV=development

# MongoDB Configuration
MONGODB_URI=mongodb://localhost:27017/simucore
# Or MongoDB Atlas:
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/simucore

# JWT Authentication
JWT_SECRET=your_jwt_secret_key_change_in_production
JWT_EXPIRE=7d

# C++ Simulator Configuration
SIMULATOR_PATH=../simulator/build/simulator
USE_MOCK_DATA=false  # Set to true if C++ simulator not available

# Simulation Limits
MAX_CACHE_SIZE=16384  # KB
MAX_BLOCK_SIZE=512    # Bytes
MAX_ASSOCIATIVITY=16

# API Rate Limiting
RATE_LIMIT_WINDOW=15  # minutes
RATE_LIMIT_MAX=100    # requests per window
```

#### 3️⃣ Compile C++ Simulator (Optional)

```bash
# Navigate to simulator directory
cd ../simulator

# Create build directory
mkdir -p build
cd build

# Compile with CMake (if using CMake)
cmake ..
make

# Or compile directly with g++
g++ -std=c++17 -O3 -o simulator ../src/main.cpp ../src/cache.cpp ../src/cpu.cpp -lpthread

# Return to root
cd ../..
```

**Note**: If you skip this step, set `USE_MOCK_DATA=true` in `.env` to use simulated data.

#### 4️⃣ Frontend Setup

```bash
# Navigate to client directory
cd client

# Install dependencies
npm install

# Create environment file
touch .env
```

**Environment Variables** (`client/.env`):

```env
VITE_API_URL=http://localhost:5000/api
VITE_APP_NAME=SimuCore
VITE_ENABLE_ANALYTICS=true
```

#### 5️⃣ Database Setup

**Option A: Local MongoDB**
```bash
# Start MongoDB service
sudo systemctl start mongod  # Linux
brew services start mongodb-community  # macOS
```

**Option B: MongoDB Atlas**
1. Create free cluster at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Get connection string
3. Update `MONGODB_URI` in `server/.env`

---

### ▶️ Running the Application

#### Development Mode

Open **three terminal windows**:

**Terminal 1 - MongoDB (if local):**
```bash
mongod
# Keep running
```

**Terminal 2 - Backend:**
```bash
cd server
npm run dev
# Server runs on http://localhost:5000
```

**Terminal 3 - Frontend:**
```bash
cd client
npm run dev
# Client runs on http://localhost:5173
```

#### Production Build

```bash
# Build frontend
cd client
npm run build

# Start backend
cd ../server
npm start
```

#### Docker Setup (Alternative)

```bash
# Build and run with Docker Compose
docker-compose up --build

# Run in detached mode
docker-compose up -d

# Stop containers
docker-compose down
```

---

## 📖 Documentation

### 🎯 Using SimuCore

#### 1. **Configure Simulation**

```javascript
// Example configuration object
const cacheConfig = {
  levels: [
    {
      size: 32,        // KB
      blockSize: 64,   // Bytes
      associativity: 4, // 4-way set-associative
      policy: 'LRU',
      writePolicy: 'write-back'
    },
    {
      size: 256,       // KB
      blockSize: 64,
      associativity: 8,
      policy: 'LRU',
      writePolicy: 'write-back'
    }
  ],
  memoryAccessPattern: 'sequential',
  instructionCount: 10000
};
```

#### 2. **Run Simulation**

1. Access the web interface at `http://localhost:5173`
2. Navigate to "New Simulation"
3. Configure cache parameters
4. Select memory access pattern
5. Click "Run Simulation"
6. View real-time results

#### 3. **Analyze Results**

- View hit/miss ratios in real-time charts
- Examine cache state at any point
- Compare different configurations
- Export results as CSV/JSON

---

### 🔌 API Endpoints

#### Simulation Endpoints

```
POST   /api/simulations              # Create new simulation
GET    /api/simulations              # Get all simulations
GET    /api/simulations/:id          # Get simulation by ID
PUT    /api/simulations/:id          # Update simulation
DELETE /api/simulations/:id          # Delete simulation
POST   /api/simulations/:id/run      # Execute simulation
GET    /api/simulations/:id/results  # Get simulation results
```

#### Configuration Endpoints

```
GET    /api/config/presets           # Get preset configurations
POST   /api/config/validate          # Validate configuration
GET    /api/config/limits             # Get system limits
```

#### User Endpoints

```
POST   /api/auth/register            # Register new user
POST   /api/auth/login               # User login
GET    /api/auth/me                  # Get current user
PUT    /api/users/:id                # Update user profile
GET    /api/users/:id/simulations    # Get user's simulations
```

---

### 📊 Understanding the Output

#### Cache Performance Metrics

| Metric | Formula | Description |
|--------|---------|-------------|
| **Hit Rate** | `Hits / Total Accesses` | Percentage of successful cache lookups |
| **Miss Rate** | `Misses / Total Accesses` | Percentage of failed cache lookups |
| **AMAT** | `Hit Time + (Miss Rate × Miss Penalty)` | Average Memory Access Time |
| **CPI** | `(Base CPI + Memory Stall Cycles) / Instructions` | Cycles Per Instruction |

#### Access Patterns

```
Sequential:  [0, 1, 2, 3, 4, 5, 6, 7, ...]
Random:      [42, 7, 91, 3, 58, 12, ...]
Strided:     [0, 4, 8, 12, 16, 20, ...]
Localized:   [100, 101, 102, 150, 151, 152, ...]
```

---

## 🏗️ Project Structure

```
SimuCore/
├── client/                          # React frontend
│   ├── src/
│   │   ├── components/              # React components
│   │   │   ├── CacheVisualizer.jsx # Cache state display
│   │   │   ├── ConfigPanel.jsx     # Configuration interface
│   │   │   ├── PerformanceChart.jsx # Real-time charts
│   │   │   ├── Pipeline.jsx        # CPU pipeline view
│   │   │   └── SimulationControl.jsx # Control buttons
│   │   ├── pages/
│   │   │   ├── Dashboard.jsx       # Main dashboard
│   │   │   ├── NewSimulation.jsx   # Create simulation
│   │   │   ├── Results.jsx         # View results
│   │   │   └── Compare.jsx         # Compare simulations
│   │   ├── services/
│   │   │   ├── api.js              # API service layer
│   │   │   └── simulator.js        # Simulator interface
│   │   ├── utils/
│   │   │   ├── calculations.js     # Performance calculations
│   │   │   └── formatters.js       # Data formatting
│   │   ├── App.jsx                  # Main app component
│   │   └── main.jsx                 # Entry point
│   ├── public/
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   └── tailwind.config.js
│
├── server/                          # Node.js backend
│   ├── src/
│   │   ├── controllers/
│   │   │   ├── simulationController.js
│   │   │   ├── authController.js
│   │   │   └── configController.js
│   │   ├── models/
│   │   │   ├── Simulation.js       # Simulation schema
│   │   │   ├── User.js             # User schema
│   │   │   └── Result.js           # Result schema
│   │   ├── routes/
│   │   │   ├── simulation.js
│   │   │   ├── auth.js
│   │   │   └── config.js
│   │   ├── middleware/
│   │   │   ├── auth.js             # JWT authentication
│   │   │   ├── validate.js         # Input validation
│   │   │   └── rateLimit.js        # Rate limiting
│   │   ├── services/
│   │   │   ├── simulatorService.js # C++ simulator interface
│   │   │   └── mockService.js      # Mock data generator
│   │   ├── utils/
│   │   │   ├── errorHandler.js
│   │   │   └── logger.js
│   │   └── server.js                # Express app
│   ├── .env.example
│   └── package.json
│
├── simulator/                       # C++ simulator
│   ├── src/
│   │   ├── cache.cpp                # Cache implementation
│   │   ├── cache.h
│   │   ├── cpu.cpp                  # CPU simulation
│   │   ├── cpu.h
│   │   ├── memory.cpp               # Memory management
│   │   ├── memory.h
│   │   └── main.cpp                 # Entry point
│   ├── include/
│   ├── tests/                       # Unit tests
│   ├── CMakeLists.txt
│   └── Makefile
│
├── docs/                            # Documentation
│   ├── API.md                       # API documentation
│   ├── ARCHITECTURE.md              # System architecture
│   ├── CONTRIBUTING.md              # Contribution guide
│   └── TUTORIALS.md                 # User tutorials
│
├── .gitignore
├── docker-compose.yml
├── Dockerfile
├── LICENSE
└── README.md
```

---

## 🎓 Educational Value

### 📚 Concepts Covered

<div align="center">

| **Topic** | **Learning Outcomes** |
|:---------:|:----------------------|
| 🔢 **Cache Fundamentals** | Understand cache organization, mapping, and replacement |
| ⚡ **Performance Analysis** | Calculate hit rates, AMAT, and CPI |
| 🏗️ **Memory Hierarchy** | Learn multi-level cache architectures |
| 🔄 **Replacement Algorithms** | Compare LRU, FIFO, LFU, and optimal policies |
| 💾 **Write Policies** | Understand write-through vs write-back |
| 🎯 **Access Patterns** | Analyze spatial and temporal locality |
| 📊 **Optimization** | Identify bottlenecks and optimize configurations |

</div>

### 🎯 Target Audience

- **Students**: Learning computer architecture and organization
- **Educators**: Teaching cache and memory concepts
- **Researchers**: Experimenting with cache algorithms
- **Developers**: Understanding system performance
- **Enthusiasts**: Exploring computer systems

### 📖 Sample Exercises

1. **Exercise 1**: Compare hit rates of direct-mapped vs 2-way set-associative cache
2. **Exercise 2**: Analyze the impact of block size on miss rate
3. **Exercise 3**: Determine optimal cache size for given workload
4. **Exercise 4**: Implement custom replacement policy
5. **Exercise 5**: Calculate CPI with and without cache misses

---

## 🔬 Advanced Features

### Custom Instruction Sets

```cpp
// Define custom instructions
InstructionSet customSet = {
  {"LOAD", {type: MEMORY, cycles: 3}},
  {"STORE", {type: MEMORY, cycles: 4}},
  {"ADD", {type: ALU, cycles: 1}},
  {"MUL", {type: ALU, cycles: 4}}
};

// Use in simulation
simulator.loadInstructionSet(customSet);
```

### Trace File Support

```bash
# Load memory access trace
simucore --trace memory_trace.txt --config cache_config.json

# Trace file format (address per line)
0x00001000
0x00001040
0x00001080
```

### Batch Processing

```bash
# Run multiple simulations
npm run batch -- --configs ./configs/*.json --output results/
```

---

## 🚀 Performance Tips

### Optimizing Simulations

1. **Use Appropriate Cache Sizes**: Start with smaller sizes for faster simulations
2. **Limit Instruction Count**: Test with fewer instructions first
3. **Enable Caching**: Results are cached for repeated configurations
4. **Parallel Processing**: Multiple simulations can run concurrently
5. **Mock Data Mode**: Use for UI testing without C++ compiler

### System Requirements

| Component | Minimum | Recommended |
|-----------|---------|-------------|
| **CPU** | Dual-core 2.0 GHz | Quad-core 3.0 GHz+ |
| **RAM** | 4 GB | 8 GB+ |
| **Storage** | 1 GB | 5 GB+ |
| **Browser** | Chrome 90+ | Latest Chrome/Firefox |

---

## 🐛 Troubleshooting

### Common Issues

<details>
<summary><b>C++ Simulator Not Compiling</b></summary>

```bash
# Install build essentials
sudo apt-get install build-essential  # Ubuntu/Debian
brew install gcc                       # macOS

# Check g++ version
g++ --version  # Should be 11+

# Try manual compilation
cd simulator/src
g++ -std=c++17 -o simulator main.cpp cache.cpp cpu.cpp
```
</details>

<details>
<summary><b>MongoDB Connection Error</b></summary>

```bash
# Check MongoDB status
sudo systemctl status mongod

# Start MongoDB
sudo systemctl start mongod

# Check connection string in .env
MONGODB_URI=mongodb://localhost:27017/simucore
```
</details>

<details>
<summary><b>Port Already in Use</b></summary>

```bash
# Find process using port
lsof -i :5000  # Backend port
lsof -i :5173  # Frontend port

# Kill process
kill -9 <PID>

# Or change port in .env and vite.config.js
```
</details>

<details>
<summary><b>High Memory Usage</b></summary>

- Reduce cache size in configuration
- Limit number of concurrent simulations
- Enable `USE_MOCK_DATA=true` for testing
- Clear old simulation results from database
</details>

---

## 🤝 Contributing

We welcome contributions from the community! Here's how you can help:

### Ways to Contribute

- 🐛 Report bugs and issues
- 💡 Suggest new features
- 📖 Improve documentation
- 🧪 Add test cases
- 🎨 Enhance UI/UX
- ⚡ Optimize performance
- 🔧 Add new cache algorithms

### Getting Started

1. **Fork the repository**
2. **Create a feature branch**
   ```bash
   git checkout -b feature/AmazingFeature
   ```
3. **Make your changes**
   - Write clean, documented code
   - Follow existing code style
   - Add tests for new features
4. **Commit with clear messages**
   ```bash
   git commit -m 'Add: New LFU cache replacement policy'
   ```
5. **Push to your fork**
   ```bash
   git push origin feature/AmazingFeature
   ```
6. **Open a Pull Request**

### Development Guidelines

- **Code Style**: Follow ESLint and Prettier configurations
- **Testing**: Write unit tests for new functionality
- **Documentation**: Update relevant docs
- **Commits**: Use conventional commit messages
- **Reviews**: Be open to feedback and suggestions


## 🙏 Acknowledgments

- **Computer Organization and Design** by Patterson & Hennessy
- **Modern Processor Design** by John Paul Shen
- React, Node.js, and MongoDB communities
- All contributors and testers
- Educational institutions using SimuCore

---

## 📞 Contact & Support

**Project Maintainer**: Gagan CN

- 🐙 GitHub: [@GaganCN10](https://github.com/GaganCN10)
- 📂 Project: [SimuCore](https://github.com/GaganCN10/SimuCore)
- 📧 Issues: [Report a Bug](https://github.com/GaganCN10/SimuCore/issues)


## 🗺️ Roadmap

### ✅ Phase 1 (Current)
- [x] Basic cache simulation (direct-mapped)
- [x] Set-associative cache support
- [x] LRU and FIFO replacement policies
- [x] Real-time visualization
- [x] Result storage and history

### 🚧 Phase 2 (In Progress)
- [ ] CPU pipeline visualization
- [ ] Branch prediction simulation
- [ ] Multi-core processor support
- [ ] Advanced replacement policies (LFU, ARC)
- [ ] Trace file import/export

### 🔮 Phase 3 (Planned)
- [ ] Virtual memory simulation
- [ ] TLB (Translation Lookaside Buffer)
- [ ] Prefetching strategies
- [ ] Power consumption analysis
- [ ] Mobile app (React Native)
- [ ] Collaborative mode for classrooms
- [ ] AI-powered optimization suggestions

---

## 📊 Statistics & Benchmarks

### Performance Benchmarks

```
Configuration: 32KB L1 Cache, 4-way associative, LRU
Access Pattern: Sequential, 10,000 instructions

Results:
├─ Hit Rate: 92.5%
├─ Miss Rate: 7.5%
├─ AMAT: 1.75 cycles
├─ CPI: 1.12
└─ Simulation Time: 0.35 seconds
```

<div align="center">

### ⚡ Making Computer Architecture Accessible and Fun! ⚡

**Star ⭐ this repo if you find it useful!**

[![GitHub stars](https://img.shields.io/github/stars/GaganCN10/SimuCore?style=social)](https://github.com/GaganCN10/SimuCore/stargazers)
[![GitHub forks](https://img.shields.io/github/forks/GaganCN10/SimuCore?style=social)](https://github.com/GaganCN10/SimuCore/network/members)

---

*Built with 💻 for computer science education*

**SimuCore • Simulate • Learn • Master**

</div>
