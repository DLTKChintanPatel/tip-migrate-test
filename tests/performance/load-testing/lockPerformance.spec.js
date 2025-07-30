/**
 * Performance tests for lock management system under various load conditions
 * Tests response times, throughput, and resource utilization
 */

const { expect } = require('chai');
const axios = require('axios');
const WebSocket = require('ws');

describe('Lock Management Performance Tests', function() {
    const baseUrl = process.env.BASE_URL || 'http://localhost:8080/TipQAWeb';
    const wsUrl = process.env.WS_URL || 'ws://localhost:8080/TipQAWeb/connect';
    
    let authToken;
    let testRecords = [];
    
    before(async function() {
        this.timeout(30000);
        
        // Authenticate for API tests
        try {
            const loginResponse = await axios.post(`${baseUrl}/api/auth/login`, {
                username: 'perftest',
                password: 'perftest123'
            });
            
            authToken = loginResponse.data.sessionId;
            console.log('Authentication successful for performance tests');
        } catch (error) {
            console.warn('Authentication failed, using mock token');
            authToken = 'mock-token-for-testing';
        }
    });
    
    after(async function() {
        // Cleanup test records
        for (const record of testRecords) {
            try {
                await axios.delete(`${baseUrl}/api/nc/${record.id}`, {
                    headers: { Authorization: `Bearer ${authToken}` }
                });
            } catch (error) {
                console.warn(`Failed to cleanup record ${record.id}:`, error.message);
            }
        }
    });
    
    describe('Lock Acquisition Performance', function() {
        it('should handle single lock operations within performance thresholds', async function() {
            this.timeout(10000);
            
            const iterations = 100;
            const responseTimes = [];
            const errors = [];
            
            console.log(`Testing ${iterations} sequential lock operations...`);
            
            for (let i = 0; i < iterations; i++) {
                const startTime = Date.now();
                
                try {
                    // Create record
                    const createResponse = await axios.post(`${baseUrl}/api/nc/create`, {
                        partNumber: `PERF-TEST-${i}`,
                        serialNumber: `SN-PERF-${i}`,
                        businessUnit: 'BU01',
                        operation: 'RECEIVING'
                    }, {
                        headers: { Authorization: `Bearer ${authToken}` }
                    });
                    
                    const recordId = createResponse.data.recordId;
                    testRecords.push({ id: recordId });
                    
                    // Acquire lock
                    await axios.post(`${baseUrl}/api/locks/acquire`, {
                        recordId: recordId,
                        moduleCode: 'NC',
                        businessUnit: 'BU01'
                    }, {
                        headers: { Authorization: `Bearer ${authToken}` }
                    });
                    
                    // Release lock
                    await axios.post(`${baseUrl}/api/locks/release`, {
                        recordId: recordId,
                        moduleCode: 'NC',
                        businessUnit: 'BU01'
                    }, {
                        headers: { Authorization: `Bearer ${authToken}` }
                    });
                    
                    const endTime = Date.now();
                    const responseTime = endTime - startTime;
                    responseTimes.push(responseTime);
                    
                } catch (error) {
                    errors.push({
                        iteration: i,
                        error: error.message,
                        responseTime: Date.now() - startTime
                    });
                }
            }
            
            // Calculate performance metrics
            const avgResponseTime = responseTimes.reduce((a, b) => a + b, 0) / responseTimes.length;
            const maxResponseTime = Math.max(...responseTimes);
            const minResponseTime = Math.min(...responseTimes);
            const p95ResponseTime = responseTimes.sort((a, b) => a - b)[Math.floor(responseTimes.length * 0.95)];
            const errorRate = (errors.length / iterations) * 100;
            
            console.log('Performance Metrics:');
            console.log(`- Average Response Time: ${avgResponseTime.toFixed(2)}ms`);
            console.log(`- Min Response Time: ${minResponseTime}ms`);
            console.log(`- Max Response Time: ${maxResponseTime}ms`);
            console.log(`- 95th Percentile: ${p95ResponseTime}ms`);
            console.log(`- Error Rate: ${errorRate.toFixed(2)}%`);
            console.log(`- Successful Operations: ${responseTimes.length}/${iterations}`);
            
            // Performance assertions
            expect(avgResponseTime).to.be.lessThan(1000); // Average < 1 second
            expect(p95ResponseTime).to.be.lessThan(2000);  // 95th percentile < 2 seconds
            expect(errorRate).to.be.lessThan(5);           // Error rate < 5%
            expect(responseTimes.length).to.be.greaterThan(iterations * 0.95); // At least 95% success
        });
        
        it('should handle concurrent lock operations efficiently', async function() {
            this.timeout(60000);
            
            const concurrentUsers = 20;
            const operationsPerUser = 10;
            const totalOperations = concurrentUsers * operationsPerUser;
            
            console.log(`Testing ${totalOperations} concurrent lock operations (${concurrentUsers} users, ${operationsPerUser} ops each)...`);
            
            const startTime = Date.now();
            const results = [];
            
            // Create concurrent user operations
            const userPromises = Array.from({ length: concurrentUsers }, async (_, userIndex) => {
                const userResults = [];
                
                for (let opIndex = 0; opIndex < operationsPerUser; opIndex++) {
                    const opStartTime = Date.now();
                    
                    try {
                        // Each user works with unique records to avoid conflicts
                        const recordId = `CONCURRENT-U${userIndex}-OP${opIndex}`;
                        
                        // Create record
                        const createResponse = await axios.post(`${baseUrl}/api/nc/create`, {
                            partNumber: `CONCURRENT-${recordId}`,
                            serialNumber: `SN-${recordId}`,
                            businessUnit: 'BU01'
                        }, {
                            headers: { Authorization: `Bearer ${authToken}` }
                        });
                        
                        const actualRecordId = createResponse.data.recordId;
                        testRecords.push({ id: actualRecordId });
                        
                        // Lock and unlock
                        await axios.post(`${baseUrl}/api/locks/acquire`, {
                            recordId: actualRecordId,
                            moduleCode: 'NC',
                            businessUnit: 'BU01'
                        }, {
                            headers: { Authorization: `Bearer ${authToken}` }
                        });
                        
                        await axios.post(`${baseUrl}/api/locks/release`, {
                            recordId: actualRecordId,
                            moduleCode: 'NC',
                            businessUnit: 'BU01'
                        }, {
                            headers: { Authorization: `Bearer ${authToken}` }
                        });
                        
                        const opEndTime = Date.now();
                        userResults.push({
                            userIndex,
                            opIndex,
                            responseTime: opEndTime - opStartTime,
                            success: true
                        });
                        
                    } catch (error) {
                        const opEndTime = Date.now();
                        userResults.push({
                            userIndex,
                            opIndex,
                            responseTime: opEndTime - opStartTime,
                            success: false,
                            error: error.message
                        });
                    }
                }
                
                return userResults;
            });
            
            // Wait for all operations to complete
            const userResults = await Promise.all(userPromises);
            const allResults = userResults.flat();
            const endTime = Date.now();
            
            // Analyze results
            const successfulOps = allResults.filter(r => r.success);
            const failedOps = allResults.filter(r => !r.success);
            const responseTimes = successfulOps.map(r => r.responseTime);
            
            const totalDuration = endTime - startTime;
            const throughput = (successfulOps.length / totalDuration) * 1000; // operations per second
            const avgResponseTime = responseTimes.reduce((a, b) => a + b, 0) / responseTimes.length;
            const p95ResponseTime = responseTimes.sort((a, b) => a - b)[Math.floor(responseTimes.length * 0.95)];
            
            console.log('Concurrent Performance Metrics:');
            console.log(`- Total Duration: ${totalDuration}ms`);
            console.log(`- Throughput: ${throughput.toFixed(2)} ops/sec`);
            console.log(`- Success Rate: ${(successfulOps.length / totalOperations * 100).toFixed(2)}%`);
            console.log(`- Average Response Time: ${avgResponseTime.toFixed(2)}ms`);
            console.log(`- 95th Percentile Response Time: ${p95ResponseTime}ms`);
            console.log(`- Failed Operations: ${failedOps.length}`);
            
            // Performance assertions for concurrent operations
            expect(throughput).to.be.greaterThan(5);  // At least 5 operations per second
            expect(successfulOps.length / totalOperations).to.be.greaterThan(0.9); // 90% success rate
            expect(avgResponseTime).to.be.lessThan(3000); // Average < 3 seconds under load
            expect(p95ResponseTime).to.be.lessThan(5000);  // 95th percentile < 5 seconds
        });
    });
    
    describe('WebSocket Performance', function() {
        it('should handle high-frequency WebSocket messages efficiently', async function() {
            this.timeout(120000);
            
            const clientCount = 10;
            const messagesPerClient = 100;
            const totalMessages = clientCount * messagesPerClient;
            
            console.log(`Testing WebSocket performance with ${clientCount} clients, ${messagesPerClient} messages each...`);
            
            const clients = [];
            const results = [];
            const startTime = Date.now();
            
            try {
                // Create WebSocket clients
                const clientPromises = Array.from({ length: clientCount }, (_, clientIndex) => {
                    return new Promise((resolve, reject) => {
                        const ws = new WebSocket(wsUrl);
                        const clientResults = {
                            clientIndex,
                            connected: false,
                            messagesSent: 0,
                            messagesReceived: 0,
                            responseTimes: [],
                            errors: []
                        };
                        
                        clients.push(ws);
                        
                        ws.on('open', async () => {
                            clientResults.connected = true;
                            console.log(`Client ${clientIndex} connected`);
                            
                            // Send messages rapidly
                            for (let msgIndex = 0; msgIndex < messagesPerClient; msgIndex++) {
                                const msgStartTime = Date.now();
                                
                                try {
                                    const message = {
                                        type: 'LOCK_NOTIFICATION',
                                        recordId: `PERF-WS-C${clientIndex}-M${msgIndex}`,
                                        moduleCode: 'NC',
                                        action: msgIndex % 2 === 0 ? 'LOCK' : 'UNLOCK',
                                        timestamp: msgStartTime,
                                        clientIndex,
                                        messageIndex: msgIndex
                                    };
                                    
                                    ws.send(JSON.stringify(message));
                                    clientResults.messagesSent++;
                                    
                                    // Small delay to prevent overwhelming
                                    await new Promise(resolve => setTimeout(resolve, 10));
                                    
                                } catch (error) {
                                    clientResults.errors.push({
                                        messageIndex: msgIndex,
                                        error: error.message
                                    });
                                }
                            }
                        });
                        
                        ws.on('message', (data) => {
                            try {
                                const message = JSON.parse(data);
                                const responseTime = Date.now() - message.timestamp;
                                
                                clientResults.messagesReceived++;
                                clientResults.responseTimes.push(responseTime);
                                
                            } catch (error) {
                                clientResults.errors.push({
                                    type: 'parse_error',
                                    error: error.message
                                });
                            }
                        });
                        
                        ws.on('error', (error) => {
                            clientResults.errors.push({
                                type: 'connection_error',
                                error: error.message
                            });
                        });
                        
                        ws.on('close', () => {
                            console.log(`Client ${clientIndex} disconnected`);
                            resolve(clientResults);
                        });
                        
                        // Close connection after all messages are sent
                        setTimeout(() => {
                            ws.close();
                        }, (messagesPerClient * 15) + 1000); // Allow time for all messages
                    });
                });
                
                // Wait for all clients to complete
                const clientResults = await Promise.all(clientPromises);
                const endTime = Date.now();
                
                // Aggregate results
                const totalSent = clientResults.reduce((sum, client) => sum + client.messagesSent, 0);
                const totalReceived = clientResults.reduce((sum, client) => sum + client.messagesReceived, 0);
                const allResponseTimes = clientResults.flatMap(client => client.responseTimes);
                const totalErrors = clientResults.reduce((sum, client) => sum + client.errors.length, 0);
                
                const totalDuration = endTime - startTime;
                const throughput = (totalSent / totalDuration) * 1000; // messages per second
                const avgResponseTime = allResponseTimes.reduce((a, b) => a + b, 0) / allResponseTimes.length;
                const p95ResponseTime = allResponseTimes.sort((a, b) => a - b)[Math.floor(allResponseTimes.length * 0.95)];
                
                console.log('WebSocket Performance Metrics:');
                console.log(`- Total Duration: ${totalDuration}ms`);
                console.log(`- Messages Sent: ${totalSent}/${totalMessages}`);
                console.log(`- Messages Received: ${totalReceived}`);
                console.log(`- Throughput: ${throughput.toFixed(2)} messages/sec`);
                console.log(`- Average Response Time: ${avgResponseTime.toFixed(2)}ms`);
                console.log(`- 95th Percentile Response Time: ${p95ResponseTime}ms`);
                console.log(`- Error Count: ${totalErrors}`);
                console.log(`- Message Loss Rate: ${((totalSent - totalReceived) / totalSent * 100).toFixed(2)}%`);
                
                // WebSocket performance assertions
                expect(throughput).to.be.greaterThan(50); // At least 50 messages per second
                expect(avgResponseTime).to.be.lessThan(500); // Average response time < 500ms
                expect(p95ResponseTime).to.be.lessThan(1000); // 95th percentile < 1 second
                expect(totalErrors / totalMessages).to.be.lessThan(0.01); // Error rate < 1%
                expect((totalSent - totalReceived) / totalSent).to.be.lessThan(0.05); // Message loss < 5%
                
            } finally {
                // Cleanup connections
                clients.forEach(ws => {
                    if (ws.readyState === WebSocket.OPEN) {
                        ws.close();
                    }
                });
            }
        });
    });
    
    describe('Database Performance Under Load', function() {
        it('should maintain query performance under high concurrent load', async function() {
            this.timeout(180000); // 3 minutes
            
            const queryTypes = [
                {
                    name: 'Active Locks Query',
                    url: '/api/locks/active',
                    method: 'GET',
                    params: { businessUnit: 'BU01', limit: 100 }
                },
                {
                    name: 'Record History Query',
                    url: '/api/nc/history',
                    method: 'GET',
                    params: { businessUnit: 'BU01', limit: 50 }
                },
                {
                    name: 'Lock Search Query',
                    url: '/api/locks/search',
                    method: 'POST',
                    data: {
                        criteria: { businessUnit: 'BU01', moduleCode: 'NC' },
                        limit: 25
                    }
                }
            ];
            
            const concurrentQueries = 30;
            const queriesPerType = 50;
            
            console.log(`Testing database performance with ${concurrentQueries} concurrent connections...`);
            
            const allResults = [];
            
            for (const queryType of queryTypes) {
                console.log(`Testing ${queryType.name}...`);
                
                const queryStartTime = Date.now();
                const queryPromises = [];
                
                // Create concurrent queries
                for (let i = 0; i < concurrentQueries; i++) {
                    const clientPromise = (async () => {
                        const clientResults = [];
                        
                        for (let j = 0; j < queriesPerType; j++) {
                            const operationStartTime = Date.now();
                            
                            try {
                                let response;
                                if (queryType.method === 'GET') {
                                    response = await axios.get(`${baseUrl}${queryType.url}`, {
                                        headers: { Authorization: `Bearer ${authToken}` },
                                        params: queryType.params
                                    });
                                } else {
                                    response = await axios.post(`${baseUrl}${queryType.url}`, queryType.data, {
                                        headers: { Authorization: `Bearer ${authToken}` }
                                    });
                                }
                                
                                const operationEndTime = Date.now();
                                clientResults.push({
                                    queryType: queryType.name,
                                    clientIndex: i,
                                    queryIndex: j,
                                    responseTime: operationEndTime - operationStartTime,
                                    success: true,
                                    statusCode: response.status,
                                    dataSize: JSON.stringify(response.data).length
                                });
                                
                            } catch (error) {
                                const operationEndTime = Date.now();
                                clientResults.push({
                                    queryType: queryType.name,
                                    clientIndex: i,
                                    queryIndex: j,
                                    responseTime: operationEndTime - operationStartTime,
                                    success: false,
                                    error: error.message,
                                    statusCode: error.response ? error.response.status : null
                                });
                            }
                        }
                        
                        return clientResults;
                    })();
                    
                    queryPromises.push(clientPromise);
                }
                
                // Wait for all queries to complete
                const queryResults = await Promise.all(queryPromises);
                const flatResults = queryResults.flat();
                const queryEndTime = Date.now();
                
                // Analyze results for this query type
                const successful = flatResults.filter(r => r.success);
                const failed = flatResults.filter(r => !r.success);
                const responseTimes = successful.map(r => r.responseTime);
                
                const queryDuration = queryEndTime - queryStartTime;
                const queryThroughput = (successful.length / queryDuration) * 1000;
                const avgResponseTime = responseTimes.reduce((a, b) => a + b, 0) / responseTimes.length;
                const p95ResponseTime = responseTimes.sort((a, b) => a - b)[Math.floor(responseTimes.length * 0.95)];
                
                console.log(`${queryType.name} Results:`);
                console.log(`- Duration: ${queryDuration}ms`);
                console.log(`- Throughput: ${queryThroughput.toFixed(2)} queries/sec`);
                console.log(`- Success Rate: ${(successful.length / flatResults.length * 100).toFixed(2)}%`);
                console.log(`- Average Response Time: ${avgResponseTime.toFixed(2)}ms`);
                console.log(`- 95th Percentile: ${p95ResponseTime}ms`);
                console.log(`- Failed Queries: ${failed.length}`);
                
                allResults.push({
                    queryType: queryType.name,
                    duration: queryDuration,
                    throughput: queryThroughput,
                    successRate: successful.length / flatResults.length,
                    avgResponseTime,
                    p95ResponseTime,
                    failedCount: failed.length
                });
                
                // Per-query-type assertions
                expect(queryThroughput).to.be.greaterThan(10); // At least 10 queries/sec
                expect(successful.length / flatResults.length).to.be.greaterThan(0.95); // 95% success rate
                expect(avgResponseTime).to.be.lessThan(2000); // Average < 2 seconds
                expect(p95ResponseTime).to.be.lessThan(5000); // 95th percentile < 5 seconds
            }
            
            // Overall database performance summary
            console.log('\nOverall Database Performance Summary:');
            allResults.forEach(result => {
                console.log(`${result.queryType}:`);
                console.log(`  Throughput: ${result.throughput.toFixed(2)} queries/sec`);
                console.log(`  Success Rate: ${(result.successRate * 100).toFixed(2)}%`);
                console.log(`  Avg Response: ${result.avgResponseTime.toFixed(2)}ms`);
            });
            
            // Verify overall system stability
            const overallSuccessRate = allResults.reduce((sum, r) => sum + r.successRate, 0) / allResults.length;
            const overallAvgResponse = allResults.reduce((sum, r) => sum + r.avgResponseTime, 0) / allResults.length;
            
            expect(overallSuccessRate).to.be.greaterThan(0.95); // Overall 95% success
            expect(overallAvgResponse).to.be.lessThan(1500); // Overall average < 1.5 seconds
        });
    });
});