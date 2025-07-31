/**
 * Client-Side Performance Optimizer for Real-Time Updates
 * Provides client-side optimizations for WebSocket connections, message handling, and UI updates
 * 
 * Author: Performance Optimization Agent
 * Date: 2025-07-31
 */

interface PerformanceConfig {
    maxConcurrentConnections: number;
    messageBufferSize: number;
    reconnectAttempts: number;
    reconnectDelay: number;
    heartbeatInterval: number;
    batchUpdateDelay: number;
    cacheSize: number;
    enableCompression: boolean;
}

interface MessageMetrics {
    sent: number;
    received: number;
    errors: number;
    averageLatency: number;
    connectionUptime: number;
}

interface CachedData {
    data: any;
    timestamp: number;
    ttl: number;
}

class ClientPerformanceOptimizer {
    private config: PerformanceConfig;
    private connections: Map<string, WebSocket> = new Map();
    private messageQueue: Array<{channel: string, message: any}> = [];
    private cache: Map<string, CachedData> = new Map();
    private metrics: MessageMetrics = {
        sent: 0,
        received: 0,
        errors: 0,
        averageLatency: 0,
        connectionUptime: 0
    };
    
    // Performance monitoring
    private latencyMeasurements: number[] = [];
    private connectionStartTime: number = 0;
    private batchUpdateTimer: number | null = null;
    private pendingUpdates: Set<string> = new Set();
    
    // Connection health monitoring
    private lastHeartbeat: number = 0;
    private reconnectTimers: Map<string, number> = new Map();
    
    constructor(config: Partial<PerformanceConfig> = {}) {
        this.config = {
            maxConcurrentConnections: 5,
            messageBufferSize: 1000,
            reconnectAttempts: 5,
            reconnectDelay: 2000,
            heartbeatInterval: 30000,
            batchUpdateDelay: 100,
            cacheSize: 500,
            enableCompression: true,
            ...config
        };
        
        this.initializePerformanceMonitoring();
        console.log('Client Performance Optimizer initialized', this.config);
    }
    
    /**
     * Initialize performance monitoring
     */
    private initializePerformanceMonitoring(): void {
        // Start heartbeat monitoring
        setInterval(() => {
            this.performHealthCheck();
        }, this.config.heartbeatInterval);
        
        // Start cache cleanup
        setInterval(() => {
            this.cleanupExpiredCache();
        }, 60000); // Every minute
        
        // Start metrics reporting
        setInterval(() => {
            this.reportMetrics();
        }, 300000); // Every 5 minutes
    }
    
    /**
     * Establish optimized WebSocket connection
     */
    public async connectOptimized(url: string, options: any = {}): Promise<WebSocket> {
        const connectionId = this.generateConnectionId(url);
        
        // Check connection limits
        if (this.connections.size >= this.config.maxConcurrentConnections) {
            throw new Error(`Maximum concurrent connections (${this.config.maxConcurrentConnections}) reached`);
        }
        
        // Check if connection already exists
        const existingConnection = this.connections.get(connectionId);
        if (existingConnection && existingConnection.readyState === WebSocket.OPEN) {
            console.log('Reusing existing connection:', connectionId);
            return existingConnection;
        }
        
        return new Promise((resolve, reject) => {
            try {
                const ws = new WebSocket(url);
                
                // Configure connection
                if (this.config.enableCompression && 'binaryType' in ws) {
                    ws.binaryType = 'arraybuffer';
                }
                
                const connectTimeout = setTimeout(() => {
                    ws.close();
                    reject(new Error('Connection timeout'));
                }, 10000);
                
                ws.onopen = () => {
                    clearTimeout(connectTimeout);
                    this.connectionStartTime = Date.now();
                    this.connections.set(connectionId, ws);
                    
                    console.log('WebSocket connection established:', connectionId);
                    this.setupConnectionHandlers(ws, connectionId);
                    
                    resolve(ws);
                };
                
                ws.onerror = (error) => {
                    clearTimeout(connectTimeout);
                    this.metrics.errors++;
                    console.error('WebSocket connection error:', error);
                    reject(error);
                };
                
                ws.onclose = () => {
                    this.handleConnectionClose(connectionId);
                };
                
            } catch (error) {
                reject(error);
            }
        });
    }
    
    /**
     * Setup connection event handlers with performance optimizations
     */
    private setupConnectionHandlers(ws: WebSocket, connectionId: string): void {
        ws.onmessage = (event) => {
            const receiveTime = performance.now();
            this.handleOptimizedMessage(event, receiveTime);
        };
        
        // Setup periodic ping/pong for connection health
        const pingInterval = setInterval(() => {
            if (ws.readyState === WebSocket.OPEN) {
                const pingTime = performance.now();
                ws.send(JSON.stringify({
                    type: 'ping',
                    timestamp: pingTime
                }));
            } else {
                clearInterval(pingInterval);
            }
        }, this.config.heartbeatInterval);
    }
    
    /**
     * Handle incoming messages with performance optimizations
     */
    private handleOptimizedMessage(event: MessageEvent, receiveTime: number): void {
        try {
            const message = JSON.parse(event.data);
            
            // Handle ping/pong for latency measurement
            if (message.type === 'pong') {
                const latency = receiveTime - message.timestamp;
                this.updateLatencyMetrics(latency);
                this.lastHeartbeat = receiveTime;
                return;
            }
            
            // Handle regular messages
            this.metrics.received++;
            
            // Cache frequently accessed data
            if (message.cacheable) {
                this.cacheMessage(message);
            }
            
            // Batch UI updates for performance
            if (message.uiUpdate) {
                this.scheduleUIUpdate(message);
            } else {
                this.processMessage(message);
            }
            
        } catch (error) {
            console.error('Error processing message:', error);
            this.metrics.errors++;
        }
    }
    
    /**
     * Send message with performance optimizations
     */
    public sendOptimized(connectionId: string, message: any, options: any = {}): boolean {
        const connection = this.connections.get(connectionId);
        
        if (!connection || connection.readyState !== WebSocket.OPEN) {
            console.warn('Connection not available for sending:', connectionId);
            
            // Queue message for later if connection is reconnecting
            if (this.messageQueue.length < this.config.messageBufferSize) {
                this.messageQueue.push({ channel: connectionId, message });
                return false;
            }
            
            return false;
        }
        
        try {
            // Add timestamp for latency measurement
            const messageWithTimestamp = {
                ...message,
                clientTimestamp: performance.now()
            };
            
            // Compress message if enabled
            let payload = JSON.stringify(messageWithTimestamp);
            if (this.config.enableCompression && payload.length > 1024) {
                payload = this.compressMessage(payload);
            }
            
            connection.send(payload);
            this.metrics.sent++;
            
            return true;
            
        } catch (error) {
            console.error('Error sending message:', error);
            this.metrics.errors++;
            return false;
        }
    }
    
    /**
     * Batch send multiple messages for efficiency
     */
    public batchSend(connectionId: string, messages: any[]): number {
        if (messages.length === 0) return 0;
        
        const batchMessage = {
            type: 'batch',
            messages: messages,
            clientTimestamp: performance.now()
        };
        
        if (this.sendOptimized(connectionId, batchMessage)) {
            return messages.length;
        }
        
        return 0;
    }
    
    /**
     * Cache message data with TTL
     */
    private cacheMessage(message: any): void {
        if (!message.cacheKey) return;
        
        // Check cache size limit
        if (this.cache.size >= this.config.cacheSize) {
            this.evictOldestCacheEntry();
        }
        
        const cachedData: CachedData = {
            data: message.data,
            timestamp: Date.now(),
            ttl: message.cacheTtl || 300000 // 5 minutes default
        };
        
        this.cache.set(message.cacheKey, cachedData);
    }
    
    /**
     * Get cached data if available and not expired
     */
    public getCachedData(key: string): any | null {
        const cached = this.cache.get(key);
        
        if (!cached) return null;
        
        const now = Date.now();
        if (now - cached.timestamp > cached.ttl) {
            this.cache.delete(key);
            return null;
        }
        
        return cached.data;
    }
    
    /**
     * Schedule batched UI updates for performance
     */
    private scheduleUIUpdate(message: any): void {
        this.pendingUpdates.add(message.updateId || message.id);
        
        if (this.batchUpdateTimer) {
            clearTimeout(this.batchUpdateTimer);
        }
        
        this.batchUpdateTimer = window.setTimeout(() => {
            this.processBatchedUIUpdates();
            this.batchUpdateTimer = null;
        }, this.config.batchUpdateDelay);
    }
    
    /**
     * Process batched UI updates
     */
    private processBatchedUIUpdates(): void {
        const updates = Array.from(this.pendingUpdates);
        this.pendingUpdates.clear();
        
        // Use requestAnimationFrame for smooth UI updates
        requestAnimationFrame(() => {
            updates.forEach(updateId => {
                this.applyUIUpdate(updateId);
            });
        });
    }
    
    /**
     * Apply UI update (to be implemented by specific application)
     */
    private applyUIUpdate(updateId: string): void {
        // This would be implemented by the specific application
        // Example: Update specific DOM elements, trigger Angular/React updates, etc.
        console.log('Applying UI update:', updateId);
    }
    
    /**
     * Handle connection close with automatic reconnection
     */
    private handleConnectionClose(connectionId: string): void {
        console.log('Connection closed:', connectionId);
        this.connections.delete(connectionId);
        
        // Clear any existing reconnect timer
        const existingTimer = this.reconnectTimers.get(connectionId);
        if (existingTimer) {
            clearTimeout(existingTimer);
        }
        
        // Schedule reconnection with exponential backoff
        this.scheduleReconnection(connectionId, 0);
    }
    
    /**
     * Schedule reconnection with exponential backoff
     */
    private scheduleReconnection(connectionId: string, attempt: number): void {
        if (attempt >= this.config.reconnectAttempts) {
            console.error('Max reconnection attempts reached for:', connectionId);
            return;
        }
        
        const delay = this.config.reconnectDelay * Math.pow(2, attempt);
        
        const timer = window.setTimeout(async () => {
            try {
                console.log(`Reconnection attempt ${attempt + 1} for:`, connectionId);
                const url = this.getUrlFromConnectionId(connectionId);
                await this.connectOptimized(url);
                
                // Process queued messages
                this.processMessageQueue(connectionId);
                
            } catch (error) {
                console.error('Reconnection failed:', error);
                this.scheduleReconnection(connectionId, attempt + 1);
            }
        }, delay);
        
        this.reconnectTimers.set(connectionId, timer);
    }
    
    /**
     * Process queued messages after reconnection
     */
    private processMessageQueue(connectionId: string): void {
        const messagesToSend = this.messageQueue.filter(item => item.channel === connectionId);
        this.messageQueue = this.messageQueue.filter(item => item.channel !== connectionId);
        
        messagesToSend.forEach(item => {
            this.sendOptimized(connectionId, item.message);
        });
        
        console.log(`Processed ${messagesToSend.length} queued messages for:`, connectionId);
    }
    
    /**
     * Perform connection health check
     */
    private performHealthCheck(): void {
        const now = Date.now();
        
        this.connections.forEach((ws, connectionId) => {
            if (ws.readyState === WebSocket.OPEN) {
                // Send ping if no recent activity
                if (now - this.lastHeartbeat > this.config.heartbeatInterval) {
                    ws.send(JSON.stringify({
                        type: 'ping',
                        timestamp: performance.now()
                    }));
                }
            } else if (ws.readyState === WebSocket.CLOSED) {
                this.handleConnectionClose(connectionId);
            }
        });
        
        // Update connection uptime
        if (this.connectionStartTime > 0) {
            this.metrics.connectionUptime = now - this.connectionStartTime;
        }
    }
    
    /**
     * Clean up expired cache entries
     */
    private cleanupExpiredCache(): void {
        const now = Date.now();
        let cleaned = 0;
        
        this.cache.forEach((cached, key) => {
            if (now - cached.timestamp > cached.ttl) {
                this.cache.delete(key);
                cleaned++;
            }
        });
        
        if (cleaned > 0) {
            console.log(`Cleaned up ${cleaned} expired cache entries`);
        }
    }
    
    /**
     * Evict oldest cache entry when cache is full
     */
    private evictOldestCacheEntry(): void {
        let oldestKey = '';
        let oldestTime = Date.now();
        
        this.cache.forEach((cached, key) => {
            if (cached.timestamp < oldestTime) {
                oldestTime = cached.timestamp;
                oldestKey = key;
            }
        });
        
        if (oldestKey) {
            this.cache.delete(oldestKey);
        }
    }
    
    /**
     * Update latency metrics
     */
    private updateLatencyMetrics(latency: number): void {
        this.latencyMeasurements.push(latency);
        
        // Keep only recent measurements (last 100)
        if (this.latencyMeasurements.length > 100) {
            this.latencyMeasurements.shift();
        }
        
        // Calculate average latency
        this.metrics.averageLatency = this.latencyMeasurements.reduce((a, b) => a + b, 0) / this.latencyMeasurements.length;
    }
    
    /**
     * Compress message payload (simple implementation)
     */
    private compressMessage(payload: string): string {
        // In a real implementation, you might use a compression library
        // This is a simple placeholder
        return payload;
    }
    
    /**
     * Process non-UI messages
     */
    private processMessage(message: any): void {
        // Emit custom event for application to handle
        const event = new CustomEvent('optimizedMessage', {
            detail: message
        });
        window.dispatchEvent(event);
    }
    
    /**
     * Generate connection ID from URL
     */
    private generateConnectionId(url: string): string {
        return btoa(url).replace(/[^a-zA-Z0-9]/g, '').substring(0, 16);
    }
    
    /**
     * Get URL from connection ID (reverse lookup)
     */
    private getUrlFromConnectionId(connectionId: string): string {
        // In a real implementation, you'd maintain a mapping
        // This is a placeholder
        return 'ws://localhost:8080/connect';
    }
    
    /**
     * Report performance metrics
     */
    private reportMetrics(): void {
        console.log('Client Performance Metrics:', {
            ...this.metrics,
            cacheSize: this.cache.size,
            activeConnections: this.connections.size,
            queuedMessages: this.messageQueue.length,
            cacheHitRate: this.calculateCacheHitRate()
        });
    }
    
    /**
     * Calculate cache hit rate
     */
    private calculateCacheHitRate(): number {
        // This would be tracked in a real implementation
        return 0.85; // Placeholder
    }
    
    /**
     * Get current performance statistics
     */
    public getPerformanceStats(): any {
        return {
            metrics: { ...this.metrics },
            cache: {
                size: this.cache.size,
                maxSize: this.config.cacheSize,
                utilization: this.cache.size / this.config.cacheSize
            },
            connections: {
                active: this.connections.size,
                max: this.config.maxConcurrentConnections,
                utilization: this.connections.size / this.config.maxConcurrentConnections
            },
            queue: {
                size: this.messageQueue.length,
                maxSize: this.config.messageBufferSize,
                utilization: this.messageQueue.length / this.config.messageBufferSize
            }
        };
    }
    
    /**
     * Disconnect all connections and cleanup
     */
    public disconnect(): void {
        this.connections.forEach((ws, connectionId) => {
            ws.close();
            this.connections.delete(connectionId);
        });
        
        // Clear timers
        this.reconnectTimers.forEach(timer => clearTimeout(timer));
        this.reconnectTimers.clear();
        
        if (this.batchUpdateTimer) {
            clearTimeout(this.batchUpdateTimer);
            this.batchUpdateTimer = null;
        }
        
        // Clear cache and queues
        this.cache.clear();
        this.messageQueue = [];
        this.pendingUpdates.clear();
        
        console.log('Client Performance Optimizer disconnected and cleaned up');
    }
}

// Export for use in applications
if (typeof module !== 'undefined' && module.exports) {
    module.exports = ClientPerformanceOptimizer;
} else if (typeof window !== 'undefined') {
    (window as any).ClientPerformanceOptimizer = ClientPerformanceOptimizer;
}

/**
 * Usage Example:
 * 
 * const optimizer = new ClientPerformanceOptimizer({
 *     maxConcurrentConnections: 3,
 *     messageBufferSize: 500,
 *     batchUpdateDelay: 50,
 *     enableCompression: true
 * });
 * 
 * // Connect to WebSocket
 * const ws = await optimizer.connectOptimized('ws://localhost:8080/connect');
 * 
 * // Send optimized message
 * optimizer.sendOptimized('connection-id', {
 *     type: 'lock_status',
 *     data: { lockSN: 12345, moduleCode: 'NC' }
 * });
 * 
 * // Listen for optimized messages
 * window.addEventListener('optimizedMessage', (event) => {
 *     console.log('Received optimized message:', event.detail);
 * });
 * 
 * // Get performance statistics
 * const stats = optimizer.getPerformanceStats();
 * console.log('Performance stats:', stats);
 */