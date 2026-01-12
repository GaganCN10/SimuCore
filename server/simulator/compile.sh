#!/bin/bash

echo "Compiling cache_simulator.cpp..."

# Compile with g++
g++ -std=c++17 -O2 -o cache_simulator cache_simulator.cpp

if [ $? -eq 0 ]; then
    echo "✅ Compilation successful!"
    echo "Executable: ./cache_simulator"
else
    echo "❌ Compilation failed"
    exit 1
fi
