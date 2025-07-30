/**
 * Client-side lock management JavaScript library
 * Provides record locking functionality to prevent concurrent user overwrites
 * Integrates with server-side lock management and WebSocket notifications
 * 
 * @author Agent 3 - Server-Side Lock Management Implementation
 * @version 10.19
 * @issue 2224393
 */

class TipLockManager {
    constructor(options = {}) {
        this.baseUrl = options.baseUrl || '/api/locks';
        this.websocketUrl = options.websocketUrl || '/ws/locks';
        this.businessUnit = options.businessUnit || 'PRD';
        this.heartbeatInterval = options.heartbeatInterval || 300000; // 5 minutes
        this.maxRetryAttempts = options.maxRetryAttempts || 3;
        this.retryDelay = options.retryDelay || 2000; // 2 seconds
        
        this.activeLocks = new Map();
        this.heartbeatTimers = new Map();
        this.eventListeners = new Map();
        this.websocket = null;
        this.reconnectAttempts = 0;
        this.maxReconnectAttempts = 5;
        
        this.init();
    }
    
    init() {
        console.log('Initializing TIP Lock Manager');
        this.setupWebSocket();
        this.setupBeforeUnloadHandler();
        this.setupVisibilityChangeHandler();
    }
    
    /**
     * Acquire a lock on a record
     */
    async acquireLock(moduleCode, recordSn, options = {}) {
        console.log(`Attempting to acquire lock: ${moduleCode}:${recordSn}`);
        
        const request = {
            moduleCode,
            recordSn,
            businessUnit: options.businessUnit || this.businessUnit,
            loginId: options.loginId,
            timeoutMinutes: options.timeoutMinutes || 30,
            lockType: options.lockType || 'EXCLUSIVE',
            forceAcquire: options.forceAcquire || false,
            reason: options.reason
        };
        
        try {
            const response = await this.makeRequest('POST', '/acquire', request);
            
            if (response.success) {
                this.handleLockAcquired(response);
                return response;
            } else {
                return this.handleLockConflict(moduleCode, recordSn, response, options);
            }
            
        } catch (error) {
            console.error('Error acquiring lock:', error);
            throw new Error(`Failed to acquire lock: ${error.message}`);
        }
    }
    
    /**
     * Release a lock on a record
     */
    async releaseLock(moduleCode, recordSn, businessUnit = null) {
        console.log(`Releasing lock: ${moduleCode}:${recordSn}`);
        
        const lockKey = `${moduleCode}:${recordSn}:${businessUnit || this.businessUnit}`;
        
        try {
            const params = new URLSearchParams({
                moduleCode,
                recordSn: recordSn.toString(),
                businessUnit: businessUnit || this.businessUnit
            });
            
            const response = await this.makeRequest('POST', `/release?${params}`);
            
            if (response.success) {
                this.handleLockReleased(lockKey);
            }
            
            return response;
            
        } catch (error) {
            console.error('Error releasing lock:', error);
            throw new Error(`Failed to release lock: ${error.message}`);
        }
    }
    
    /**
     * Check lock status for a record
     */
    async checkLockStatus(moduleCode, recordSn, businessUnit = null) {
        try {
            const params = new URLSearchParams({
                moduleCode,
                recordSn: recordSn.toString(),
                businessUnit: businessUnit || this.businessUnit
            });
            
            const response = await this.makeRequest('GET', `/status?${params}`);
            return response;
            
        } catch (error) {
            console.error('Error checking lock status:', error);
            throw new Error(`Failed to check lock status: ${error.message}`);
        }
    }
    
    /**
     * Update heartbeat for a lock
     */
    async updateHeartbeat(moduleCode, recordSn, businessUnit = null) {
        try {
            const params = new URLSearchParams({
                moduleCode,
                recordSn: recordSn.toString(),
                businessUnit: businessUnit || this.businessUnit
            });
            
            const response = await this.makeRequest('POST', `/heartbeat?${params}`);
            
            if (response.success) {
                console.debug(`Heartbeat updated for lock: ${moduleCode}:${recordSn}`);
                this.emit('heartbeat-updated', { moduleCode, recordSn, response });
            }
            
            return response;
            
        } catch (error) {
            console.error('Error updating heartbeat:', error);
            // Don't throw error for heartbeat failures to avoid disrupting user workflow
            return { success: false, message: error.message };
        }
    }
    
    /**
     * Get all locks for current user
     */
    async getMyLocks() {
        try {
            const params = new URLSearchParams({
                businessUnit: this.businessUnit
            });
            
            const response = await this.makeRequest('GET', `/my-locks?${params}`);
            return response;
            
        } catch (error) {
            console.error('Error getting my locks:', error);
            throw new Error(`Failed to get locks: ${error.message}`);
        }
    }
    
    /**
     * Release all locks for current user
     */
    async releaseAllLocks(reason = 'User requested release all') {
        console.log('Releasing all locks');
        
        try {
            const params = new URLSearchParams({
                businessUnit: this.businessUnit,
                reason
            });
            
            const response = await this.makeRequest('POST', `/release-all?${params}`);
            
            if (response.success) {
                // Clear all local lock tracking
                this.activeLocks.clear();
                this.heartbeatTimers.forEach(timer => clearInterval(timer));
                this.heartbeatTimers.clear();
                
                this.emit('all-locks-released', response);
            }
            
            return response;
            
        } catch (error) {
            console.error('Error releasing all locks:', error);
            throw new Error(`Failed to release all locks: ${error.message}`);
        }
    }
    
    /**
     * Handle lock conflicts with user interaction
     */
    async handleLockConflict(moduleCode, recordSn, lockResponse, options = {}) {
        console.warn('Lock conflict detected:', lockResponse);
        
        this.emit('lock-conflict', {
            moduleCode,
            recordSn,
            lockResponse,
            conflict: {
                owner: lockResponse.lockOwner,
                timestamp: lockResponse.lockTimestamp,
                remainingMinutes: lockResponse.getRemainingTimeMinutes?.() || 0,
                canForceRelease: lockResponse.canForceRelease
            }
        });
        
        // If auto-conflict resolution is disabled, return the conflict response
        if (options.noAutoResolve) {
            return lockResponse;
        }
        
        // Show conflict resolution dialog
        const resolution = await this.showConflictDialog(moduleCode, recordSn, lockResponse);
        
        if (resolution === 'force' && lockResponse.canForceRelease) {
            // Retry with force acquire
            const forceOptions = { ...options, forceAcquire: true, reason: 'User requested force acquisition' };
            return this.acquireLock(moduleCode, recordSn, forceOptions);
        } else if (resolution === 'wait') {
            // Wait and retry
            await this.delay(this.retryDelay);
            return this.acquireLock(moduleCode, recordSn, options);
        }
        
        // User cancelled or chose to wait
        return lockResponse;
    }
    
    /**
     * Show conflict resolution dialog
     */
    async showConflictDialog(moduleCode, recordSn, lockResponse) {
        return new Promise((resolve) => {
            const owner = lockResponse.lockOwner;
            const lockTime = new Date(lockResponse.lockTimestamp).toLocaleString();
            const remaining = Math.max(0, lockResponse.getRemainingTimeMinutes?.() || 0);
            
            const message = `Record ${moduleCode}:${recordSn} is currently locked by user "${owner}" since ${lockTime}.\n` +
                          `Lock expires in approximately ${remaining} minutes.\n\n` +
                          `What would you like to do?`;
            
            const options = ['Wait and Retry', 'Cancel'];
            if (lockResponse.canForceRelease) {
                options.unshift('Force Acquire');
            }
            
            // Use custom dialog or browser confirm for now
            // In production, this should be replaced with a proper UI dialog
            if (lockResponse.canForceRelease) {
                const userChoice = confirm(message + '\n\nClick OK to force acquire, or Cancel to wait.');
                resolve(userChoice ? 'force' : 'wait');
            } else {
                const userChoice = confirm(message + '\n\nClick OK to wait and retry, or Cancel to abort.');
                resolve(userChoice ? 'wait' : 'cancel');
            }
        });
    }
    
    /**
     * Set up WebSocket connection for real-time notifications
     */
    setupWebSocket() {
        if (!window.WebSocket) {
            console.warn('WebSocket not supported, real-time lock notifications disabled');
            return;
        }
        
        try {
            this.websocket = new WebSocket(this.websocketUrl);
            
            this.websocket.onopen = () => {
                console.log('Lock management WebSocket connected');
                this.reconnectAttempts = 0;
                this.emit('websocket-connected');
            };
            
            this.websocket.onmessage = (event) => {
                try {
                    const message = JSON.parse(event.data);
                    this.handleWebSocketMessage(message);
                } catch (error) {
                    console.error('Error parsing WebSocket message:', error);
                }
            };
            
            this.websocket.onclose = (event) => {
                console.log('Lock management WebSocket disconnected:', event.reason);
                this.emit('websocket-disconnected', event);
                this.attemptReconnect();
            };
            
            this.websocket.onerror = (error) => {
                console.error('WebSocket error:', error);
                this.emit('websocket-error', error);
            };
            
        } catch (error) {
            console.error('Failed to create WebSocket connection:', error);
        }
    }
    
    /**
     * Handle WebSocket messages
     */
    handleWebSocketMessage(message) {
        console.debug('WebSocket message received:', message.type);
        
        switch (message.type) {
            case 'CONNECTION_ESTABLISHED':
                console.log('WebSocket connection confirmed');
                break;
                
            case 'LOCK_ACQUIRED':
                this.emit('remote-lock-acquired', message.data);
                break;
                
            case 'LOCK_RELEASED':
                this.emit('remote-lock-released', message.data);
                break;
                
            case 'LOCK_CONFLICT':
                this.emit('lock-conflict-notification', message.data);
                break;
                
            case 'LOCK_EXPIRING_SOON':
                this.handleLockExpiringSoon(message.data);
                break;
                
            case 'ERROR':
                console.error('WebSocket error message:', message.message);
                break;
                
            default:
                console.debug('Unknown WebSocket message type:', message.type);
        }
    }
    
    /**
     * Handle lock expiring soon notification
     */
    handleLockExpiringSoon(data) {
        const lockKey = data.lockKey;
        const minutesRemaining = data.minutesRemaining;
        
        console.warn(`Lock ${lockKey} expires in ${minutesRemaining} minutes`);
        
        this.emit('lock-expiring-soon', data);
        
        // Show warning to user
        if (minutesRemaining <= 5) {
            this.showExpirationWarning(lockKey, minutesRemaining);
        }
    }
    
    /**
     * Show lock expiration warning
     */
    showExpirationWarning(lockKey, minutesRemaining) {
        const message = `Your lock on ${lockKey} will expire in ${minutesRemaining} minutes. ` +
                       `Please save your work or extend the lock.`;
        
        // In production, replace with proper notification system
        if (confirm(message + '\n\nClick OK to extend the lock.')) {
            const [moduleCode, recordSn] = lockKey.split(':');
            this.updateHeartbeat(moduleCode, parseInt(recordSn));
        }
    }
    
    /**
     * Handle successful lock acquisition
     */
    handleLockAcquired(response) {
        const lockKey = response.lockKey;
        
        this.activeLocks.set(lockKey, {
            lockPk: response.lockPk,
            lockKey: lockKey,
            owner: response.currentUser,
            timestamp: response.lockTimestamp,
            timeoutMinutes: response.timeoutMinutes
        });
        
        this.startHeartbeat(lockKey);
        this.emit('lock-acquired', response);
        
        console.log(`Lock acquired successfully: ${lockKey}`);
    }
    
    /**
     * Handle successful lock release
     */
    handleLockReleased(lockKey) {
        this.activeLocks.delete(lockKey);
        this.stopHeartbeat(lockKey);
        this.emit('lock-released', { lockKey });
        
        console.log(`Lock released successfully: ${lockKey}`);
    }
    
    /**
     * Start heartbeat for a lock
     */
    startHeartbeat(lockKey) {
        this.stopHeartbeat(lockKey); // Clear any existing timer
        
        const timer = setInterval(async () => {
            const [moduleCode, recordSn] = lockKey.split(':');
            await this.updateHeartbeat(moduleCode, parseInt(recordSn));
        }, this.heartbeatInterval);
        
        this.heartbeatTimers.set(lockKey, timer);
        console.debug(`Started heartbeat for lock: ${lockKey}`);
    }
    
    /**
     * Stop heartbeat for a lock
     */
    stopHeartbeat(lockKey) {
        const timer = this.heartbeatTimers.get(lockKey);
        if (timer) {
            clearInterval(timer);
            this.heartbeatTimers.delete(lockKey);
            console.debug(`Stopped heartbeat for lock: ${lockKey}`);
        }
    }
    
    /**
     * Set up page unload handler to release locks
     */
    setupBeforeUnloadHandler() {
        window.addEventListener('beforeunload', () => {
            if (this.activeLocks.size > 0) {
                // Use synchronous request for page unload
                navigator.sendBeacon('/api/locks/release-all', 
                    new URLSearchParams({ businessUnit: this.businessUnit, reason: 'Page unload' }));
            }
        });
    }
    
    /**
     * Set up visibility change handler for tab switching
     */
    setupVisibilityChangeHandler() {
        document.addEventListener('visibilitychange', () => {
            if (document.visibilityState === 'visible') {
                // Tab became visible, reconnect WebSocket if needed
                if (!this.websocket || this.websocket.readyState !== WebSocket.OPEN) {
                    this.setupWebSocket();
                }
            }
        });
    }
    
    /**
     * Attempt to reconnect WebSocket
     */
    attemptReconnect() {
        if (this.reconnectAttempts >= this.maxReconnectAttempts) {
            console.error('Max WebSocket reconnection attempts reached');
            return;
        }
        
        this.reconnectAttempts++;
        const delay = Math.min(1000 * Math.pow(2, this.reconnectAttempts), 30000); // Exponential backoff, max 30s
        
        console.log(`Attempting WebSocket reconnection in ${delay}ms (attempt ${this.reconnectAttempts})`);
        
        setTimeout(() => {
            this.setupWebSocket();
        }, delay);
    }
    
    /**
     * Make HTTP request to lock management API
     */
    async makeRequest(method, endpoint, data = null) {
        const url = this.baseUrl + endpoint;
        const options = {
            method,
            headers: {
                'Content-Type': 'application/json',
            },
            credentials: 'same-origin' // Include session cookies
        };
        
        if (data && method !== 'GET') {
            options.body = JSON.stringify(data);
        }
        
        const response = await fetch(url, options);
        
        if (!response.ok) {
            throw new Error(`HTTP ${response.status}: ${response.statusText}`);
        }
        
        return await response.json();
    }
    
    /**
     * Event emitter functionality
     */
    on(event, callback) {
        if (!this.eventListeners.has(event)) {
            this.eventListeners.set(event, []);
        }
        this.eventListeners.get(event).push(callback);
    }
    
    off(event, callback) {
        const listeners = this.eventListeners.get(event);
        if (listeners) {
            const index = listeners.indexOf(callback);
            if (index > -1) {
                listeners.splice(index, 1);
            }
        }
    }
    
    emit(event, data) {
        const listeners = this.eventListeners.get(event);
        if (listeners) {
            listeners.forEach(callback => {
                try {
                    callback(data);
                } catch (error) {
                    console.error(`Error in event listener for ${event}:`, error);
                }
            });
        }
    }
    
    /**
     * Utility delay function
     */
    delay(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }
    
    /**
     * Clean up resources
     */
    destroy() {
        console.log('Destroying TIP Lock Manager');
        
        // Release all locks
        this.releaseAllLocks('Component destroyed');
        
        // Close WebSocket
        if (this.websocket) {
            this.websocket.close();
        }
        
        // Clear all timers
        this.heartbeatTimers.forEach(timer => clearInterval(timer));
        this.heartbeatTimers.clear();
        
        // Clear event listeners
        this.eventListeners.clear();
    }
}

// Global instance for easy access
window.TipLockManager = TipLockManager;

// Auto-initialize if jQuery is available (for backward compatibility)
if (typeof $ !== 'undefined') {
    $(document).ready(() => {
        if (!window.tipLockManager) {
            window.tipLockManager = new TipLockManager();
        }
    });
}

// Export for module systems
if (typeof module !== 'undefined' && module.exports) {
    module.exports = TipLockManager;
}