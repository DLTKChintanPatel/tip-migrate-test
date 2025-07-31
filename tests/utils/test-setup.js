/**
 * Test setup and configuration utilities
 * Provides common setup, teardown, and utility functions for all test suites
 */

const chai = require('chai');
const sinon = require('sinon');
const sinonChai = require('sinon-chai');

// Configure Chai
chai.use(sinonChai);
global.expect = chai.expect;

// Global test configuration
global.testConfig = {
    baseUrl: process.env.BASE_URL || 'http://localhost:8080/TipQAWeb',
    wsUrl: process.env.WS_URL || 'ws://localhost:8080/TipQAWeb/connect',
    timeout: {
        short: 5000,
        medium: 15000,
        long: 30000,
        extended: 60000
    },
    users: {
        admin: { username: 'admin', password: 'admin123' },
        testuser: { username: 'testuser', password: 'testpass' },
        testuser2: { username: 'testuser2', password: 'testpass2' },
        perftest: { username: 'perftest', password: 'perftest123' },
        mobileuser: { username: 'mobileuser', password: 'mobilepass' }
    },
    businessUnits: ['BU01', 'BU02', 'BU03'],
    modules: ['NC', 'CA', 'CH', 'GT'],
    browsers: ['chrome', 'firefox', 'safari', 'MicrosoftEdge']
};

// Test data generators
global.testUtils = {
    /**
     * Generate unique test identifiers
     */
    generateId: (prefix = 'TEST') => {
        return `${prefix}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    },
    
    /**
     * Generate test record data
     */
    generateRecordData: (type = 'NC', options = {}) => {
        const timestamp = Date.now();
        const baseData = {
            partNumber: options.partNumber || `PART-${type}-${timestamp}`,
            serialNumber: options.serialNumber || `SN-${type}-${timestamp}`,
            businessUnit: options.businessUnit || 'BU01',
            operation: options.operation || 'RECEIVING',
            createdBy: options.createdBy || 'testuser',
            createdDate: new Date().toISOString()
        };
        
        // Type-specific data
        switch (type) {
            case 'NC':
                return {
                    ...baseData,
                    defectCode: options.defectCode || 'DIMENSIONAL',
                    defectDescription: options.defectDescription || 'Test defect description',
                    dispositionCode: options.dispositionCode || 'REWORK'
                };
            case 'CA':
                return {
                    ...baseData,
                    caType: options.caType || 'SUPPLIER_ISSUE',
                    priority: options.priority || 'HIGH',
                    description: options.description || 'Test corrective action'
                };
            case 'CH':
                return {
                    ...baseData,
                    complaintType: options.complaintType || 'QUALITY',
                    customerName: options.customerName || 'Test Customer',
                    description: options.description || 'Test customer complaint'
                };
            default:
                return baseData;
        }
    },
    
    /**
     * Generate lock test data
     */
    generateLockData: (options = {}) => {
        return {
            recordId: options.recordId || testUtils.generateId('LOCK'),
            moduleCode: options.moduleCode || 'NC',
            businessUnit: options.businessUnit || 'BU01',
            userId: options.userId || 'testuser',
            sessionId: options.sessionId || testUtils.generateId('SESSION'),
            timestamp: options.timestamp || Date.now()
        };
    },
    
    /**
     * Wait for condition with timeout
     */
    waitFor: async (condition, timeout = 5000, interval = 100) => {
        const startTime = Date.now();
        
        while (Date.now() - startTime < timeout) {
            if (await condition()) {
                return true;
            }
            await new Promise(resolve => setTimeout(resolve, interval));
        }
        
        throw new Error(`Condition not met within ${timeout}ms`);
    },
    
    /**
     * Retry operation with exponential backoff
     */
    retry: async (operation, maxAttempts = 3, baseDelay = 1000) => {
        let lastError;
        
        for (let attempt = 1; attempt <= maxAttempts; attempt++) {
            try {
                return await operation();
            } catch (error) {
                lastError = error;
                
                if (attempt === maxAttempts) {
                    throw error;
                }
                
                const delay = baseDelay * Math.pow(2, attempt - 1);
                console.log(`Attempt ${attempt} failed, retrying in ${delay}ms...`);
                await new Promise(resolve => setTimeout(resolve, delay));
            }
        }
        
        throw lastError;
    },
    
    /**
     * Create mock WebSocket client
     */
    createMockWebSocketClient: (userId, sessionId) => {
        const WebSocket = require('ws');
        
        return {
            userId,
            sessionId,
            ws: null,
            connected: false,
            messages: [],
            
            async connect(url) {
                return new Promise((resolve, reject) => {
                    this.ws = new WebSocket(url);
                    
                    this.ws.on('open', () => {
                        this.connected = true;
                        resolve();
                    });
                    
                    this.ws.on('message', (data) => {
                        this.messages.push({
                            timestamp: Date.now(),
                            data: JSON.parse(data)
                        });
                    });
                    
                    this.ws.on('error', reject);
                });
            },
            
            send(message) {
                if (this.connected && this.ws.readyState === WebSocket.OPEN) {
                    this.ws.send(JSON.stringify(message));
                }
            },
            
            disconnect() {
                if (this.ws) {
                    this.ws.close();
                    this.connected = false;
                }
            },
            
            getLastMessage() {
                return this.messages[this.messages.length - 1];
            },
            
            getMessagesOfType(type) {
                return this.messages.filter(msg => msg.data.type === type);
            }
        };
    },
    
    /**
     * Database test utilities
     */
    db: {
        /**
         * Clean up test records
         */
        cleanupTestRecords: async (recordIds) => {
            // Mock implementation - in real tests, this would connect to actual DB
            console.log(`Cleaning up test records: ${recordIds.join(', ')}`);
            return Promise.resolve();
        },
        
        /**
         * Clean up test locks
         */
        cleanupTestLocks: async (lockIds) => {
            console.log(`Cleaning up test locks: ${lockIds.join(', ')}`);
            return Promise.resolve();
        },
        
        /**
         * Verify record exists
         */
        verifyRecordExists: async (recordId) => {
            // Mock implementation
            return Promise.resolve(true);
        },
        
        /**
         * Verify lock exists
         */
        verifyLockExists: async (recordId, moduleCode, businessUnit) => {
            // Mock implementation
            return Promise.resolve(false);
        }
    },
    
    /**
     * Performance measurement utilities
     */
    performance: {
        measureOperation: async (operation, label = 'Operation') => {
            const startTime = Date.now();
            const startMemory = process.memoryUsage();
            
            let result, error;
            try {
                result = await operation();
            } catch (e) {
                error = e;
            }
            
            const endTime = Date.now();
            const endMemory = process.memoryUsage();
            
            const metrics = {
                label,
                duration: endTime - startTime,
                memory: {
                    heapUsed: endMemory.heapUsed - startMemory.heapUsed,
                    external: endMemory.external - startMemory.external
                },
                success: !error,
                error: error?.message
            };
            
            console.log(`Performance: ${label} - ${metrics.duration}ms, Memory: +${metrics.memory.heapUsed} bytes`);
            
            if (error) throw error;
            return { result, metrics };
        },
        
        measureConcurrentOperations: async (operations, label = 'Concurrent Operations') => {
            const startTime = Date.now();
            const results = [];
            const errors = [];
            
            try {
                const promises = operations.map(async (operation, index) => {
                    try {
                        const result = await operation();
                        results.push({ index, result });
                    } catch (error) {
                        errors.push({ index, error });
                    }
                });
                
                await Promise.all(promises);
            } catch (error) {
                // Shouldn't reach here due to individual error handling
            }
            
            const endTime = Date.now();
            const totalDuration = endTime - startTime;
            
            const metrics = {
                label,
                totalDuration,
                operationCount: operations.length,
                successCount: results.length,
                errorCount: errors.length,
                successRate: (results.length / operations.length) * 100,
                throughput: (results.length / totalDuration) * 1000 // ops per second
            };
            
            console.log(`Concurrent Performance: ${label}`);
            console.log(`- Duration: ${metrics.totalDuration}ms`);
            console.log(`- Operations: ${metrics.operationCount}`);
            console.log(`- Success Rate: ${metrics.successRate.toFixed(2)}%`);
            console.log(`- Throughput: ${metrics.throughput.toFixed(2)} ops/sec`);
            
            return { results, errors, metrics };
        }
    }
};

// Global cleanup tracking
global.testCleanup = {
    records: [],
    locks: [],
    websockets: [],
    
    addRecord: (recordId) => {
        global.testCleanup.records.push(recordId);
    },
    
    addLock: (lockId) => {
        global.testCleanup.locks.push(lockId);
    },
    
    addWebSocket: (ws) => {
        global.testCleanup.websockets.push(ws);
    },
    
    cleanup: async () => {
        // Clean up WebSocket connections
        global.testCleanup.websockets.forEach(ws => {
            if (ws && ws.connected) {
                ws.disconnect();
            }
        });
        
        // Clean up database records
        if (global.testCleanup.records.length > 0) {
            await testUtils.db.cleanupTestRecords(global.testCleanup.records);
        }
        
        // Clean up locks
        if (global.testCleanup.locks.length > 0) {
            await testUtils.db.cleanupTestLocks(global.testCleanup.locks);
        }
        
        // Reset arrays
        global.testCleanup.records = [];
        global.testCleanup.locks = [];
        global.testCleanup.websockets = [];
    }
};

// Set up global test hooks
beforeEach(function() {
    // Reset sinon stubs before each test
    sinon.restore();
    
    // Set test timeout based on test type
    if (this.currentTest.title.includes('performance') || 
        this.currentTest.title.includes('load') ||
        this.currentTest.title.includes('stress')) {
        this.timeout(testConfig.timeout.extended);
    } else if (this.currentTest.title.includes('e2e') || 
               this.currentTest.title.includes('integration')) {
        this.timeout(testConfig.timeout.long);
    } else {
        this.timeout(testConfig.timeout.medium);
    }
});

afterEach(async function() {
    // Clean up test data after each test
    try {
        await global.testCleanup.cleanup();
    } catch (error) {
        console.warn('Cleanup error:', error.message);
    }
});

// Handle uncaught exceptions in tests
process.on('uncaughtException', (error) => {
    console.error('Uncaught Exception in test:', error);
    // Perform emergency cleanup
    global.testCleanup.cleanup().catch(console.error);
});

process.on('unhandledRejection', (reason, promise) => {
    console.error('Unhandled Rejection in test:', reason);
    // Perform emergency cleanup
    global.testCleanup.cleanup().catch(console.error);
});

console.log('Test setup initialized with configuration:', {
    baseUrl: testConfig.baseUrl,
    wsUrl: testConfig.wsUrl,
    users: Object.keys(testConfig.users),
    businessUnits: testConfig.businessUnits,
    modules: testConfig.modules
});