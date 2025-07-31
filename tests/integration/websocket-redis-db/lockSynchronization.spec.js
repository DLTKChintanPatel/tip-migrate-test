/**
 * Integration tests for WebSocket-Redis-Database lock synchronization
 * Tests the complete flow from WebSocket message to database update via Redis pub/sub
 */

const { expect } = require('chai');
const sinon = require('sinon');
const WebSocket = require('ws');
const redis = require('redis');

// Mock implementations for integration testing
class MockWebSocketServer {
    constructor(port) {
        this.port = port;
        this.clients = new Set();
        this.isRunning = false;
    }
    
    start() {
        this.isRunning = true;
        console.log(`Mock WebSocket server started on port ${this.port}`);
    }
    
    stop() {
        this.isRunning = false;
        this.clients.clear();
        console.log('Mock WebSocket server stopped');
    }
    
    addClient(client) {
        this.clients.add(client);
    }
    
    removeClient(client) {
        this.clients.delete(client);
    }
    
    broadcast(message) {
        this.clients.forEach(client => {
            if (client.readyState === 1) { // OPEN
                client.send(JSON.stringify(message));
            }
        });
    }
}

class MockRedisClient {
    constructor() {
        this.subscribers = new Map();
        this.connected = false;
    }
    
    async connect() {
        this.connected = true;
        console.log('Redis client connected');
    }
    
    async disconnect() {
        this.connected = false;
        this.subscribers.clear();
        console.log('Redis client disconnected');
    }
    
    async publish(channel, message) {
        if (!this.connected) throw new Error('Redis not connected');
        
        // Simulate publishing to subscribers
        if (this.subscribers.has(channel)) {
            const callbacks = this.subscribers.get(channel);
            callbacks.forEach(callback => {
                setTimeout(() => callback(message, channel), 0);
            });
        }
        
        return 1; // Number of subscribers that received the message
    }
    
    async subscribe(channel, callback) {
        if (!this.connected) throw new Error('Redis not connected');
        
        if (!this.subscribers.has(channel)) {
            this.subscribers.set(channel, []);
        }
        this.subscribers.get(channel).push(callback);
    }
    
    async unsubscribe(channel) {
        this.subscribers.delete(channel);
    }
}

class MockDatabase {
    constructor() {
        this.locks = new Map();
        this.connected = false;
    }
    
    connect() {
        this.connected = true;
        console.log('Database connected');
    }
    
    disconnect() {
        this.connected = false;
        this.locks.clear();
        console.log('Database disconnected');
    }
    
    async lockRecord(lockSn, moduleCode, userId, businessUnit, sessionId) {
        if (!this.connected) throw new Error('Database not connected');
        
        const lockKey = `${lockSn}-${moduleCode}-${businessUnit}`;
        
        if (this.locks.has(lockKey)) {
            const existingLock = this.locks.get(lockKey);
            if (existingLock.userId !== userId) {
                throw new Error('Record already locked by another user');
            }
        }
        
        this.locks.set(lockKey, {
            lockSn,
            moduleCode,
            userId,
            businessUnit,
            sessionId,
            lockDate: new Date(),
            recordLocked: 'T'
        });
        
        return true;
    }
    
    async unlockRecord(lockSn, moduleCode, userId, businessUnit, sessionId) {
        if (!this.connected) throw new Error('Database not connected');
        
        const lockKey = `${lockSn}-${moduleCode}-${businessUnit}`;
        
        if (this.locks.has(lockKey)) {
            const lock = this.locks.get(lockKey);
            if (lock.userId === userId && lock.sessionId === sessionId) {
                this.locks.delete(lockKey);
                return true;
            } else {
                throw new Error('Cannot unlock record - not owned by this user/session');
            }
        }
        
        return false;
    }
    
    async getLockInfo(lockSn, moduleCode, businessUnit) {
        if (!this.connected) throw new Error('Database not connected');
        
        const lockKey = `${lockSn}-${moduleCode}-${businessUnit}`;
        return this.locks.get(lockKey) || null;
    }
    
    async getAllLocks() {
        return Array.from(this.locks.values());
    }
}

// Integration test suite
describe('WebSocket-Redis-Database Lock Synchronization', function() {
    let wsServer1, wsServer2, wsServer3;
    let redisClient1, redisClient2, redisClient3;
    let database;
    let testClients;
    
    before(async function() {
        // Setup test infrastructure
        wsServer1 = new MockWebSocketServer(8081);
        wsServer2 = new MockWebSocketServer(8082);
        wsServer3 = new MockWebSocketServer(8083);
        
        redisClient1 = new MockRedisClient();
        redisClient2 = new MockRedisClient();
        redisClient3 = new MockRedisClient();
        
        database = new MockDatabase();
        testClients = [];
        
        // Start services
        wsServer1.start();
        wsServer2.start();
        wsServer3.start();
        
        await redisClient1.connect();
        await redisClient2.connect();
        await redisClient3.connect();
        
        database.connect();
    });
    
    after(async function() {
        // Cleanup test infrastructure
        wsServer1.stop();
        wsServer2.stop();
        wsServer3.stop();
        
        await redisClient1.disconnect();
        await redisClient2.disconnect();
        await redisClient3.disconnect();
        
        database.disconnect();
        
        testClients.forEach(client => {
            if (client.readyState === 1) {
                client.close();
            }
        });
    });
    
    describe('Cross-Server Lock Synchronization', function() {
        it('should synchronize lock events across multiple WebSocket servers', async function() {
            const lockData = {
                lockSn: 12345,
                moduleCode: 'NC',
                businessUnit: 'BU01',
                userId: 'user1',
                sessionId: 'session1',
                action: 'LOCK'
            };
            
            // Setup subscribers on all Redis clients
            const receivedMessages = [];
            
            await redisClient1.subscribe('lock_record', (message, channel) => {
                receivedMessages.push({ server: 1, message: JSON.parse(message), channel });
            });
            
            await redisClient2.subscribe('lock_record', (message, channel) => {
                receivedMessages.push({ server: 2, message: JSON.parse(message), channel });
            });
            
            await redisClient3.subscribe('lock_record', (message, channel) => {
                receivedMessages.push({ server: 3, message: JSON.parse(message), channel });
            });
            
            // Server 1 publishes lock event
            await redisClient1.publish('lock_record', JSON.stringify(lockData));
            
            // Wait for message propagation
            await new Promise(resolve => setTimeout(resolve, 100));
            
            // Verify all servers received the message
            expect(receivedMessages).to.have.length(3);
            receivedMessages.forEach(received => {
                expect(received.message.lockSn).to.equal(12345);
                expect(received.message.action).to.equal('LOCK');
                expect(received.channel).to.equal('lock_record');
            });
        });
        
        it('should handle lock conflicts across servers', async function() {
            const lockData1 = {
                lockSn: 12346,
                moduleCode: 'NC',
                businessUnit: 'BU01',
                userId: 'user1',
                sessionId: 'session1',
                action: 'LOCK'
            };
            
            const lockData2 = {
                lockSn: 12346,
                moduleCode: 'NC',
                businessUnit: 'BU01',
                userId: 'user2',
                sessionId: 'session2',
                action: 'LOCK'
            };
            
            // User1 locks the record first
            await database.lockRecord(
                lockData1.lockSn, 
                lockData1.moduleCode, 
                lockData1.userId, 
                lockData1.businessUnit, 
                lockData1.sessionId
            );
            
            // User2 attempts to lock the same record
            try {
                await database.lockRecord(
                    lockData2.lockSn, 
                    lockData2.moduleCode, 
                    lockData2.userId, 
                    lockData2.businessUnit, 
                    lockData2.sessionId
                );
                expect.fail('Should have thrown lock conflict error');
            } catch (error) {
                expect(error.message).to.include('already locked by another user');
            }
            
            // Verify the original lock is still in place
            const lockInfo = await database.getLockInfo(12346, 'NC', 'BU01');
            expect(lockInfo.userId).to.equal('user1');
        });
        
        it('should propagate unlock events correctly', async function() {
            const lockData = {
                lockSn: 12347,
                moduleCode: 'NC',
                businessUnit: 'BU01',
                userId: 'user1',
                sessionId: 'session1'
            };
            
            // First lock the record
            await database.lockRecord(
                lockData.lockSn, 
                lockData.moduleCode, 
                lockData.userId, 
                lockData.businessUnit, 
                lockData.sessionId
            );
            
            // Verify lock exists
            let lockInfo = await database.getLockInfo(12347, 'NC', 'BU01');
            expect(lockInfo).to.exist;
            
            const unlockData = { ...lockData, action: 'UNLOCK' };
            
            // Setup Redis subscriber to capture unlock event
            const unlockMessages = [];
            await redisClient1.subscribe('lock_record', (message, channel) => {
                const parsed = JSON.parse(message);
                if (parsed.action === 'UNLOCK') {
                    unlockMessages.push(parsed);
                }
            });
            
            // Unlock the record
            await database.unlockRecord(
                lockData.lockSn, 
                lockData.moduleCode, 
                lockData.userId, 
                lockData.businessUnit, 
                lockData.sessionId
            );
            
            // Publish unlock event
            await redisClient1.publish('lock_record', JSON.stringify(unlockData));
            
            // Wait for message propagation
            await new Promise(resolve => setTimeout(resolve, 50));
            
            // Verify unlock was processed
            lockInfo = await database.getLockInfo(12347, 'NC', 'BU01');
            expect(lockInfo).to.be.null;
            
            expect(unlockMessages).to.have.length(1);
            expect(unlockMessages[0].action).to.equal('UNLOCK');
        });
    });
    
    describe('WebSocket Client Notification', function() {
        it('should notify all connected clients when lock status changes', async function() {
            // Create mock WebSocket clients
            const client1Messages = [];
            const client2Messages = [];
            const client3Messages = [];
            
            const mockClient1 = {
                readyState: 1,
                send: sinon.stub().callsFake(message => client1Messages.push(JSON.parse(message)))
            };
            
            const mockClient2 = {
                readyState: 1,
                send: sinon.stub().callsFake(message => client2Messages.push(JSON.parse(message)))
            };
            
            const mockClient3 = {
                readyState: 1,
                send: sinon.stub().callsFake(message => client3Messages.push(JSON.parse(message)))
            };
            
            // Add clients to different servers
            wsServer1.addClient(mockClient1);
            wsServer2.addClient(mockClient2);
            wsServer3.addClient(mockClient3);
            
            const lockNotification = {
                type: 'LOCK_STATUS_CHANGED',
                lockSn: 12348,
                moduleCode: 'NC',
                businessUnit: 'BU01',
                userId: 'user1',
                status: 'LOCKED',
                timestamp: new Date().toISOString()
            };
            
            // Broadcast to all servers
            wsServer1.broadcast(lockNotification);
            wsServer2.broadcast(lockNotification);
            wsServer3.broadcast(lockNotification);
            
            // Verify all clients received the notification
            expect(client1Messages).to.have.length(1);
            expect(client2Messages).to.have.length(1);
            expect(client3Messages).to.have.length(1);
            
            [client1Messages, client2Messages, client3Messages].forEach(messages => {
                expect(messages[0].type).to.equal('LOCK_STATUS_CHANGED');
                expect(messages[0].lockSn).to.equal(12348);
                expect(messages[0].status).to.equal('LOCKED');
            });
        });
        
        it('should handle client disconnections gracefully', function() {
            const mockClient = {
                readyState: 3, // CLOSED
                send: sinon.stub()
            };
            
            wsServer1.addClient(mockClient);
            
            const notification = {
                type: 'LOCK_STATUS_CHANGED',
                lockSn: 12349,
                status: 'LOCKED'
            };
            
            // Should not attempt to send to closed clients
            wsServer1.broadcast(notification);
            
            expect(mockClient.send.called).to.be.false;
        });
    });
    
    describe('Database Transaction Integrity', function() {
        it('should maintain consistency during concurrent lock operations', async function() {
            const promises = [];
            const results = [];
            
            // Simulate multiple concurrent lock attempts
            for (let i = 0; i < 5; i++) {
                promises.push(
                    database.lockRecord(99999, 'NC', `user${i}`, 'BU01', `session${i}`)
                        .then(result => results.push({ user: `user${i}`, success: true }))
                        .catch(error => results.push({ user: `user${i}`, success: false, error: error.message }))
                );
            }
            
            await Promise.all(promises);
            
            // Only one should succeed
            const successful = results.filter(r => r.success);
            const failed = results.filter(r => !r.success);
            
            expect(successful).to.have.length(1);
            expect(failed).to.have.length(4);
            
            failed.forEach(result => {
                expect(result.error).to.include('already locked');
            });
        });
        
        it('should handle database connection failures', async function() {
            database.disconnect();
            
            try {
                await database.lockRecord(12350, 'NC', 'user1', 'BU01', 'session1');
                expect.fail('Should have thrown database connection error');
            } catch (error) {
                expect(error.message).to.include('Database not connected');
            }
            
            // Reconnect for other tests
            database.connect();
        });
    });
    
    describe('Performance and Scalability', function() {
        it('should handle high volume of lock operations', async function() {
            this.timeout(10000); // 10 second timeout
            
            const operations = [];
            const startTime = Date.now();
            
            // Generate 100 concurrent lock operations
            for (let i = 0; i < 100; i++) {
                operations.push(
                    database.lockRecord(50000 + i, 'PERF_TEST', 'perfuser', 'BU01', `session${i}`)
                        .catch(error => ({ error: true, message: error.message }))
                );
            }
            
            const results = await Promise.all(operations);
            const endTime = Date.now();
            const duration = endTime - startTime;
            
            const successful = results.filter(r => r !== true && !r.error).length + 
                             results.filter(r => r === true).length;
            
            console.log(`Processed ${operations.length} operations in ${duration}ms`);
            console.log(`Success rate: ${successful}/${operations.length}`);
            
            expect(duration).to.be.lessThan(5000); // Should complete within 5 seconds
            expect(successful).to.equal(100); // All should succeed since they're unique records
        });
        
        it('should maintain performance under Redis pub/sub load', async function() {
            this.timeout(10000);
            
            const messageCount = 50;
            const receivedMessages = [];
            
            // Setup subscriber
            await redisClient1.subscribe('lock_record', (message, channel) => {
                receivedMessages.push(JSON.parse(message));
            });
            
            const startTime = Date.now();
            
            // Publish many messages rapidly
            const publishPromises = [];
            for (let i = 0; i < messageCount; i++) {
                publishPromises.push(
                    redisClient2.publish('lock_record', JSON.stringify({
                        lockSn: 60000 + i,
                        moduleCode: 'PERF_TEST',
                        action: 'LOCK',
                        timestamp: Date.now()
                    }))
                );
            }
            
            await Promise.all(publishPromises);
            
            // Wait for all messages to be received
            await new Promise(resolve => {
                const checkMessages = () => {
                    if (receivedMessages.length >= messageCount) {
                        resolve();
                    } else {
                        setTimeout(checkMessages, 10);
                    }
                };
                checkMessages();
            });
            
            const endTime = Date.now();
            const duration = endTime - startTime;
            
            console.log(`Published and received ${messageCount} messages in ${duration}ms`);
            
            expect(receivedMessages).to.have.length(messageCount);
            expect(duration).to.be.lessThan(3000); // Should complete within 3 seconds
        });
    });
});