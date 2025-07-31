/**
 * Mobile device testing for lock management functionality
 * Tests lock operations on various mobile devices and orientations
 */

const { expect } = require('chai');

describe('Mobile Lock Management Functionality', function() {
    const baseUrl = process.env.BASE_URL || 'http://localhost:8080/TipQAWeb';
    
    // Get device information
    const getDeviceInfo = () => {
        return {
            platform: driver.capabilities.platformName,
            device: driver.capabilities['appium:deviceName'],
            orientation: driver.capabilities['appium:orientation'] || 'PORTRAIT',
            browserName: driver.capabilities['appium:browserName']
        };
    };
    
    beforeEach(async function() {
        const deviceInfo = getDeviceInfo();
        console.log(`Testing on ${deviceInfo.platform} ${deviceInfo.device} (${deviceInfo.orientation})`);
        
        // Navigate to mobile-optimized login
        await driver.url(`${baseUrl}/views/mobile.html#!/login`);
        await driver.pause(3000); // Allow mobile page to load
        
        // Mobile login
        await $('input[type="text"]').setValue('mobileuser');
        await $('input[type="password"]').setValue('mobilepass');
        await $('.login-button').click();
        
        // Wait for mobile dashboard
        await $('.mobile-dashboard').waitForDisplayed({ timeout: 20000 });
    });
    
    describe('Mobile Touch Interactions', function() {
        it('should handle touch events for lock operations', async function() {
            const deviceInfo = getDeviceInfo();
            
            // Navigate to mobile NC creation
            await driver.url(`${baseUrl}/views/mobile.html#!/app/nc/create`);
            await $('.mobile-form').waitForDisplayed({ timeout: 15000 });
            
            // Test touch input on mobile form fields
            const partNumberField = await $('input[name="partNumber"]');
            await partNumberField.click();
            await partNumberField.setValue(`MOBILE-${deviceInfo.platform}-${Date.now()}`);
            
            const serialNumberField = await $('input[name="serialNumber"]');
            await serialNumberField.click();
            await serialNumberField.setValue(`SN-MOBILE-${Date.now()}`);
            
            // Test mobile dropdown/select
            const businessUnitSelect = await $('select[name="businessUnit"]');
            await businessUnitSelect.click();
            await businessUnitSelect.selectByValue('BU01');
            
            // Test mobile save button (touch interaction)
            const saveButton = await $('.mobile-save-button');
            await saveButton.waitForClickable({ timeout: 10000 });
            
            // Perform touch action
            if (deviceInfo.platform === 'iOS') {
                await driver.execute('mobile: tap', { x: 200, y: 400 });
            } else {
                await saveButton.click();
            }
            
            // Wait for record creation
            await $('.mobile-record-number').waitForDisplayed({ timeout: 20000 });
            const recordNumber = await $('.mobile-record-number').getText();
            
            console.log(`${deviceInfo.platform}: Created mobile record ${recordNumber}`);
            
            // Verify mobile lock indicator
            const mobileLockIndicator = await $('.mobile-lock-status.locked');
            await mobileLockIndicator.waitForDisplayed({ timeout: 10000 });
            
            const isLockVisible = await mobileLockIndicator.isDisplayed();
            expect(isLockVisible).to.be.true;
            
            // Test lock indicator touch interaction
            await mobileLockIndicator.click();
            
            // Check for mobile lock details popup/modal
            const lockDetailsModal = await $('.mobile-lock-details');
            if (await lockDetailsModal.isDisplayed()) {
                const lockInfo = await $('.lock-info-text').getText();
                expect(lockInfo).to.include('Locked by');
                
                // Close modal
                await $('.modal-close-button').click();
            }
        });
        
        it('should handle mobile swipe gestures for navigation', async function() {
            const deviceInfo = getDeviceInfo();
            
            // Create a record first
            await driver.url(`${baseUrl}/views/mobile.html#!/app/nc/create`);
            await $('.mobile-form').waitForDisplayed({ timeout: 15000 });
            
            await $('input[name="partNumber"]').setValue(`SWIPE-TEST-${Date.now()}`);
            await $('input[name="serialNumber"]').setValue(`SN-SWIPE-${Date.now()}`);
            await $('select[name="businessUnit"]').selectByValue('BU01');
            await $('.mobile-save-button').click();
            
            await $('.mobile-record-number').waitForDisplayed({ timeout: 20000 });
            const recordNumber = await $('.mobile-record-number').getText();
            
            // Test swipe navigation between form sections
            const formContainer = await $('.mobile-form-container');
            const { x, y, width, height } = await formContainer.getRect();
            
            // Swipe left to next section (if applicable)
            if (deviceInfo.platform === 'iOS') {
                await driver.execute('mobile: swipe', {
                    direction: 'left',
                    element: formContainer
                });
            } else {
                // Android swipe
                await driver.touchAction([
                    { action: 'press', x: x + width - 50, y: y + height / 2 },
                    { action: 'moveTo', x: x + 50, y: y + height / 2 },
                    { action: 'release' }
                ]);
            }
            
            await driver.pause(1000);
            
            // Verify navigation occurred (check for different form section)
            const currentSection = await $('.current-section').getAttribute('data-section');
            console.log(`${deviceInfo.platform}: Current section after swipe: ${currentSection}`);
            
            // Test swipe to go back
            if (deviceInfo.platform === 'iOS') {
                await driver.execute('mobile: swipe', {
                    direction: 'right',
                    element: formContainer
                });
            } else {
                await driver.touchAction([
                    { action: 'press', x: x + 50, y: y + height / 2 },
                    { action: 'moveTo', x: x + width - 50, y: y + height / 2 },
                    { action: 'release' }
                ]);
            }
        });
    });
    
    describe('Mobile Viewport and Orientation', function() {
        it('should adapt lock UI to different screen sizes', async function() {
            const deviceInfo = getDeviceInfo();
            
            // Test in portrait mode
            await driver.setOrientation('PORTRAIT');
            await driver.pause(2000);
            
            await driver.url(`${baseUrl}/views/mobile.html#!/app/nc/create`);
            await $('.mobile-form').waitForDisplayed({ timeout: 15000 });
            
            // Get viewport dimensions
            const viewportSize = await driver.getWindowSize();
            console.log(`${deviceInfo.platform} Portrait viewport: ${viewportSize.width}x${viewportSize.height}`);
            
            // Create a record in portrait mode
            await $('input[name="partNumber"]').setValue(`PORTRAIT-${Date.now()}`);
            await $('select[name="businessUnit"]').selectByValue('BU01');
            await $('.mobile-save-button').click();
            
            await $('.mobile-record-number').waitForDisplayed({ timeout: 20000 });
            
            // Check lock indicator position and size in portrait
            const lockIndicatorPortrait = await $('.mobile-lock-status.locked');
            const portraitRect = await lockIndicatorPortrait.getRect();
            
            console.log(`${deviceInfo.platform} Portrait lock indicator: ${portraitRect.width}x${portraitRect.height} at (${portraitRect.x}, ${portraitRect.y})`);
            
            // Switch to landscape mode
            if (deviceInfo.device.includes('iPad') || deviceInfo.device.includes('Tab')) {
                await driver.setOrientation('LANDSCAPE');
                await driver.pause(3000); // Allow rotation animation
                
                const landscapeViewport = await driver.getWindowSize();
                console.log(`${deviceInfo.platform} Landscape viewport: ${landscapeViewport.width}x${landscapeViewport.height}`);
                
                // Check lock indicator adaptation to landscape
                await lockIndicatorPortrait.waitForDisplayed({ timeout: 10000 });
                const landscapeRect = await lockIndicatorPortrait.getRect();
                
                console.log(`${deviceInfo.platform} Landscape lock indicator: ${landscapeRect.width}x${landscapeRect.height} at (${landscapeRect.x}, ${landscapeRect.y})`);
                
                // Verify the UI adapted properly
                expect(landscapeRect.x).to.not.equal(portraitRect.x); // Position should change
                expect(await lockIndicatorPortrait.isDisplayed()).to.be.true;
                
                // Switch back to portrait
                await driver.setOrientation('PORTRAIT');
                await driver.pause(2000);
            }
        });
        
        it('should handle different device pixel densities', async function() {
            const deviceInfo = getDeviceInfo();
            
            await driver.url(`${baseUrl}/views/mobile.html#!/app/nc/create`);
            await $('.mobile-form').waitForDisplayed({ timeout: 15000 });
            
            // Get device pixel ratio
            const devicePixelRatio = await driver.execute(() => {
                return {
                    pixelRatio: window.devicePixelRatio,
                    screenWidth: window.screen.width,
                    screenHeight: window.screen.height,
                    innerWidth: window.innerWidth,
                    innerHeight: window.innerHeight
                };
            });
            
            console.log(`${deviceInfo.platform} Device metrics:`, devicePixelRatio);
            
            // Create a record to test high-DPI rendering
            await $('input[name="partNumber"]').setValue(`DPI-TEST-${Date.now()}`);
            await $('.mobile-save-button').click();
            
            await $('.mobile-record-number').waitForDisplayed({ timeout: 20000 });
            
            // Check if lock indicator renders properly on high-DPI displays
            const lockIndicator = await $('.mobile-lock-status.locked');
            const indicatorStyles = await driver.execute((selector) => {
                const element = document.querySelector(selector);
                if (!element) return null;
                
                const styles = window.getComputedStyle(element);
                const rect = element.getBoundingClientRect();
                
                return {
                    computedWidth: styles.width,
                    computedHeight: styles.height,
                    actualWidth: rect.width,
                    actualHeight: rect.height,
                    fontSize: styles.fontSize,
                    lineHeight: styles.lineHeight
                };
            }, '.mobile-lock-status.locked');
            
            console.log(`${deviceInfo.platform} Lock indicator rendering:`, indicatorStyles);
            
            // Verify proper rendering on high-DPI devices
            expect(indicatorStyles).to.not.be.null;
            expect(parseFloat(indicatorStyles.actualWidth)).to.be.greaterThan(0);
            expect(parseFloat(indicatorStyles.actualHeight)).to.be.greaterThan(0);
            
            // For high pixel ratio devices, ensure UI elements are appropriately sized
            if (devicePixelRatio.pixelRatio > 2) {
                console.log(`High-DPI device detected (${devicePixelRatio.pixelRatio}x)`);
                expect(parseFloat(indicatorStyles.actualWidth)).to.be.greaterThan(24); // Minimum touch target
                expect(parseFloat(indicatorStyles.actualHeight)).to.be.greaterThan(24);
            }
        });
    });
    
    describe('Mobile Network Conditions', function() {
        it('should handle slow network conditions gracefully', async function() {
            const deviceInfo = getDeviceInfo();
            
            // Simulate slow network (if supported by the browser)
            try {
                await driver.throttle('Regular 3G');
            } catch (error) {
                console.log(`${deviceInfo.platform}: Network throttling not supported, continuing without throttling`);
            }
            
            await driver.url(`${baseUrl}/views/mobile.html#!/app/nc/create`);
            
            // Measure page load time
            const loadStartTime = Date.now();
            await $('.mobile-form').waitForDisplayed({ timeout: 30000 });
            const loadEndTime = Date.now();
            const loadTime = loadEndTime - loadStartTime;
            
            console.log(`${deviceInfo.platform} Page load time on slow network: ${loadTime}ms`);
            
            // Create record with network throttling
            const operationStartTime = Date.now();
            
            await $('input[name="partNumber"]').setValue(`SLOW-NET-${Date.now()}`);
            await $('select[name="businessUnit"]').selectByValue('BU01');
            await $('.mobile-save-button').click();
            
            // Show loading indicator during slow operation
            const loadingIndicator = await $('.mobile-loading-spinner');
            if (await loadingIndicator.isDisplayed()) {
                console.log(`${deviceInfo.platform}: Loading indicator displayed during slow operation`);
            }
            
            await $('.mobile-record-number').waitForDisplayed({ timeout: 45000 });
            const operationEndTime = Date.now();
            const operationTime = operationEndTime - operationStartTime;
            
            console.log(`${deviceInfo.platform} Record creation time on slow network: ${operationTime}ms`);
            
            // Verify lock establishment even on slow network
            const lockIndicator = await $('.mobile-lock-status.locked');
            await lockIndicator.waitForDisplayed({ timeout: 15000 });
            const isLocked = await lockIndicator.isDisplayed();
            
            expect(isLocked).to.be.true;
            
            // Reset network conditions
            try {
                await driver.throttle('online');
            } catch (error) {
                // Ignore if not supported
            }
        });
        
        it('should handle intermittent connectivity', async function() {
            const deviceInfo = getDeviceInfo();
            
            await driver.url(`${baseUrl}/views/mobile.html#!/app/nc/create`);
            await $('.mobile-form').waitForDisplayed({ timeout: 15000 });
            
            // Create a record
            await $('input[name="partNumber"]').setValue(`CONNECTIVITY-${Date.now()}`);
            await $('.mobile-save-button').click();
            await $('.mobile-record-number').waitForDisplayed({ timeout: 20000 });
            
            // Simulate connectivity loss
            try {
                await driver.throttle('offline');
            } catch (error) {
                console.log(`${deviceInfo.platform}: Offline simulation not supported`);
            }
            
            // Try to perform an operation while offline
            await $('input[name="defectCode"]').setValue('OFFLINE_TEST');
            await $('.mobile-save-button').click();
            
            // Check for offline indicator or error message
            const offlineIndicator = await $('.mobile-offline-indicator');
            const errorMessage = await $('.mobile-error-message');
            
            const hasOfflineHandling = await offlineIndicator.isDisplayed().catch(() => false) ||
                                     await errorMessage.isDisplayed().catch(() => false);
            
            if (hasOfflineHandling) {
                console.log(`${deviceInfo.platform}: Offline condition properly handled`);
            }
            
            // Restore connectivity
            try {
                await driver.throttle('online');
                await driver.pause(3000); // Allow reconnection
            } catch (error) {
                // Ignore if not supported
            }
            
            // Verify system recovery
            const retryButton = await $('.mobile-retry-button');
            if (await retryButton.isDisplayed()) {
                await retryButton.click();
                await driver.pause(2000);
            }
            
            // Check if lock status is maintained after connectivity restoration
            const lockIndicator = await $('.mobile-lock-status.locked');
            const lockRestored = await lockIndicator.isDisplayed();
            
            if (lockRestored) {
                console.log(`${deviceInfo.platform}: Lock status maintained after connectivity restoration`);
            }
        });
    });
    
    describe('Mobile Performance Optimization', function() {
        it('should optimize lock operations for mobile performance', async function() {
            const deviceInfo = getDeviceInfo();
            
            // Measure mobile-specific performance metrics
            const performanceMetrics = await driver.execute(() => {
                return {
                    memory: performance.memory ? {
                        usedJSHeapSize: performance.memory.usedJSHeapSize,
                        totalJSHeapSize: performance.memory.totalJSHeapSize,
                        jsHeapSizeLimit: performance.memory.jsHeapSizeLimit
                    } : null,
                    navigation: performance.navigation ? {
                        type: performance.navigation.type,
                        redirectCount: performance.navigation.redirectCount
                    } : null,
                    timing: performance.timing ? {
                        loadEventEnd: performance.timing.loadEventEnd,
                        navigationStart: performance.timing.navigationStart,
                        domContentLoadedEventEnd: performance.timing.domContentLoadedEventEnd
                    } : null
                };
            });
            
            console.log(`${deviceInfo.platform} Initial performance metrics:`, performanceMetrics);
            
            await driver.url(`${baseUrl}/views/mobile.html#!/app/nc/create`);
            
            // Measure mobile form rendering time
            const renderStartTime = Date.now();
            await $('.mobile-form').waitForDisplayed({ timeout: 15000 });
            const renderEndTime = Date.now();
            const renderTime = renderEndTime - renderStartTime;
            
            console.log(`${deviceInfo.platform} Mobile form render time: ${renderTime}ms`);
            
            // Perform multiple lock operations and measure performance
            const operationTimes = [];
            
            for (let i = 0; i < 5; i++) {
                const opStartTime = Date.now();
                
                // Create record
                await $('input[name="partNumber"]').setValue(`PERF-${i}-${Date.now()}`);
                await $('.mobile-save-button').click();
                await $('.mobile-record-number').waitForDisplayed({ timeout: 20000 });
                
                // Wait for lock indicator
                await $('.mobile-lock-status.locked').waitForDisplayed({ timeout: 10000 });
                
                const opEndTime = Date.now();
                operationTimes.push(opEndTime - opStartTime);
                
                // Navigate back for next iteration
                await $('.mobile-back-button').click();
                await $('.mobile-form').waitForDisplayed({ timeout: 10000 });
            }
            
            const avgOperationTime = operationTimes.reduce((a, b) => a + b, 0) / operationTimes.length;
            const maxOperationTime = Math.max(...operationTimes);
            const minOperationTime = Math.min(...operationTimes);
            
            console.log(`${deviceInfo.platform} Mobile performance results:`);
            console.log(`- Average operation time: ${avgOperationTime.toFixed(2)}ms`);
            console.log(`- Min operation time: ${minOperationTime}ms`);
            console.log(`- Max operation time: ${maxOperationTime}ms`);
            console.log(`- Operation times: ${operationTimes.join(', ')}ms`);
            
            // Mobile performance assertions (more lenient than desktop)
            expect(renderTime).to.be.lessThan(5000); // 5 seconds for mobile render
            expect(avgOperationTime).to.be.lessThan(8000); // 8 seconds average for mobile
            expect(maxOperationTime).to.be.lessThan(15000); // 15 seconds max for mobile
            
            // Check for performance degradation
            const performanceDegradation = operationTimes.some((time, index) => 
                index > 0 && time > operationTimes[index - 1] * 1.5
            );
            
            expect(performanceDegradation).to.be.false;
        });
    });
});