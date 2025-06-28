/**
 * Performance Tests for Smart Search Feature
 * These tests use Artillery.js for load testing and performance monitoring
 * 
 * To run these tests:
 * npm install -g artillery
 * artillery run performance-tests.js
 */

const { performance } = require('perf_hooks');

module.exports = {
  config: {
    target: 'http://localhost:8080',
    phases: [
      {
        duration: 60,
        arrivalRate: 10,
        name: 'Warm up'
      },
      {
        duration: 120,
        arrivalRate: 50,
        name: 'Ramp up load'
      },
      {
        duration: 300,
        arrivalRate: 100,
        name: 'Sustained load'
      }
    ],
    defaults: {
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer test-token'
      }
    }
  },
  scenarios: [
    {
      name: 'Smart Search API Performance',
      weight: 70,
      flow: [
        {
          post: {
            url: '/api/nls/search',
            json: {
              query: 'Show high priority NCs created last week',
              moduleType: 'NC',
              userId: 'perftest-{{ $randomString() }}',
              businessUnit: 'TEST_BU'
            },
            capture: [
              {
                json: '$.queryId',
                as: 'queryId'
              },
              {
                json: '$.cost',
                as: 'searchCost'
              }
            ]
          }
        },
        {
          think: 2
        },
        {
          get: {
            url: '/api/nls/history?userId=perftest-{{ $randomString() }}&moduleType=NC'
          }
        }
      ]
    },
    {
      name: 'Complex Query Performance',
      weight: 20,
      flow: [
        {
          post: {
            url: '/api/nls/search',
            json: {
              query: 'Find all NCs assigned to {{ $randomString() }} with status NEW or WCL created between last month and today with high priority and part number containing ABC that have traceability information and are not closed',
              moduleType: 'NC',
              userId: 'perftest-{{ $randomString() }}',
              businessUnit: 'TEST_BU'
            }
          }
        }
      ]
    },
    {
      name: 'Cached Query Performance',
      weight: 10,
      flow: [
        {
          post: {
            url: '/api/nls/search',
            json: {
              query: 'Show high priority NCs created today',
              moduleType: 'NC',
              userId: 'cache-test-user',
              businessUnit: 'TEST_BU'
            }
          }
        },
        {
          think: 1
        },
        {
          post: {
            url: '/api/nls/search',
            json: {
              query: 'Show high priority NCs created today',
              moduleType: 'NC',
              userId: 'cache-test-user',
              businessUnit: 'TEST_BU'
            }
          }
        }
      ]
    }
  ]
};

/**
 * Custom performance monitoring functions
 */

// Benchmark individual components
class SmartSearchPerformanceTester {
  constructor() {
    this.metrics = {
      searchLatency: [],
      historyLatency: [],
      cacheHitRatio: 0,
      errorRate: 0,
      throughput: 0
    };
  }

  async testSearchLatency(searchQuery, moduleType = 'NC', iterations = 100) {
    console.log(`Testing search latency with ${iterations} iterations...`);
    
    const latencies = [];
    let errors = 0;
    
    for (let i = 0; i < iterations; i++) {
      const start = performance.now();
      
      try {
        const response = await fetch('http://localhost:8080/api/nls/search', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': 'Bearer test-token'
          },
          body: JSON.stringify({
            query: searchQuery,
            moduleType: moduleType,
            userId: `perf-test-${i}`,
            businessUnit: 'TEST_BU'
          })
        });
        
        if (!response.ok) {
          errors++;
          continue;
        }
        
        const data = await response.json();
        const end = performance.now();
        const latency = end - start;
        
        latencies.push(latency);
        
        // Log slow queries
        if (latency > 5000) {
          console.warn(`Slow query detected: ${latency.toFixed(2)}ms for query: "${searchQuery}"`);
        }
        
      } catch (error) {
        errors++;
        console.error(`Request failed: ${error.message}`);
      }
      
      // Throttle requests to avoid overwhelming the server
      if (i % 10 === 0) {
        await this.sleep(100);
      }
    }
    
    const results = this.calculateLatencyStats(latencies);
    results.errorRate = (errors / iterations) * 100;
    
    console.log('Search Latency Results:', results);
    return results;
  }

  async testCachePerformance(iterations = 50) {
    console.log(`Testing cache performance with ${iterations} iterations...`);
    
    const cacheTestQuery = 'Show high priority NCs created today for cache test';
    const userId = 'cache-performance-test';
    
    let cacheHits = 0;
    let cacheMisses = 0;
    
    for (let i = 0; i < iterations; i++) {
      const start = performance.now();
      
      try {
        const response = await fetch('http://localhost:8080/api/nls/search', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': 'Bearer test-token'
          },
          body: JSON.stringify({
            query: cacheTestQuery,
            moduleType: 'NC',
            userId: userId,
            businessUnit: 'TEST_BU'
          })
        });
        
        const data = await response.json();
        const end = performance.now();
        const latency = end - start;
        
        if (data.fromCache) {
          cacheHits++;
        } else {
          cacheMisses++;
        }
        
        // First request should be a cache miss, subsequent should be hits
        if (i === 0 && data.fromCache) {
          console.warn('First request was unexpectedly cached');
        } else if (i > 0 && !data.fromCache) {
          console.warn(`Request ${i} was unexpectedly not cached`);
        }
        
      } catch (error) {
        console.error(`Cache test request failed: ${error.message}`);
      }
      
      await this.sleep(50); // Small delay between requests
    }
    
    const cacheHitRatio = (cacheHits / (cacheHits + cacheMisses)) * 100;
    console.log(`Cache Performance: ${cacheHits} hits, ${cacheMisses} misses, ${cacheHitRatio.toFixed(2)}% hit ratio`);
    
    return {
      cacheHits,
      cacheMisses,
      cacheHitRatio
    };
  }

  async testConcurrentLoad(concurrency = 20, requestsPerWorker = 10) {
    console.log(`Testing concurrent load: ${concurrency} workers, ${requestsPerWorker} requests each...`);
    
    const workers = [];
    const startTime = performance.now();
    
    for (let i = 0; i < concurrency; i++) {
      workers.push(this.workerLoad(i, requestsPerWorker));
    }
    
    const results = await Promise.all(workers);
    const endTime = performance.now();
    
    const totalRequests = concurrency * requestsPerWorker;
    const totalTime = (endTime - startTime) / 1000; // Convert to seconds
    const throughput = totalRequests / totalTime;
    
    const allLatencies = results.flatMap(result => result.latencies);
    const totalErrors = results.reduce((sum, result) => sum + result.errors, 0);
    const errorRate = (totalErrors / totalRequests) * 100;
    
    const latencyStats = this.calculateLatencyStats(allLatencies);
    
    console.log('Concurrent Load Results:', {
      concurrency,
      totalRequests,
      throughput: throughput.toFixed(2),
      errorRate: errorRate.toFixed(2),
      ...latencyStats
    });
    
    return {
      concurrency,
      totalRequests,
      throughput,
      errorRate,
      ...latencyStats
    };
  }

  async workerLoad(workerId, requests) {
    const latencies = [];
    let errors = 0;
    
    for (let i = 0; i < requests; i++) {
      const start = performance.now();
      
      try {
        const response = await fetch('http://localhost:8080/api/nls/search', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': 'Bearer test-token'
          },
          body: JSON.stringify({
            query: `Worker ${workerId} request ${i} - Show NCs with priority HIGH`,
            moduleType: 'NC',
            userId: `worker-${workerId}-${i}`,
            businessUnit: 'TEST_BU'
          })
        });
        
        if (response.ok) {
          await response.json();
          const end = performance.now();
          latencies.push(end - start);
        } else {
          errors++;
        }
        
      } catch (error) {
        errors++;
      }
    }
    
    return { latencies, errors };
  }

  async testMemoryUsage() {
    console.log('Testing memory usage...');
    
    if (typeof process !== 'undefined' && process.memoryUsage) {
      const initialMemory = process.memoryUsage();
      console.log('Initial memory usage:', this.formatMemory(initialMemory));
      
      // Perform a series of requests
      await this.testSearchLatency('Memory test query', 'NC', 50);
      
      const afterRequestsMemory = process.memoryUsage();
      console.log('Memory after requests:', this.formatMemory(afterRequestsMemory));
      
      // Force garbage collection if available
      if (global.gc) {
        global.gc();
        const afterGCMemory = process.memoryUsage();
        console.log('Memory after GC:', this.formatMemory(afterGCMemory));
      }
      
      return {
        initial: initialMemory,
        afterRequests: afterRequestsMemory
      };
    } else {
      console.log('Memory usage testing not available in this environment');
      return null;
    }
  }

  calculateLatencyStats(latencies) {
    if (latencies.length === 0) {
      return { min: 0, max: 0, mean: 0, median: 0, p95: 0, p99: 0 };
    }
    
    const sorted = latencies.sort((a, b) => a - b);
    const sum = latencies.reduce((a, b) => a + b, 0);
    
    return {
      min: Math.round(sorted[0]),
      max: Math.round(sorted[sorted.length - 1]),
      mean: Math.round(sum / latencies.length),
      median: Math.round(sorted[Math.floor(sorted.length / 2)]),
      p95: Math.round(sorted[Math.floor(sorted.length * 0.95)]),
      p99: Math.round(sorted[Math.floor(sorted.length * 0.99)])
    };
  }

  formatMemory(memUsage) {
    const formatBytes = (bytes) => (bytes / 1024 / 1024).toFixed(2) + ' MB';
    
    return {
      rss: formatBytes(memUsage.rss),
      heapTotal: formatBytes(memUsage.heapTotal),
      heapUsed: formatBytes(memUsage.heapUsed),
      external: formatBytes(memUsage.external)
    };
  }

  sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  async runAllTests() {
    console.log('Starting comprehensive performance test suite...\n');
    
    const results = {};
    
    try {
      // Test basic search latency
      results.basicSearch = await this.testSearchLatency('Show high priority NCs', 'NC', 50);
      await this.sleep(1000);
      
      // Test complex query latency
      results.complexSearch = await this.testSearchLatency(
        'Find all NCs assigned to john with status NEW or WCL created between last month and today with high priority',
        'NC',
        20
      );
      await this.sleep(1000);
      
      // Test cache performance
      results.cache = await this.testCachePerformance(30);
      await this.sleep(1000);
      
      // Test concurrent load
      results.concurrentLoad = await this.testConcurrentLoad(10, 5);
      await this.sleep(1000);
      
      // Test memory usage
      results.memory = await this.testMemoryUsage();
      
      console.log('\n=== PERFORMANCE TEST SUMMARY ===');
      console.log('Basic Search P95 Latency:', results.basicSearch.p95, 'ms');
      console.log('Complex Search P95 Latency:', results.complexSearch.p95, 'ms');
      console.log('Cache Hit Ratio:', results.cache.cacheHitRatio.toFixed(2), '%');
      console.log('Concurrent Throughput:', results.concurrentLoad.throughput.toFixed(2), 'req/s');
      console.log('Overall Error Rate:', results.concurrentLoad.errorRate.toFixed(2), '%');
      
      // Performance thresholds
      const thresholds = {
        basicSearchP95: 2000, // 2 seconds
        complexSearchP95: 5000, // 5 seconds
        cacheHitRatio: 90, // 90%
        throughput: 10, // 10 req/s minimum
        errorRate: 5 // 5% maximum
      };
      
      console.log('\n=== THRESHOLD ANALYSIS ===');
      console.log('Basic Search P95:', results.basicSearch.p95 <= thresholds.basicSearchP95 ? 'PASS' : 'FAIL');
      console.log('Complex Search P95:', results.complexSearch.p95 <= thresholds.complexSearchP95 ? 'PASS' : 'FAIL');
      console.log('Cache Hit Ratio:', results.cache.cacheHitRatio >= thresholds.cacheHitRatio ? 'PASS' : 'FAIL');
      console.log('Throughput:', results.concurrentLoad.throughput >= thresholds.throughput ? 'PASS' : 'FAIL');
      console.log('Error Rate:', results.concurrentLoad.errorRate <= thresholds.errorRate ? 'PASS' : 'FAIL');
      
      return results;
      
    } catch (error) {
      console.error('Performance test suite failed:', error);
      throw error;
    }
  }
}

// Export for use in other test files
if (typeof module !== 'undefined' && module.exports) {
  module.exports = SmartSearchPerformanceTester;
}

// If running directly
if (require.main === module) {
  const tester = new SmartSearchPerformanceTester();
  tester.runAllTests()
    .then(results => {
      console.log('\nPerformance tests completed successfully');
      process.exit(0);
    })
    .catch(error => {
      console.error('Performance tests failed:', error);
      process.exit(1);
    });
}