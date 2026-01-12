#include <iostream>
#include <fstream>
#include <vector>
#include <unordered_map>
#include <list>
#include <queue>
#include <cmath>
#include <sstream>
#include <algorithm>
#include <iomanip>

using namespace std;

struct CacheConfig {
    int cacheSize;
    int blockSize;
    int associativity;
    string policy;
};

struct CacheStats {
    long long cycles = 0;
    int instructions = 0;
    int cacheHits = 0;
    int cacheMisses = 0;
};

class CacheSimulator {
private:
    CacheConfig config;
    CacheStats stats;
    int numSets;
    int offsetBits;
    int indexBits;
    
    unordered_map<int, list<unsigned long>> lruTracker;
    unordered_map<int, queue<unsigned long>> fifoTracker;
    unordered_map<int, unordered_map<unsigned long, int>> lfuCounter;
    unordered_map<int, unordered_map<unsigned long, bool>> cache;

public:
    CacheSimulator(const CacheConfig& cfg) : config(cfg) {
        int totalBlocks = (config.cacheSize * 1024) / config.blockSize;
        numSets = totalBlocks / config.associativity;
        offsetBits = (int)log2(config.blockSize);
        indexBits = (int)log2(numSets);
    }

    void accessMemory(unsigned long address) {
        stats.instructions++;
        
        unsigned long tag = address >> (offsetBits + indexBits);
        int index = (address >> offsetBits) & ((1 << indexBits) - 1);
        
        if (cache[index].find(tag) != cache[index].end()) {
            // Cache hit
            stats.cacheHits++;
            stats.cycles += 1;
            
            if (config.policy == "LRU") {
                lruTracker[index].remove(tag);
                lruTracker[index].push_front(tag);
            } else if (config.policy == "LFU") {
                lfuCounter[index][tag]++;
            }
        } else {
            // Cache miss
            stats.cacheMisses++;
            stats.cycles += 100;
            
            if (cache[index].size() >= (size_t)config.associativity) {
                evict(index);
            }
            
            cache[index][tag] = true;
            
            if (config.policy == "LRU") {
                lruTracker[index].push_front(tag);
            } else if (config.policy == "FIFO") {
                fifoTracker[index].push(tag);
            } else if (config.policy == "LFU") {
                lfuCounter[index][tag] = 1;
            }
        }
    }

    void evict(int index) {
        unsigned long victimTag;
        
        if (config.policy == "LRU") {
            victimTag = lruTracker[index].back();
            lruTracker[index].pop_back();
        } else if (config.policy == "FIFO") {
            victimTag = fifoTracker[index].front();
            fifoTracker[index].pop();
        } else if (config.policy == "LFU") {
            int minFreq = INT_MAX;
            for (auto& p : lfuCounter[index]) {
                if (p.second < minFreq) {
                    minFreq = p.second;
                    victimTag = p.first;
                }
            }
            lfuCounter[index].erase(victimTag);
        } else {
            // RANDOM
            auto it = cache[index].begin();
            victimTag = it->first;
        }
        
        cache[index].erase(victimTag);
    }

    string getResultsJSON() const {
        stringstream ss;
        ss << fixed << setprecision(4);
        
        double ipc = (double)stats.instructions / stats.cycles;
        double cpi = (double)stats.cycles / stats.instructions;
        
        ss << "{\n";
        ss << "  \"cycles\": " << stats.cycles << ",\n";
        ss << "  \"instructions\": " << stats.instructions << ",\n";
        ss << "  \"ipc\": " << ipc << ",\n";
        ss << "  \"cpi\": " << cpi << ",\n";
        ss << "  \"cacheHits\": " << stats.cacheHits << ",\n";
        ss << "  \"cacheMisses\": " << stats.cacheMisses << "\n";
        ss << "}";
        
        return ss.str();
    }
};

string readFile(const string& filename) {
    ifstream file(filename);
    if (!file.is_open()) {
        throw runtime_error("Cannot open file: " + filename);
    }
    stringstream buffer;
    buffer << file.rdbuf();
    return buffer.str();
}

CacheConfig parseConfig(const string& jsonStr) {
    CacheConfig config;
    
    size_t pos = jsonStr.find("\"cacheSize\"");
    if (pos != string::npos) {
        size_t start = jsonStr.find(":", pos) + 1;
        size_t end = jsonStr.find_first_of(",}", start);
        config.cacheSize = stoi(jsonStr.substr(start, end - start));
    }
    
    pos = jsonStr.find("\"blockSize\"");
    if (pos != string::npos) {
        size_t start = jsonStr.find(":", pos) + 1;
        size_t end = jsonStr.find_first_of(",}", start);
        config.blockSize = stoi(jsonStr.substr(start, end - start));
    }
    
    pos = jsonStr.find("\"associativity\"");
    if (pos != string::npos) {
        size_t start = jsonStr.find(":", pos) + 1;
        size_t end = jsonStr.find_first_of(",}", start);
        config.associativity = stoi(jsonStr.substr(start, end - start));
    }
    
    pos = jsonStr.find("\"policy\"");
    if (pos != string::npos) {
        size_t start = jsonStr.find("\"", pos + 8) + 1;
        size_t end = jsonStr.find("\"", start);
        config.policy = jsonStr.substr(start, end - start);
    }
    
    return config;
}

int main(int argc, char* argv[]) {
    if (argc < 3) {
        cerr << "Usage: " << argv[0] << " <config.json> <instructions.txt>" << endl;
        return 1;
    }

    try {
        string configJson = readFile(argv[1]);
        CacheConfig config = parseConfig(configJson);
        
        CacheSimulator simulator(config);
        
        ifstream instFile(argv[2]);
        if (!instFile.is_open()) {
            throw runtime_error("Cannot open instructions file");
        }
        
        string line;
        while (getline(instFile, line)) {
            if (line.empty() || line[0] == '#') continue;
            
            stringstream ss(line);
            string operation, addressStr;
            ss >> operation >> addressStr;
            
            if (!addressStr.empty()) {
                unsigned long address = stoul(addressStr, nullptr, 0);
                simulator.accessMemory(address);
            }
        }
        
        cout << simulator.getResultsJSON() << endl;
        
    } catch (const exception& e) {
        cerr << "Error: " << e.what() << endl;
        return 1;
    }

    return 0;
}
