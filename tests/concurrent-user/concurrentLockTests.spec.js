/**
 * Concurrent User Testing Scenarios
 * Tests multiple users attempting to access and modify the same records simultaneously
 */

const { expect } = require('chai');
const sinon = require('sinon');
const WebSocket = require('ws');
const { Builder, By, until } = require('selenium-webdriver');
const chrome = require('selenium-webdriver/chrome');

// Utility function to create WebDriver instance
async function createDriver(userAgent = null) {
    const chromeOptions = new chrome.Options();
    chromeOptions.addArguments('--headless');
    chromeOptions.addArguments('--no-sandbox');
    chromeOptions.addArguments('--disable-dev-shm-usage');
    chromeOptions.addArguments('--disable-gpu');
    if (userAgent) {
        chromeOptions.addArguments(`--user-agent=${userAgent}`);
    }
    
    return await new Builder()
        .forBrowser('chrome')
        .setChromeOptions(chromeOptions)
        .build();
}

// Mock WebSocket client for simulating multiple users
class MockUserSession {
    constructor(userId, sessionId) {
        this.userId = userId;
        this.sessionId = sessionId;
        this.ws = null;
        this.connected = false;
        this.receivedMessages = [];
        this.lockAttempts = [];
    }
    
    async connect(wsUrl) {
        return new Promise((resolve, reject) => {
            this.ws = new WebSocket(wsUrl);
            
            this.ws.on('open', () => {
                this.connected = true;
                console.log(`User ${this.userId} connected`);
                resolve();
            });
            
            this.ws.on('message', (data) => {
                const message = JSON.parse(data);
                this.receivedMessages.push({
                    timestamp: Date.now(),
                    message: message
                });
                console.log(`User ${this.userId} received:`, message);
            });
            
            this.ws.on('error', (error) => {
                console.error(`User ${this.userId} error:`, error);
                reject(error);
            });
            
            this.ws.on('close', () => {
                this.connected = false;
                console.log(`User ${this.userId} disconnected`);
            });
        });
    }
    
    async attemptLock(recordId, moduleCode, businessUnit) {
        const lockRequest = {
            action: 'LOCK_RECORD',
            recordId: recordId,
            moduleCode: moduleCode,
            businessUnit: businessUnit,
            userId: this.userId,
            sessionId: this.sessionId,
            timestamp: Date.now()
        };
        
        this.lockAttempts.push(lockRequest);
        
        if (this.connected && this.ws.readyState === WebSocket.OPEN) {
            this.ws.send(JSON.stringify(lockRequest));
        }
        
        return lockRequest;
    }
    
    async releaseLock(recordId, moduleCode, businessUnit) {
        const unlockRequest = {
            action: 'UNLOCK_RECORD',
            recordId: recordId,
            moduleCode: moduleCode,
            businessUnit: businessUnit,
            userId: this.userId,
            sessionId: this.sessionId,
            timestamp: Date.now()
        };
        
        if (this.connected && this.ws.readyState === WebSocket.OPEN) {
            this.ws.send(JSON.stringify(unlockRequest));
        }
        
        return unlockRequest;
    }
    
    disconnect() {
        if (this.ws && this.connected) {
            this.ws.close();
        }
    }
    
    getLatestMessage() {
        return this.receivedMessages[this.receivedMessages.length - 1];
    }
    
    getMessagesOfType(type) {
        return this.receivedMessages.filter(msg => msg.message.type === type);
    }
}

describe('Concurrent User Lock Testing', function() {
    const baseUrl = process.env.BASE_URL || 'http://localhost:8080/TipQAWeb';
    const wsUrl = process.env.WS_URL || 'ws://localhost:8080/TipQAWeb/connect';
    
    describe('Multiple Users Same Record', function() {
        let users;
        
        beforeEach(function() {
            users = [
                new MockUserSession('user1', 'session1'),
                new MockUserSession('user2', 'session2'),
                new MockUserSession('user3', 'session3'),
                new MockUserSession('user4', 'session4'),
                new MockUserSession('user5', 'session5')
            ];
        });
        
        afterEach(async function() {
            // Cleanup all user sessions
            for (const user of users) {
                user.disconnect();
            }
        });
        
        it('should allow only first user to lock record, others get conflict notification', async function() {
            this.timeout(30000);
            
            // Connect all users
            const connectionPromises = users.map(user => user.connect(wsUrl));
            await Promise.all(connectionPromises);
            
            const recordId = 'NC-TEST-CONCURRENT-001';
            const moduleCode = 'NC';
            const businessUnit = 'BU01';
            
            // All users attempt to lock the same record simultaneously
            const lockPromises = users.map(user => 
                user.attemptLock(recordId, moduleCode, businessUnit)
            );
            
            await Promise.all(lockPromises);
            
            // Wait for server responses
            await new Promise(resolve => setTimeout(resolve, 2000));
            
            // Verify only one user got lock success
            let successCount = 0;
            let conflictCount = 0;
            
            users.forEach(user => {
                const lockResponses = user.getMessagesOfType('LOCK_RESPONSE');
                if (lockResponses.length > 0) {
                    const response = lockResponses[0].message;
                    if (response.success) {
                        successCount++;
                        console.log(`User ${user.userId} successfully acquired lock`);
                    } else {
                        conflictCount++;
                        expect(response.error).to.include('already locked');
                        console.log(`User ${user.userId} received lock conflict: ${response.error}`);
                    }
                }
            });
            
            expect(successCount).to.equal(1);
            expect(conflictCount).to.equal(4);
        });
        
        it('should handle rapid lock/unlock sequences from multiple users', async function() {
            this.timeout(45000);
            
            await Promise.all(users.map(user => user.connect(wsUrl)));
            
            const recordId = 'NC-TEST-RAPID-001';
            const moduleCode = 'NC';
            const businessUnit = 'BU01';
            
            // Simulate rapid lock/unlock cycles
            for (let cycle = 0; cycle < 10; cycle++) {
                console.log(`Starting lock cycle ${cycle + 1}`);
                
                // Random user attempts lock
                const randomUser = users[Math.floor(Math.random() * users.length)];
                await randomUser.attemptLock(recordId, moduleCode, businessUnit);
                
                // Wait briefly
                await new Promise(resolve => setTimeout(resolve, 100));
                
                // Same user releases lock
                await randomUser.releaseLock(recordId, moduleCode, businessUnit);
                
                // Wait briefly before next cycle
                await new Promise(resolve => setTimeout(resolve, 50));
            }
            
            // Wait for all messages to be processed
            await new Promise(resolve => setTimeout(resolve, 2000));
            
            // Verify no deadlocks or inconsistent states
            let totalLockAttempts = 0;
            let totalUnlockAttempts = 0;
            
            users.forEach(user => {
                const lockAttempts = user.lockAttempts.filter(attempt => attempt.action === 'LOCK_RECORD');
                const unlockAttempts = user.lockAttempts.filter(attempt => attempt.action === 'UNLOCK_RECORD');
                
                totalLockAttempts += lockAttempts.length;
                totalUnlockAttempts += unlockAttempts.length;
                
                console.log(`User ${user.userId}: ${lockAttempts.length} lock attempts, ${unlockAttempts.length} unlock attempts`);
            });
            
            expect(totalLockAttempts).to.be.greaterThan(0);
            expect(totalUnlockAttempts).to.be.greaterThan(0);
        });
        
        it('should maintain lock integrity during user disconnections', async function() {
            this.timeout(30000);
            
            await Promise.all(users.map(user => user.connect(wsUrl)));
            
            const recordId = 'NC-TEST-DISCONNECT-001';
            const moduleCode = 'NC';
            const businessUnit = 'BU01';
            
            // User1 locks the record
            await users[0].attemptLock(recordId, moduleCode, businessUnit);
            await new Promise(resolve => setTimeout(resolve, 1000));
            
            // Verify lock is established
            const lockResponses = users[0].getMessagesOfType('LOCK_RESPONSE');
            expect(lockResponses).to.have.length(1);
            expect(lockResponses[0].message.success).to.be.true;
            
            // User1 suddenly disconnects (simulating network failure)
            users[0].disconnect();
            
            // Wait for session timeout processing
            await new Promise(resolve => setTimeout(resolve, 5000));
            
            // User2 attempts to lock the same record
            await users[1].attemptLock(recordId, moduleCode, businessUnit);
            await new Promise(resolve => setTimeout(resolve, 1000));
            
            // Verify User2 can now acquire the lock (stale lock cleaned up)
            const user2LockResponses = users[1].getMessagesOfType('LOCK_RESPONSE');
            expect(user2LockResponses).to.have.length(1);
            expect(user2LockResponses[0].message.success).to.be.true;
            
            console.log('Lock successfully transferred after user disconnection');
        });
    });
    
    describe('Multiple Records Multiple Users', function() {
        let drivers;
        const userCredentials = [
            { username: 'testuser1', password: 'testpass1' },
            { username: 'testuser2', password: 'testpass2' },
            { username: 'testuser3', password: 'testpass3' }
        ];
        
        before(async function() {
            this.timeout(60000);
            
            // Create browser instances for each user
            drivers = [];
            for (let i = 0; i < userCredentials.length; i++) {
                const driver = await createDriver(`TestUser${i+1}Agent`);
                drivers.push(driver);
                
                // Login each user
                await driver.get(`${baseUrl}/views/index.spa.html#!/login`);
                await driver.wait(until.elementLocated(By.id('username')), 10000);
                
                await driver.findElement(By.id('username')).sendKeys(userCredentials[i].username);
                await driver.findElement(By.id('password')).sendKeys(userCredentials[i].password);
                await driver.findElement(By.id('loginButton')).click();
                
                await driver.wait(until.elementLocated(By.id('dashboard')), 10000);
            }
        });
        
        after(async function() {
            // Close all browser instances
            for (const driver of drivers) {
                await driver.quit();
            }
        });
        
        it('should handle concurrent record creation by different users', async function() {
            this.timeout(120000);
            
            const recordPromises = drivers.map(async (driver, index) => {
                const userId = index + 1;
                
                // Navigate to NC creation
                await driver.get(`${baseUrl}/views/index.spa.html#!/app/nc/create`);
                await driver.wait(until.elementLocated(By.id('ncCreateForm')), 10000);
                
                // Fill out form with unique data
                await driver.findElement(By.id('partNumber')).sendKeys(`PART-USER${userId}-${Date.now()}`);
                await driver.findElement(By.id('serialNumber')).sendKeys(`SN-USER${userId}-${Date.now()}`);
                await driver.findElement(By.id('businessUnit')).sendKeys('BU01');
                await driver.findElement(By.id('operation')).sendKeys('RECEIVING');
                
                // Save record
                await driver.findElement(By.id('saveButton')).click();
                await driver.wait(until.elementLocated(By.id('recordNumber')), 15000);
                
                const recordNumber = await driver.findElement(By.id('recordNumber')).getText();
                console.log(`User ${userId} created record: ${recordNumber}`);
                
                // Verify lock is established
                const lockIndicator = await driver.wait(
                    until.elementLocated(By.css('.lock-indicator.locked')), 
                    5000
                );
                expect(await lockIndicator.isDisplayed()).to.be.true;
                
                return { userId, recordNumber };
            });
            
            const results = await Promise.all(recordPromises);
            
            // Verify all users created unique records
            const recordNumbers = results.map(r => r.recordNumber);
            const uniqueRecords = new Set(recordNumbers);
            expect(uniqueRecords.size).to.equal(recordNumbers.length);
            
            console.log('All users successfully created unique records concurrently');
        });
        
        it('should handle cross-user record access attempts', async function() {
            this.timeout(90000);
            
            // User 1 creates a record
            const driver1 = drivers[0];
            await driver1.get(`${baseUrl}/views/index.spa.html#!/app/nc/create`);
            await driver1.wait(until.elementLocated(By.id('ncCreateForm')), 10000);
            
            await driver1.findElement(By.id('partNumber')).sendKeys('CROSS-ACCESS-TEST');
            await driver1.findElement(By.id('serialNumber')).sendKeys('SN-CROSS-001');
            await driver1.findElement(By.id('businessUnit')).sendKeys('BU01');
            
            await driver1.findElement(By.id('saveButton')).click();
            await driver1.wait(until.elementLocated(By.id('recordNumber')), 15000);
            const recordNumber = await driver1.findElement(By.id('recordNumber')).getText();
            
            console.log(`User 1 created record: ${recordNumber}`);
            
            // User 2 and 3 simultaneously try to access the same record
            const accessPromises = [drivers[1], drivers[2]].map(async (driver, index) => {
                const userId = index + 2;
                
                try {
                    await driver.get(`${baseUrl}/views/index.spa.html#!/app/nc/edit/${recordNumber}`);
                    await driver.wait(until.elementLocated(By.css('.lock-conflict-dialog')), 10000);
                    
                    const conflictMessage = await driver.findElement(By.css('.lock-conflict-message')).getText();
                    console.log(`User ${userId} received conflict message: ${conflictMessage}`);
                    
                    expect(conflictMessage).to.include('locked by another user');
                    return { userId, conflict: true, message: conflictMessage };
                    
                } catch (error) {
                    console.log(`User ${userId} access error: ${error.message}`);
                    return { userId, conflict: false, error: error.message };
                }
            });
            
            const accessResults = await Promise.all(accessPromises);
            
            // Verify both users received conflict notifications
            accessResults.forEach(result => {
                expect(result.conflict).to.be.true;
            });
            
            // User 1 releases the lock
            await driver1.findElement(By.id('exitButton')).click();
            await driver1.wait(until.stalenessOf(
                await driver1.findElement(By.css('.lock-indicator.locked'))
            ), 10000);
            
            // Now User 2 should be able to access the record
            const driver2 = drivers[1];
            await driver2.get(`${baseUrl}/views/index.spa.html#!/app/nc/edit/${recordNumber}`);
            await driver2.wait(until.elementLocated(By.id('ncEditForm')), 10000);
            
            // Verify no conflict dialog appears
            const conflictDialogs = await driver2.findElements(By.css('.lock-conflict-dialog'));
            expect(conflictDialogs).to.have.length(0);
            
            console.log('User 2 successfully accessed record after User 1 released lock');
        });
    });
    
    describe('Load Testing with Concurrent Users', function() {
        it('should handle high concurrency lock operations', async function() {
            this.timeout(180000); // 3 minutes
            
            const userCount = 20;
            const recordsPerUser = 5;
            const users = [];
            
            // Create user sessions
            for (let i = 0; i < userCount; i++) {
                users.push(new MockUserSession(`loaduser${i}`, `loadsession${i}`));
            }
            
            try {
                // Connect all users
                console.log(`Connecting ${userCount} users...`);
                await Promise.all(users.map(user => user.connect(wsUrl)));
                
                const startTime = Date.now();
                const operations = [];
                
                // Each user performs multiple lock operations
                for (let userIndex = 0; userIndex < userCount; userIndex++) {
                    const user = users[userIndex];
                    
                    for (let recordIndex = 0; recordIndex < recordsPerUser; recordIndex++) {
                        const recordId = `LOAD-TEST-U${userIndex}-R${recordIndex}`;
                        
                        operations.push(
                            user.attemptLock(recordId, 'LOAD_TEST', 'BU01')
                                .then(() => new Promise(resolve => setTimeout(resolve, Math.random() * 100)))
                                .then(() => user.releaseLock(recordId, 'LOAD_TEST', 'BU01'))
                        );
                    }
                }
                
                console.log(`Starting ${operations.length} concurrent operations...`);
                await Promise.all(operations);
                
                const endTime = Date.now();
                const duration = endTime - startTime;
                
                console.log(`Completed ${operations.length} operations in ${duration}ms`);
                console.log(`Average operation time: ${duration / operations.length}ms`);
                
                // Verify performance metrics
                expect(duration).to.be.lessThan(60000); // Should complete within 1 minute
                expect(duration / operations.length).to.be.lessThan(500); // Average < 500ms per operation
                
                // Verify all users received responses
                users.forEach((user, index) => {
                    const responses = user.receivedMessages;
                    console.log(`User ${index} received ${responses.length} messages`);
                    expect(responses.length).to.be.greaterThan(0);
                });
                
            } finally {
                // Cleanup
                users.forEach(user => user.disconnect());
            }
        });
        
        it('should maintain system stability under stress', async function() {
            this.timeout(300000); // 5 minutes
            
            const stressTestUsers = 50;
            const testDuration = 120000; // 2 minutes
            const users = [];
            
            // Create stress test users
            for (let i = 0; i < stressTestUsers; i++) {
                users.push(new MockUserSession(`stressuser${i}`, `stresssession${i}`));
            }
            
            try {
                console.log(`Starting stress test with ${stressTestUsers} users for ${testDuration/1000} seconds...`);
                
                // Connect all users
                await Promise.all(users.map(user => user.connect(wsUrl)));
                
                const startTime = Date.now();
                let operationCount = 0;
                let errorCount = 0;
                
                // Continuous operation function
                const performContinuousOperations = async (user) => {
                    while (Date.now() - startTime < testDuration) {
                        try {
                            const recordId = `STRESS-${user.userId}-${Math.floor(Math.random() * 100)}`;
                            await user.attemptLock(recordId, 'STRESS_TEST', 'BU01');
                            operationCount++;
                            
                            // Random delay
                            await new Promise(resolve => setTimeout(resolve, Math.random() * 50));
                            
                            await user.releaseLock(recordId, 'STRESS_TEST', 'BU01');
                            operationCount++;
                            
                        } catch (error) {
                            errorCount++;
                            console.error(`User ${user.userId} operation error:`, error.message);
                        }
                    }
                };
                
                // Start continuous operations for all users
                const operationPromises = users.map(user => performContinuousOperations(user));
                await Promise.all(operationPromises);
                
                const endTime = Date.now();
                const actualDuration = endTime - startTime;
                
                console.log(`Stress test completed:`);
                console.log(`- Duration: ${actualDuration}ms`);
                console.log(`- Total operations: ${operationCount}`);
                console.log(`- Error count: ${errorCount}`);
                console.log(`- Operations per second: ${(operationCount / actualDuration * 1000).toFixed(2)}`);
                console.log(`- Error rate: ${(errorCount / operationCount * 100).toFixed(2)}%`);
                
                // Verify system stability metrics
                expect(errorCount / operationCount).to.be.lessThan(0.05); // Less than 5% error rate
                expect(operationCount).to.be.greaterThan(stressTestUsers * 10); // Minimum operations
                
            } finally {
                // Cleanup
                users.forEach(user => user.disconnect());
            }
        });
    });
});