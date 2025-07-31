/**
 * End-to-End tests for complete user locking workflows
 * Tests real user scenarios from UI interaction to database persistence
 */

const { expect } = require('chai');
const { Builder, By, until, Key } = require('selenium-webdriver');
const chrome = require('selenium-webdriver/chrome');

describe('User Locking Workflows - E2E Tests', function() {
    let driver;
    const baseUrl = process.env.BASE_URL || 'http://localhost:8080/TipQAWeb';
    
    before(async function() {
        this.timeout(30000);
        
        // Setup Chrome driver with options
        const chromeOptions = new chrome.Options();
        chromeOptions.addArguments('--headless'); // Run in headless mode for CI
        chromeOptions.addArguments('--no-sandbox');
        chromeOptions.addArguments('--disable-dev-shm-usage');
        chromeOptions.addArguments('--disable-gpu');
        chromeOptions.addArguments('--window-size=1920,1080');
        
        driver = await new Builder()
            .forBrowser('chrome')
            .setChromeOptions(chromeOptions)
            .build();
            
        // Login to the application
        await driver.get(`${baseUrl}/views/index.spa.html#!/login`);
        await driver.wait(until.elementLocated(By.id('username')), 10000);
        
        await driver.findElement(By.id('username')).sendKeys('testuser');
        await driver.findElement(By.id('password')).sendKeys('testpass');
        await driver.findElement(By.id('loginButton')).click();
        
        // Wait for dashboard to load
        await driver.wait(until.elementLocated(By.id('dashboard')), 10000);
    });
    
    after(async function() {
        if (driver) {
            await driver.quit();
        }
    });
    
    describe('NC (Non-Conformance) Record Locking Workflow', function() {
        it('should complete full NC creation and locking workflow', async function() {
            this.timeout(60000);
            
            // Step 1: Navigate to NC creation
            await driver.get(`${baseUrl}/views/index.spa.html#!/app/nc/create`);
            await driver.wait(until.elementLocated(By.id('ncCreateForm')), 10000);
            
            // Step 2: Fill out Identification phase
            await driver.findElement(By.id('partNumber')).sendKeys('TEST-PART-001');
            await driver.findElement(By.id('serialNumber')).sendKeys('SN-001');
            await driver.findElement(By.id('businessUnit')).sendKeys('BU01');
            await driver.findElement(By.id('operation')).sendKeys('FINAL_INSPECTION');
            
            // Step 3: Save to advance to Discrepancy phase
            const saveButton = await driver.findElement(By.id('saveButton'));
            await driver.executeScript('arguments[0].click();', saveButton);
            
            // Wait for save confirmation and record number
            await driver.wait(until.elementLocated(By.id('recordNumber')), 15000);
            const recordNumber = await driver.findElement(By.id('recordNumber')).getText();
            
            console.log(`Created NC Record: ${recordNumber}`);
            
            // Step 4: Verify lock is established
            const lockIndicator = await driver.wait(
                until.elementLocated(By.css('.lock-indicator.locked')), 
                5000
            );
            expect(await lockIndicator.isDisplayed()).to.be.true;
            
            // Step 5: Navigate away and come back to test lock detection
            await driver.get(`${baseUrl}/views/index.spa.html#!/app/dashboard`);
            await driver.wait(until.elementLocated(By.id('dashboard')), 5000);
            
            // Step 6: Navigate back to the NC record
            await driver.get(`${baseUrl}/views/index.spa.html#!/app/nc/edit/${recordNumber}`);
            await driver.wait(until.elementLocated(By.id('ncEditForm')), 10000);
            
            // Step 7: Fill out Discrepancy phase
            await driver.findElement(By.id('defectCode')).sendKeys('DIMENSIONAL');
            await driver.findElement(By.id('defectDescription')).sendKeys('Part dimension out of tolerance');
            await driver.findElement(By.id('dispositionCode')).sendKeys('REWORK');
            
            // Step 8: Save discrepancy information
            await driver.findElement(By.id('saveButton')).click();
            
            // Wait for save confirmation
            await driver.wait(until.elementLocated(By.css('.success-message')), 10000);
            
            // Step 9: Close/Exit the record to release lock
            const exitButton = await driver.findElement(By.id('exitButton'));
            await driver.executeScript('arguments[0].click();', exitButton);
            
            // Step 10: Verify lock is released
            await driver.wait(until.stalenessOf(
                await driver.findElement(By.css('.lock-indicator.locked'))
            ), 10000);
            
            console.log(`Successfully completed NC workflow for record ${recordNumber}`);
        });
        
        it('should handle concurrent user lock conflict scenario', async function() {
            this.timeout(90000);
            
            // Step 1: Create a new NC record
            await driver.get(`${baseUrl}/views/index.spa.html#!/app/nc/create`);
            await driver.wait(until.elementLocated(By.id('ncCreateForm')), 10000);
            
            await driver.findElement(By.id('partNumber')).sendKeys('TEST-CONCURRENT-001');
            await driver.findElement(By.id('serialNumber')).sendKeys('SN-CONCURRENT-001');
            await driver.findElement(By.id('businessUnit')).sendKeys('BU01');
            await driver.findElement(By.id('operation')).sendKeys('RECEIVING');
            
            await driver.findElement(By.id('saveButton')).click();
            await driver.wait(until.elementLocated(By.id('recordNumber')), 15000);
            const recordNumber = await driver.findElement(By.id('recordNumber')).getText();
            
            // Step 2: Open the record (establishes lock)
            await driver.get(`${baseUrl}/views/index.spa.html#!/app/nc/edit/${recordNumber}`);
            await driver.wait(until.elementLocated(By.id('ncEditForm')), 10000);
            
            // Step 3: Simulate another user trying to access the same record
            // (In a real test, this would be a second browser/session)
            // For this test, we'll simulate the lock conflict by checking the UI state
            
            // Step 4: Try to navigate to the same record in a new tab/window
            await driver.executeScript('window.open(arguments[0]);', 
                `${baseUrl}/views/index.spa.html#!/app/nc/edit/${recordNumber}`);
            
            const windows = await driver.getAllWindowHandles();
            await driver.switchTo().window(windows[1]);
            
            // Step 5: Wait for lock conflict message
            await driver.wait(until.elementLocated(By.css('.lock-conflict-dialog')), 15000);
            const lockMessage = await driver.findElement(By.css('.lock-conflict-message')).getText();
            
            expect(lockMessage).to.include('locked by another user');
            expect(lockMessage).to.include('testuser');
            
            // Step 6: Verify record is read-only or shows appropriate warning
            const readOnlyIndicator = await driver.findElement(By.css('.read-only-mode'));
            expect(await readOnlyIndicator.isDisplayed()).to.be.true;
            
            // Step 7: Close the second window
            await driver.close();
            await driver.switchTo().window(windows[0]);
            
            // Step 8: Release the lock in the original window
            await driver.findElement(By.id('exitButton')).click();
            
            console.log(`Successfully tested concurrent access for record ${recordNumber}`);
        });
        
        it('should handle session timeout and lock cleanup', async function() {
            this.timeout(120000);
            
            // Step 1: Create and lock a record
            await driver.get(`${baseUrl}/views/index.spa.html#!/app/nc/create`);
            await driver.wait(until.elementLocated(By.id('ncCreateForm')), 10000);
            
            await driver.findElement(By.id('partNumber')).sendKeys('TEST-SESSION-001');
            await driver.findElement(By.id('serialNumber')).sendKeys('SN-SESSION-001');
            await driver.findElement(By.id('businessUnit')).sendKeys('BU01');
            
            await driver.findElement(By.id('saveButton')).click();
            await driver.wait(until.elementLocated(By.id('recordNumber')), 15000);
            const recordNumber = await driver.findElement(By.id('recordNumber')).getText();
            
            // Step 2: Verify lock is active
            const lockIndicator = await driver.wait(
                until.elementLocated(By.css('.lock-indicator.locked')), 
                5000
            );
            expect(await lockIndicator.isDisplayed()).to.be.true;
            
            // Step 3: Simulate session timeout by clearing cookies/localStorage
            await driver.executeScript('localStorage.clear(); sessionStorage.clear();');
            await driver.manage().deleteAllCookies();
            
            // Step 4: Navigate away (simulates session timeout)
            await driver.get('about:blank');
            
            // Step 5: Wait for session timeout period (simulated - in real test this would be actual timeout)
            await new Promise(resolve => setTimeout(resolve, 5000));
            
            // Step 6: Login again as different user
            await driver.get(`${baseUrl}/views/index.spa.html#!/login`);
            await driver.wait(until.elementLocated(By.id('username')), 10000);
            
            await driver.findElement(By.id('username')).sendKeys('testuser2');
            await driver.findElement(By.id('password')).sendKeys('testpass2');
            await driver.findElement(By.id('loginButton')).click();
            
            await driver.wait(until.elementLocated(By.id('dashboard')), 10000);
            
            // Step 7: Try to access the previously locked record
            await driver.get(`${baseUrl}/views/index.spa.html#!/app/nc/edit/${recordNumber}`);
            await driver.wait(until.elementLocated(By.id('ncEditForm')), 10000);
            
            // Step 8: Verify that the record is accessible (lock was cleaned up)
            const editableField = await driver.findElement(By.id('defectCode'));
            expect(await editableField.isEnabled()).to.be.true;
            
            // Step 9: Verify no lock conflict message appears
            const lockConflictElements = await driver.findElements(By.css('.lock-conflict-dialog'));
            expect(lockConflictElements).to.have.length(0);
            
            console.log(`Successfully tested session timeout cleanup for record ${recordNumber}`);
        });
    });
    
    describe('CA (Corrective Action) Record Locking Workflow', function() {
        it('should complete CA record workflow with proper locking', async function() {
            this.timeout(60000);
            
            // Step 1: Navigate to CA creation
            await driver.get(`${baseUrl}/views/index.spa.html#!/app/ca/create`);
            await driver.wait(until.elementLocated(By.id('caCreateForm')), 10000);
            
            // Step 2: Fill out initial CA information
            await driver.findElement(By.id('caType')).sendKeys('SUPPLIER_ISSUE');
            await driver.findElement(By.id('priority')).sendKeys('HIGH');
            await driver.findElement(By.id('businessUnit')).sendKeys('BU01');
            await driver.findElement(By.id('description')).sendKeys('Supplier quality issue requiring immediate attention');
            
            // Step 3: Save to create the CA record
            await driver.findElement(By.id('saveButton')).click();
            await driver.wait(until.elementLocated(By.id('recordNumber')), 15000);
            const recordNumber = await driver.findElement(By.id('recordNumber')).getText();
            
            // Step 4: Verify lock is established
            const lockIndicator = await driver.wait(
                until.elementLocated(By.css('.lock-indicator.locked')), 
                5000
            );
            expect(await lockIndicator.isDisplayed()).to.be.true;
            
            // Step 5: Navigate through CA workflow phases
            // Problem Definition phase
            await driver.findElement(By.id('problemStatement')).sendKeys('Material defects in incoming parts');
            await driver.findElement(By.id('rootCauseAnalysis')).sendKeys('Inadequate supplier quality controls');
            
            // Step 6: Move to Corrective Actions phase
            await driver.findElement(By.id('nextPhaseButton')).click();
            await driver.wait(until.elementLocated(By.id('correctiveActionForm')), 10000);
            
            await driver.findElement(By.id('actionDescription')).sendKeys('Implement enhanced incoming inspection');
            await driver.findElement(By.id('responsiblePerson')).sendKeys('Quality Manager');
            await driver.findElement(By.id('dueDate')).sendKeys('12/31/2023');
            
            // Step 7: Save and complete
            await driver.findElement(By.id('saveButton')).click();
            await driver.wait(until.elementLocated(By.css('.success-message')), 10000);
            
            // Step 8: Close the record
            await driver.findElement(By.id('exitButton')).click();
            
            // Step 9: Verify lock is released
            await driver.wait(until.stalenessOf(lockIndicator), 10000);
            
            console.log(`Successfully completed CA workflow for record ${recordNumber}`);
        });
    });
    
    describe('Multi-Module Lock Interaction', function() {
        it('should handle locks across different modules (NC, CA, CH)', async function() {
            this.timeout(120000);
            
            const recordNumbers = {};
            
            // Step 1: Create NC record
            await driver.get(`${baseUrl}/views/index.spa.html#!/app/nc/create`);
            await driver.wait(until.elementLocated(By.id('ncCreateForm')), 10000);
            
            await driver.findElement(By.id('partNumber')).sendKeys('MULTI-MODULE-001');
            await driver.findElement(By.id('serialNumber')).sendKeys('SN-MULTI-001');
            await driver.findElement(By.id('businessUnit')).sendKeys('BU01');
            
            await driver.findElement(By.id('saveButton')).click();
            await driver.wait(until.elementLocated(By.id('recordNumber')), 15000);
            recordNumbers.nc = await driver.findElement(By.id('recordNumber')).getText();
            
            // Step 2: Create CA record (while NC is still locked)
            await driver.executeScript('window.open(arguments[0]);', 
                `${baseUrl}/views/index.spa.html#!/app/ca/create`);
            
            const windows = await driver.getAllWindowHandles();
            await driver.switchTo().window(windows[1]);
            
            await driver.wait(until.elementLocated(By.id('caCreateForm')), 10000);
            await driver.findElement(By.id('caType')).sendKeys('PROCESS_IMPROVEMENT');
            await driver.findElement(By.id('businessUnit')).sendKeys('BU01');
            await driver.findElement(By.id('description')).sendKeys('Related to NC ' + recordNumbers.nc);
            
            await driver.findElement(By.id('saveButton')).click();
            await driver.wait(until.elementLocated(By.id('recordNumber')), 15000);
            recordNumbers.ca = await driver.findElement(By.id('recordNumber')).getText();
            
            // Step 3: Verify both records show as locked
            const caLockIndicator = await driver.wait(
                until.elementLocated(By.css('.lock-indicator.locked')), 
                5000
            );
            expect(await caLockIndicator.isDisplayed()).to.be.true;
            
            // Switch back to NC window
            await driver.switchTo().window(windows[0]);
            const ncLockIndicator = await driver.findElement(By.css('.lock-indicator.locked'));
            expect(await ncLockIndicator.isDisplayed()).to.be.true;
            
            // Step 4: Close CA record first
            await driver.switchTo().window(windows[1]);
            await driver.findElement(By.id('exitButton')).click();
            await driver.close();
            
            // Step 5: Continue working on NC record
            await driver.switchTo().window(windows[0]);
            await driver.findElement(By.id('defectCode')).sendKeys('MATERIAL');
            await driver.findElement(By.id('saveButton')).click();
            
            // Step 6: Close NC record
            await driver.findElement(By.id('exitButton')).click();
            
            console.log(`Successfully tested multi-module locks - NC: ${recordNumbers.nc}, CA: ${recordNumbers.ca}`);
        });
    });
    
    describe('Mobile Device Compatibility', function() {
        it('should handle lock operations on mobile viewport', async function() {
            this.timeout(60000);
            
            // Set mobile viewport
            await driver.manage().window().setRect({ width: 375, height: 667 });
            
            // Step 1: Navigate to mobile-optimized view
            await driver.get(`${baseUrl}/views/mobile.html#!/app/nc/create`);
            await driver.wait(until.elementLocated(By.id('mobileCreateForm')), 10000);
            
            // Step 2: Create record using mobile interface
            await driver.findElement(By.id('partNumber')).sendKeys('MOBILE-TEST-001');
            await driver.findElement(By.id('businessUnit')).sendKeys('BU01');
            
            // Tap save button (mobile interaction)
            const saveButton = await driver.findElement(By.id('saveButton'));
            await driver.executeScript('arguments[0].click();', saveButton);
            
            await driver.wait(until.elementLocated(By.id('recordNumber')), 15000);
            const recordNumber = await driver.findElement(By.id('recordNumber')).getText();
            
            // Step 3: Verify mobile lock indicator
            const mobileLockIndicator = await driver.wait(
                until.elementLocated(By.css('.mobile-lock-indicator')), 
                5000
            );
            expect(await mobileLockIndicator.isDisplayed()).to.be.true;
            
            // Step 4: Test mobile-specific lock conflict handling
            await driver.executeScript('window.open(arguments[0]);', 
                `${baseUrl}/views/mobile.html#!/app/nc/edit/${recordNumber}`);
            
            const windows = await driver.getAllWindowHandles();
            await driver.switchTo().window(windows[1]);
            
            // Wait for mobile lock conflict modal
            await driver.wait(until.elementLocated(By.css('.mobile-lock-modal')), 15000);
            const mobileMessage = await driver.findElement(By.css('.mobile-lock-message')).getText();
            expect(mobileMessage).to.include('locked by another user');
            
            // Close mobile modal
            await driver.findElement(By.css('.mobile-modal-close')).click();
            await driver.close();
            
            // Switch back and close original
            await driver.switchTo().window(windows[0]);
            await driver.findElement(By.id('exitButton')).click();
            
            // Reset viewport
            await driver.manage().window().setRect({ width: 1920, height: 1080 });
            
            console.log(`Successfully tested mobile lock workflow for record ${recordNumber}`);
        });
    });
    
    describe('Error Recovery and Edge Cases', function() {
        it('should recover from network interruption during lock operations', async function() {
            this.timeout(90000);
            
            // Step 1: Create a record
            await driver.get(`${baseUrl}/views/index.spa.html#!/app/nc/create`);
            await driver.wait(until.elementLocated(By.id('ncCreateForm')), 10000);
            
            await driver.findElement(By.id('partNumber')).sendKeys('NETWORK-TEST-001');
            await driver.findElement(By.id('businessUnit')).sendKeys('BU01');
            
            await driver.findElement(By.id('saveButton')).click();
            await driver.wait(until.elementLocated(By.id('recordNumber')), 15000);
            const recordNumber = await driver.findElement(By.id('recordNumber')).getText();
            
            // Step 2: Simulate network interruption
            await driver.executeScript(`
                // Mock network failure
                const originalFetch = window.fetch;
                window.fetch = function() {
                    return Promise.reject(new Error('Network error'));
                };
                
                // Restore after 5 seconds
                setTimeout(() => {
                    window.fetch = originalFetch;
                }, 5000);
            `);
            
            // Step 3: Try to perform an operation that would fail
            await driver.findElement(By.id('defectCode')).sendKeys('NETWORK_TEST');
            await driver.findElement(By.id('saveButton')).click();
            
            // Step 4: Wait for error message
            await driver.wait(until.elementLocated(By.css('.network-error-message')), 10000);
            const errorMessage = await driver.findElement(By.css('.network-error-message')).getText();
            expect(errorMessage).to.include('network error');
            
            // Step 5: Wait for network recovery and retry
            await new Promise(resolve => setTimeout(resolve, 6000));
            
            const retryButton = await driver.findElement(By.id('retryButton'));
            await driver.executeScript('arguments[0].click();', retryButton);
            
            // Step 6: Verify operation succeeds after recovery
            await driver.wait(until.elementLocated(By.css('.success-message')), 15000);
            
            await driver.findElement(By.id('exitButton')).click();
            
            console.log(`Successfully tested network recovery for record ${recordNumber}`);
        });
    });
});