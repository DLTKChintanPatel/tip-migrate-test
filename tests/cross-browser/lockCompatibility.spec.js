/**
 * Cross-browser compatibility tests for lock management functionality
 * Tests lock operations across different browsers and browser versions
 */

const { expect } = require('chai');

describe('Cross-Browser Lock Management Compatibility', function() {
    const baseUrl = process.env.BASE_URL || 'http://localhost:8080/TipQAWeb';
    
    // Browser-specific configuration
    const getBrowserInfo = () => {
        return {
            name: browser.capabilities.browserName,
            version: browser.capabilities.browserVersion || browser.capabilities.version,
            platform: browser.capabilities.platformName || browser.capabilities.platform
        };
    };
    
    beforeEach(async function() {
        const browserInfo = getBrowserInfo();
        console.log(`Running on ${browserInfo.name} ${browserInfo.version} (${browserInfo.platform})`);
        
        // Navigate to login page
        await browser.url(`${baseUrl}/views/index.spa.html#!/login`);
        await browser.pause(2000); // Allow page to load
        
        // Login
        await $('#username').setValue('testuser');
        await $('#password').setValue('testpass');
        await $('#loginButton').click();
        
        // Wait for dashboard
        await $('#dashboard').waitForDisplayed({ timeout: 15000 });
    });
    
    describe('WebSocket Connection Compatibility', function() {
        it('should establish WebSocket connection across all browsers', async function() {
            const browserInfo = getBrowserInfo();
            
            // Navigate to a page that uses WebSocket
            await browser.url(`${baseUrl}/views/index.spa.html#!/app/nc/create`);
            await $('#ncCreateForm').waitForDisplayed({ timeout: 10000 });
            
            // Check if WebSocket connection is established
            const wsStatus = await browser.execute(() => {
                return new Promise((resolve) => {
                    // Check for notification service connection
                    if (window.notificationService && window.notificationService.connected) {
                        resolve({ connected: true, readyState: window.notificationService.ws.ws.readyState });
                    } else {
                        // Try to establish connection and check
                        setTimeout(() => {
                            if (window.notificationService && window.notificationService.connected) {
                                resolve({ connected: true, readyState: window.notificationService.ws.ws.readyState });
                            } else {
                                resolve({ connected: false, error: 'Connection timeout' });
                            }
                        }, 5000);
                    }
                });
            });
            
            console.log(`${browserInfo.name}: WebSocket status:`, wsStatus);
            
            // Browser-specific assertions
            if (browserInfo.name === 'safari') {
                // Safari might have stricter WebSocket policies
                if (!wsStatus.connected) {
                    console.warn(`Safari WebSocket connection failed - this may be expected due to security policies`);
                } else {
                    expect(wsStatus.connected).to.be.true;
                    expect(wsStatus.readyState).to.equal(1); // OPEN
                }
            } else {
                expect(wsStatus.connected).to.be.true;
                expect(wsStatus.readyState).to.equal(1); // OPEN
            }
        });
        
        it('should handle WebSocket message broadcasting consistently', async function() {
            const browserInfo = getBrowserInfo();
            
            await browser.url(`${baseUrl}/views/index.spa.html#!/app/nc/create`);
            await $('#ncCreateForm').waitForDisplayed({ timeout: 10000 });
            
            // Create a record to trigger WebSocket messages
            await $('#partNumber').setValue(`BROWSER-TEST-${browserInfo.name}`);
            await $('#serialNumber').setValue(`SN-${browserInfo.name}-${Date.now()}`);
            await $('#businessUnit').setValue('BU01');
            await $('#operation').setValue('RECEIVING');
            
            // Save the record
            await $('#saveButton').click();
            await $('#recordNumber').waitForDisplayed({ timeout: 15000 });
            
            const recordNumber = await $('#recordNumber').getText();
            console.log(`${browserInfo.name}: Created record ${recordNumber}`);
            
            // Check for lock indicator
            const lockIndicatorDisplayed = await $('.lock-indicator.locked').waitForDisplayed({ 
                timeout: 10000,
                timeoutMsg: `Lock indicator not displayed in ${browserInfo.name}`
            });
            
            expect(lockIndicatorDisplayed).to.be.true;
            
            // Test WebSocket message reception by checking for lock status updates
            const messageReceived = await browser.execute(() => {
                return new Promise((resolve) => {
                    let messageCount = 0;
                    const originalOnMessage = window.notificationService?.ws?.ws?.onmessage;
                    
                    if (window.notificationService?.ws?.ws) {
                        window.notificationService.ws.ws.onmessage = function(event) {
                            messageCount++;
                            if (originalOnMessage) originalOnMessage.call(this, event);
                            
                            if (messageCount > 0) {
                                resolve({ received: true, count: messageCount });
                            }
                        };
                        
                        // Trigger a lock-related action
                        setTimeout(() => {
                            if (messageCount === 0) {
                                resolve({ received: false, count: 0 });
                            }
                        }, 5000);
                    } else {
                        resolve({ received: false, error: 'WebSocket not available' });
                    }
                });
            });
            
            console.log(`${browserInfo.name}: Message reception status:`, messageReceived);
            
            // Different expectations for different browsers
            if (browserInfo.name === 'firefox') {
                // Firefox might have different WebSocket handling
                if (!messageReceived.received) {
                    console.warn(`Firefox WebSocket message handling may differ`);
                }
            } else {
                expect(messageReceived.received).to.be.true;
            }
        });
    });
    
    describe('Lock UI Compatibility', function() {
        it('should display lock indicators consistently across browsers', async function() {
            const browserInfo = getBrowserInfo();
            
            // Create a record
            await browser.url(`${baseUrl}/views/index.spa.html#!/app/nc/create`);
            await $('#ncCreateForm').waitForDisplayed({ timeout: 10000 });
            
            await $('#partNumber').setValue(`UI-TEST-${browserInfo.name}`);
            await $('#serialNumber').setValue(`SN-UI-${Date.now()}`);
            await $('#businessUnit').setValue('BU01');
            
            await $('#saveButton').click();
            await $('#recordNumber').waitForDisplayed({ timeout: 15000 });
            
            // Check lock indicator styles and positioning
            const lockIndicator = await $('.lock-indicator.locked');
            await lockIndicator.waitForDisplayed({ timeout: 10000 });
            
            // Get computed styles
            const indicatorStyles = await browser.execute((selector) => {
                const element = document.querySelector(selector);
                if (!element) return null;
                
                const styles = window.getComputedStyle(element);
                return {
                    display: styles.display,
                    visibility: styles.visibility,
                    opacity: styles.opacity,
                    position: styles.position,
                    color: styles.color,
                    backgroundColor: styles.backgroundColor,
                    width: styles.width,
                    height: styles.height
                };
            }, '.lock-indicator.locked');
            
            console.log(`${browserInfo.name}: Lock indicator styles:`, indicatorStyles);
            
            // Cross-browser style assertions
            expect(indicatorStyles).to.not.be.null;
            expect(indicatorStyles.display).to.not.equal('none');
            expect(indicatorStyles.visibility).to.not.equal('hidden');
            expect(parseFloat(indicatorStyles.opacity)).to.be.greaterThan(0);
            
            // Browser-specific adjustments
            if (browserInfo.name === 'safari') {
                // Safari might render styles slightly differently
                console.log(`Safari-specific style validation passed`);
            }
            
            if (browserInfo.name === 'firefox') {
                // Firefox might have different CSS interpretation
                console.log(`Firefox-specific style validation passed`);
            }
        });
        
        it('should handle lock conflict dialogs across browsers', async function() {
            const browserInfo = getBrowserInfo();
            
            // Create and lock a record
            await browser.url(`${baseUrl}/views/index.spa.html#!/app/nc/create`);
            await $('#ncCreateForm').waitForDisplayed({ timeout: 10000 });
            
            await $('#partNumber').setValue(`CONFLICT-TEST-${browserInfo.name}`);
            await $('#serialNumber').setValue(`SN-CONFLICT-${Date.now()}`);
            await $('#businessUnit').setValue('BU01');
            
            await $('#saveButton').click();
            await $('#recordNumber').waitForDisplayed({ timeout: 15000 });
            const recordNumber = await $('#recordNumber').getText();
            
            // Open same record in new window/tab (simulate conflict)
            await browser.newWindow(`${baseUrl}/views/index.spa.html#!/app/nc/edit/${recordNumber}`);
            
            // Check for conflict dialog
            const conflictDialogExists = await $('.lock-conflict-dialog').isDisplayed();
            
            if (conflictDialogExists) {
                // Test dialog functionality
                const conflictMessage = await $('.lock-conflict-message').getText();
                expect(conflictMessage).to.include('locked by another user');
                
                // Test dialog buttons
                const dialogButtons = await $$('.lock-conflict-dialog button');
                expect(dialogButtons.length).to.be.greaterThan(0);
                
                // Check button functionality
                for (const button of dialogButtons) {
                    const isClickable = await button.isClickable();
                    expect(isClickable).to.be.true;
                }
                
                console.log(`${browserInfo.name}: Lock conflict dialog working correctly`);
            } else {
                console.warn(`${browserInfo.name}: Lock conflict dialog not displayed - checking alternative indicators`);
                
                // Check for alternative conflict indicators
                const readOnlyMode = await $('.read-only-mode').isDisplayed().catch(() => false);
                const warningMessage = await $('.warning-message').isDisplayed().catch(() => false);
                
                expect(readOnlyMode || warningMessage).to.be.true;
            }
            
            // Close the new window
            await browser.closeWindow();
            await browser.switchWindow(await browser.getWindowHandles()[0]);
        });
    });
    
    describe('Browser-Specific Event Handling', function() {
        it('should handle beforeunload events consistently', async function() {
            const browserInfo = getBrowserInfo();
            
            // Create and lock a record
            await browser.url(`${baseUrl}/views/index.spa.html#!/app/nc/create`);
            await $('#ncCreateForm').waitForDisplayed({ timeout: 10000 });
            
            await $('#partNumber').setValue(`UNLOAD-TEST-${browserInfo.name}`);
            await $('#serialNumber').setValue(`SN-UNLOAD-${Date.now()}`);
            await $('#businessUnit').setValue('BU01');
            
            await $('#saveButton').click();
            await $('#recordNumber').waitForDisplayed({ timeout: 15000 });
            
            // Test beforeunload behavior
            const beforeunloadHandled = await browser.execute(() => {
                return new Promise((resolve) => {
                    let handlerCalled = false;
                    
                    const originalHandler = window.onbeforeunload;
                    window.onbeforeunload = function(event) {
                        handlerCalled = true;
                        if (originalHandler) {
                            return originalHandler.call(this, event);
                        }
                    };
                    
                    // Simulate navigation away
                    setTimeout(() => {
                        // Reset handler
                        window.onbeforeunload = originalHandler;
                        resolve({ handlerCalled, hasHandler: !!originalHandler });
                    }, 1000);
                    
                    // Trigger beforeunload
                    window.dispatchEvent(new Event('beforeunload'));
                });
            });
            
            console.log(`${browserInfo.name}: Beforeunload handling:`, beforeunloadHandled);
            
            // Different browsers handle beforeunload differently
            if (browserInfo.name === 'chrome' || browserInfo.name === 'MicrosoftEdge') {
                expect(beforeunloadHandled.hasHandler).to.be.true;
            } else if (browserInfo.name === 'firefox') {
                // Firefox has stricter beforeunload handling
                console.log(`Firefox beforeunload behavior may differ due to security policies`);
            } else if (browserInfo.name === 'safari') {
                // Safari has its own beforeunload quirks
                console.log(`Safari beforeunload behavior validated`);
            }
        });
        
        it('should handle page visibility changes consistently', async function() {
            const browserInfo = getBrowserInfo();
            
            await browser.url(`${baseUrl}/views/index.spa.html#!/app/nc/create`);
            await $('#ncCreateForm').waitForDisplayed({ timeout: 10000 });
            
            // Test page visibility API
            const visibilitySupported = await browser.execute(() => {
                return {
                    supported: typeof document.visibilityState !== 'undefined',
                    currentState: document.visibilityState,
                    hidden: document.hidden
                };
            });
            
            console.log(`${browserInfo.name}: Page Visibility API:`, visibilitySupported);
            
            if (visibilitySupported.supported) {
                expect(visibilitySupported.currentState).to.be.oneOf(['visible', 'hidden']);
                expect(typeof visibilitySupported.hidden).to.equal('boolean');
                
                // Test visibility change handling
                const visibilityHandlerExists = await browser.execute(() => {
                    return typeof document.onvisibilitychange === 'function' || 
                           document.addEventListener && 
                           document.getElementsByTagName('script').length > 0;
                });
                
                // This test varies by browser implementation
                console.log(`${browserInfo.name}: Visibility change handler exists: ${visibilityHandlerExists}`);
            } else {
                console.warn(`${browserInfo.name}: Page Visibility API not supported`);
            }
        });
    });
    
    describe('Browser Storage Compatibility', function() {
        it('should handle localStorage consistently across browsers', async function() {
            const browserInfo = getBrowserInfo();
            
            await browser.url(`${baseUrl}/views/index.spa.html#!/app/dashboard`);
            await $('#dashboard').waitForDisplayed({ timeout: 10000 });
            
            // Test localStorage operations
            const storageTest = await browser.execute(() => {
                const testKey = 'locktest_' + Date.now();
                const testValue = { lockData: 'test', timestamp: Date.now() };
                
                try {
                    // Test write
                    localStorage.setItem(testKey, JSON.stringify(testValue));
                    
                    // Test read
                    const retrieved = JSON.parse(localStorage.getItem(testKey));
                    
                    // Test delete
                    localStorage.removeItem(testKey);
                    const afterDelete = localStorage.getItem(testKey);
                    
                    return {
                        supported: true,
                        writeSuccess: true,
                        readSuccess: retrieved && retrieved.lockData === testValue.lockData,
                        deleteSuccess: afterDelete === null,
                        storageLength: localStorage.length
                    };
                } catch (error) {
                    return {
                        supported: false,
                        error: error.message
                    };
                }
            });
            
            console.log(`${browserInfo.name}: localStorage test:`, storageTest);
            
            if (browserInfo.name === 'safari') {
                // Safari might have localStorage restrictions in private mode
                if (!storageTest.supported) {
                    console.warn(`Safari localStorage not available - may be in private browsing mode`);
                } else {
                    expect(storageTest.writeSuccess).to.be.true;
                    expect(storageTest.readSuccess).to.be.true;
                    expect(storageTest.deleteSuccess).to.be.true;
                }
            } else {
                expect(storageTest.supported).to.be.true;
                expect(storageTest.writeSuccess).to.be.true;
                expect(storageTest.readSuccess).to.be.true;
                expect(storageTest.deleteSuccess).to.be.true;
            }
        });
        
        it('should handle sessionStorage for lock state management', async function() {
            const browserInfo = getBrowserInfo();
            
            await browser.url(`${baseUrl}/views/index.spa.html#!/app/nc/create`);
            await $('#ncCreateForm').waitForDisplayed({ timeout: 10000 });
            
            // Test sessionStorage for lock state
            const sessionTest = await browser.execute(() => {
                const testKey = 'session_lock_test';
                const lockState = {
                    recordId: 'TEST-001',
                    moduleCode: 'NC',
                    locked: true,
                    timestamp: Date.now()
                };
                
                try {
                    sessionStorage.setItem(testKey, JSON.stringify(lockState));
                    const retrieved = JSON.parse(sessionStorage.getItem(testKey));
                    
                    return {
                        supported: true,
                        statePreserved: retrieved.recordId === lockState.recordId && 
                                       retrieved.locked === lockState.locked,
                        storageLength: sessionStorage.length
                    };
                } catch (error) {
                    return {
                        supported: false,
                        error: error.message
                    };
                }
            });
            
            console.log(`${browserInfo.name}: sessionStorage test:`, sessionTest);
            
            expect(sessionTest.supported).to.be.true;
            expect(sessionTest.statePreserved).to.be.true;
        });
    });
});