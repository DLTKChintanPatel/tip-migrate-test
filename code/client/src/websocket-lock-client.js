/**
 * WebSocket Lock Client Library
 * Provides client-side WebSocket connectivity for record locking
 */

class WebSocketLockClient {
    constructor(options = {}) {
        this.options = {
            url: options.url || '/TipQAWeb/connect',
            debug: options.debug || false,
            reconnectInterval: options.reconnectInterval || 5000,
            maxReconnectAttempts: options.maxReconnectAttempts || 10,
            heartbeatInterval: options.heartbeatInterval || 30000,
            ...options
        };
        
        this.stompClient = null;
        this.connected = false;
        this.reconnectAttempts = 0;
        this.subscriptions = new Map();
        this.heartbeatTimer = null;
        
        this.callbacks = {
            onConnect: options.onConnect || (() => {}),
            onDisconnect: options.onDisconnect || (() => {}),
            onError: options.onError || ((error) => console.error('WebSocket error:', error)),
            onLockNotification: options.onLockNotification || ((notification) => console.log('Lock notification:', notification))
        };
        
        this.log('WebSocket Lock Client initialized');
    }
    
    connect() {
        if (this.connected) {
            this.log('Already connected');
            return Promise.resolve();
        }
        
        return new Promise((resolve, reject) => {
            try {
                const socket = new SockJS(this.options.url);
                this.stompClient = Stomp.over(socket);
                
                if (!this.options.debug) {
                    this.stompClient.debug = null;
                }
                
                this.stompClient.connect(
                    {}, // headers
                    (frame) => {
                        this.log('Connected: ' + frame);
                        this.connected = true;
                        this.reconnectAttempts = 0;
                        
                        this.startHeartbeat();
                        this.subscribeToGeneral();
                        
                        this.callbacks.onConnect(frame);
                        resolve(frame);
                    },
                    (error) => {
                        this.log('Connection error: ' + error);
                        this.connected = false;
                        this.callbacks.onError(error);
                        
                        if (this.reconnectAttempts < this.options.maxReconnectAttempts) {
                            this.scheduleReconnect();
                        }
                        
                        reject(error);
                    }
                );
                
            } catch (error) {
                this.log('Failed to create connection: ' + error);
                reject(error);
            }
        });
    }
    
    disconnect() {
        if (this.stompClient && this.connected) {
            this.stopHeartbeat();
            this.subscriptions.clear();
            this.stompClient.disconnect(() => {
                this.log('Disconnected');
                this.connected = false;
                this.callbacks.onDisconnect();
            });
        }
    }
    
    acquireLock(moduleCode, lockSN, businessUnit) {
        if (!this.connected) {
            return Promise.reject(new Error('Not connected to WebSocket server'));
        }
        
        return new Promise((resolve, reject) => {
            const request = {
                moduleCode: moduleCode,
                lockSN: lockSN,
                businessUnit: businessUnit,
                timestamp: new Date().toISOString()
            };
            
            // Subscribe to response
            const subscription = this.stompClient.subscribe('/topics/lock.response', (message) => {
                try {
                    const response = JSON.parse(message.body);
                    if (response.moduleCode === moduleCode && 
                        response.lockSN === lockSN && 
                        response.businessUnit === businessUnit) {
                        
                        subscription.unsubscribe();
                        
                        if (response.success) {
                            resolve(response);
                        } else {
                            reject(new Error(response.message || 'Failed to acquire lock'));
                        }
                    }
                } catch (error) {
                    reject(error);
                }
            });
            
            // Send lock request
            this.stompClient.send('/app/lock.acquire', {}, JSON.stringify(request));
            
            // Timeout after 10 seconds
            setTimeout(() => {
                subscription.unsubscribe();
                reject(new Error('Lock acquisition timeout'));
            }, 10000);
        });
    }
    
    releaseLock(moduleCode, lockSN, businessUnit) {
        if (!this.connected) {
            return Promise.reject(new Error('Not connected to WebSocket server'));
        }
        
        return new Promise((resolve, reject) => {
            const request = {
                moduleCode: moduleCode,
                lockSN: lockSN,
                businessUnit: businessUnit,
                timestamp: new Date().toISOString()
            };
            
            // Subscribe to response
            const subscription = this.stompClient.subscribe('/topics/lock.response', (message) => {
                try {
                    const response = JSON.parse(message.body);
                    if (response.moduleCode === moduleCode && 
                        response.lockSN === lockSN && 
                        response.businessUnit === businessUnit) {
                        
                        subscription.unsubscribe();
                        
                        if (response.success) {
                            resolve(response);
                        } else {
                            reject(new Error(response.message || 'Failed to release lock'));
                        }
                    }
                } catch (error) {
                    reject(error);
                }
            });
            
            // Send unlock request
            this.stompClient.send('/app/lock.release', {}, JSON.stringify(request));
            
            // Timeout after 10 seconds
            setTimeout(() => {
                subscription.unsubscribe();
                reject(new Error('Lock release timeout'));
            }, 10000);
        });
    }
    
    subscribeLockStatus(moduleCode, lockSN, businessUnit, callback) {
        if (!this.connected) {
            throw new Error('Not connected to WebSocket server');
        }
        
        const topic = `/topics/lock.${moduleCode}.${lockSN}.${businessUnit}`;
        const subscriptionKey = `${moduleCode}-${lockSN}-${businessUnit}`;
        
        // Unsubscribe if already subscribed
        if (this.subscriptions.has(subscriptionKey)) {
            this.subscriptions.get(subscriptionKey).unsubscribe();
        }
        
        const subscription = this.stompClient.subscribe(topic, (message) => {
            try {
                const notification = JSON.parse(message.body);
                this.log('Lock status notification:', notification);
                
                if (callback) {
                    callback(notification);
                }
                
                this.callbacks.onLockNotification(notification);
            } catch (error) {
                this.log('Error parsing lock notification:', error);
            }
        });
        
        this.subscriptions.set(subscriptionKey, subscription);
        
        return subscription;
    }
    
    unsubscribeLockStatus(moduleCode, lockSN, businessUnit) {
        const subscriptionKey = `${moduleCode}-${lockSN}-${businessUnit}`;
        
        if (this.subscriptions.has(subscriptionKey)) {
            this.subscriptions.get(subscriptionKey).unsubscribe();
            this.subscriptions.delete(subscriptionKey);
            this.log(`Unsubscribed from lock status: ${subscriptionKey}`);
        }
    }
    
    subscribeToGeneral() {
        // Subscribe to general lock responses
        this.stompClient.subscribe('/topics/lock.response', (message) => {
            try {
                const response = JSON.parse(message.body);
                this.log('General lock response:', response);
            } catch (error) {
                this.log('Error parsing general response:', error);
            }
        });
        
        // Subscribe to heartbeat responses
        this.stompClient.subscribe('/user/queue/heartbeat', (message) => {
            this.log('Heartbeat response:', message.body);
        });
    }
    
    startHeartbeat() {
        this.heartbeatTimer = setInterval(() => {
            if (this.connected && this.stompClient) {
                this.stompClient.send('/app/heartbeat', {}, JSON.stringify({
                    timestamp: new Date().toISOString()
                }));
            }
        }, this.options.heartbeatInterval);
    }
    
    stopHeartbeat() {
        if (this.heartbeatTimer) {
            clearInterval(this.heartbeatTimer);
            this.heartbeatTimer = null;
        }
    }
    
    scheduleReconnect() {
        this.reconnectAttempts++;
        this.log(`Scheduling reconnect attempt ${this.reconnectAttempts} in ${this.options.reconnectInterval}ms`);
        
        setTimeout(() => {
            if (!this.connected) {
                this.log(`Reconnect attempt ${this.reconnectAttempts}`);
                this.connect().catch(() => {
                    // Error handled in connect method
                });
            }
        }, this.options.reconnectInterval);
    }
    
    log(message, ...args) {
        if (this.options.debug) {
            console.log(`[WebSocketLockClient] ${message}`, ...args);
        }
    }
    
    isConnected() {
        return this.connected;
    }
    
    getConnectionInfo() {
        return {
            connected: this.connected,
            reconnectAttempts: this.reconnectAttempts,
            subscriptions: this.subscriptions.size,
            url: this.options.url
        };
    }
}

// Usage example:
/*
const lockClient = new WebSocketLockClient({
    debug: true,
    onConnect: () => console.log('Connected to WebSocket'),
    onDisconnect: () => console.log('Disconnected from WebSocket'),
    onLockNotification: (notification) => {
        console.log('Received lock notification:', notification);
        // Handle lock status changes in UI
        if (notification.lockStatus === 'LOCKED') {
            showLockWarning(notification);
        } else if (notification.lockStatus === 'UNLOCKED') {
            clearLockWarning(notification);
        }
    }
});

// Connect
lockClient.connect().then(() => {
    // Subscribe to lock status for specific record
    lockClient.subscribeLockStatus('NC', 12345, 'MAIN', (status) => {
        console.log('NC record status:', status);
    });
    
    // Acquire lock
    lockClient.acquireLock('NC', 12345, 'MAIN').then(response => {
        console.log('Lock acquired:', response);
    }).catch(error => {
        console.error('Failed to acquire lock:', error);
    });
});
*/

// Export for use in modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = WebSocketLockClient;
}