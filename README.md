# SimuCore - CPU & Cache Simulator

A full-stack web application for simulating CPU and cache behavior with real-time visualization.

## Tech Stack
- **Frontend**: React + Vite + Tailwind CSS + Recharts
- **Backend**: Node.js + Express + MongoDB
- **Simulator**: C++ (optional - mock data available)

## Setup

### Prerequisites
- Node.js 18+
- MongoDB
- g++ compiler (optional, for C++ simulator)

### Installation

1. **Backend Setup**
```bash
cd server
npm install
cp .env.example .env
# Edit .env with your MongoDB URI
npm run dev
