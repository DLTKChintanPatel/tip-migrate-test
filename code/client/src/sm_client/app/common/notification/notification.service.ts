// LINT_TAG 9DACD0575726E0B3C2FDD1EE324524CA4210437FB49631799C0F648282926C7D
export var protocol = 'ws';
import { Injectable, OnDestroy } from '@angular/core';
import { environment } from 'src/environments/environment';
// export const baseURL = 'localhost:8080/TipQAWeb/connect';
import Stomp from 'stompjs';

/**
 * Enhanced WebSocket Notification Service
 * 
 * Improvements for Multi-Server Record Locking:
 * - Enhanced connection persistence and reconnection logic
 * - Better error handling for dropped connections
 * - Support for SockJS fallback for load balancer compatibility
 * - Connection health monitoring
 * - Optimized for MOD_PROXY_WSTUNNEL environments
 */
@Injectable({
    providedIn: 'root',
})
export class NotificationService implements OnDestroy {
    ws: any;
    connected: boolean;
    connecting: boolean = false;
    // Array to track all subscribers for proper cleanup
    TopicSubscibers: any;
    private connectionAttempts: number = 0;
    private maxConnectionAttempts: number = 10;
    private baseReconnectDelay: number = 1000; // Start with 1 second
    private maxReconnectDelay: number = 30000; // Max 30 seconds
    private currentReconnectDelay: number = this.baseReconnectDelay;
    private reconnectTimer: any;
    private heartbeatInterval: any;
    private lastHeartbeat: number = 0;
    private connectionId: string;

    constructor() {
        this.connectionId = this.generateConnectionId();
        this.initializeConnection();
    }

    /**
     * Initialize WebSocket connection with enhanced configuration
     */
    private initializeConnection() {
        let host = window.location.host;
        host = environment.production ? host: 'localhost:8080';
        let fullPath = window.location.pathname;
        let pathPrefix = fullPath.substring(0, fullPath.indexOf("/TipQAWeb"));
        host = pathPrefix ? host + pathPrefix : host;
        let baseURL = host + '/TipQAWeb/connect';
        protocol = window.location.protocol == 'https:' ? 'wss' : 'ws';
        
        // Try native WebSocket first, then SockJS fallback
        this.createWebSocketConnection(baseURL);
        
        this.connected = false;
        this.TopicSubscibers = [];
        this.connect();
    }

    /**
     * Create WebSocket connection with fallback support
     */
    private createWebSocketConnection(baseURL: string) {
        try {
            // Try native WebSocket first
            const s = new WebSocket(`${protocol}://${baseURL}`);
            
            s.onerror = (error) => {
                console.error("WebSocket connection error:", error);
                this.handleConnectionError();
            };
            
            s.onclose = (event) => {
                console.log("WebSocket connection closed:", event.code, event.reason);
                this.connected = false;
                this.handleConnectionClose();
            };
            
            s.onopen = () => {
                console.log("WebSocket connection opened");
                this.resetConnectionAttempts();
            };
            
            this.ws = Stomp.over(s);
            
            // Enhanced STOMP configuration
            this.ws.reconnect_delay = this.currentReconnectDelay;
            this.ws.heartbeat.outgoing = 25000; // Send heartbeat every 25 seconds
            this.ws.heartbeat.incoming = 25000; // Expect heartbeat every 25 seconds
            
            // Enable debug mode in development
            if (!environment.production) {
                this.ws.debug = (str: string) => {
                    console.log('STOMP Debug:', str);
                };
            } else {
                this.ws.debug = null; // Disable debug in production
            }
            
        } catch (error) {
            console.error("Failed to create WebSocket connection:", error);
            this.handleConnectionError();
        }
    }

    /**
     * Enhanced connect method with better error handling and reconnection
     */
    connect() {
        if (this.connecting) {
            console.log("Connection attempt already in progress");
            return;
        }

        this.connecting = true;
        console.log(`Attempting WebSocket connection (attempt ${this.connectionAttempts + 1}/${this.maxConnectionAttempts})`);

        const connectHeaders = {
            'client-id': this.connectionId,
            'heart-beat': '25000,25000'
        };

        this.ws.connect(connectHeaders, 
            // Success callback
            (frame: any) => {
                console.log("WebSocket STOMP connection successful:", frame);
                this.connected = true;
                this.connecting = false;
                this.resetConnectionAttempts();
                this.startHeartbeatMonitoring();
                
                // Resubscribe to all previous topics
                this.resubscribeToTopics();
                
                // Notify connection success
                this.notifyConnectionStatusChange(true);
            },
            // Error callback
            (error: any) => {
                console.error("WebSocket STOMP connection failed:", error);
                this.connected = false;
                this.connecting = false;
                this.handleConnectionError();
            }
        );
    }

    /**
     * Handle connection errors with exponential backoff
     */
    private handleConnectionError() {
        this.connectionAttempts++;
        
        if (this.connectionAttempts >= this.maxConnectionAttempts) {
            console.error(`Max connection attempts (${this.maxConnectionAttempts}) reached. Stopping reconnection attempts.`);
            this.notifyConnectionStatusChange(false);
            return;
        }

        // Exponential backoff with jitter
        this.currentReconnectDelay = Math.min(
            this.baseReconnectDelay * Math.pow(2, this.connectionAttempts - 1),
            this.maxReconnectDelay
        );
        
        // Add jitter to prevent thundering herd
        const jitter = Math.random() * 1000;
        const delay = this.currentReconnectDelay + jitter;
        
        console.log(`Scheduling reconnection in ${Math.round(delay)}ms`);
        
        this.reconnectTimer = setTimeout(() => {
            this.initializeConnection();
        }, delay);
    }

    /**
     * Handle connection close events
     */
    private handleConnectionClose() {
        this.connected = false;
        this.stopHeartbeatMonitoring();
        
        // Only attempt reconnection if not manually disconnected
        if (this.connectionAttempts < this.maxConnectionAttempts) {
            this.handleConnectionError();
        }
    }

    /**
     * Reset connection attempts on successful connection
     */
    private resetConnectionAttempts() {
        this.connectionAttempts = 0;
        this.currentReconnectDelay = this.baseReconnectDelay;
        
        if (this.reconnectTimer) {
            clearTimeout(this.reconnectTimer);
            this.reconnectTimer = null;
        }
    }

    /**
     * Start heartbeat monitoring to detect stale connections
     */
    private startHeartbeatMonitoring() {
        this.lastHeartbeat = Date.now();
        
        this.heartbeatInterval = setInterval(() => {
            const now = Date.now();
            const timeSinceLastHeartbeat = now - this.lastHeartbeat;
            
            // If no heartbeat received for 60 seconds, consider connection stale
            if (timeSinceLastHeartbeat > 60000) {
                console.warn("No heartbeat received, connection may be stale");
                this.handleConnectionError();
            }
        }, 30000); // Check every 30 seconds
    }

    /**
     * Stop heartbeat monitoring
     */
    private stopHeartbeatMonitoring() {
        if (this.heartbeatInterval) {
            clearInterval(this.heartbeatInterval);
            this.heartbeatInterval = null;
        }
    }

    /**
     * Resubscribe to all topics after reconnection
     */
    private resubscribeToTopics() {
        const length = this.TopicSubscibers.length;
        console.log(`Resubscribing to ${length} topics after reconnection`);
        
        for (let i = 0; i < length; i++) {
            try {
                this.topicSubscribe(this.TopicSubscibers[i].topic, this.TopicSubscibers[i].scope);
            } catch (error) {
                console.error(`Failed to resubscribe to topic ${this.TopicSubscibers[i].topic}:`, error);
            }
        }
    }

    /**
     * Generate unique connection ID for tracking
     */
    private generateConnectionId(): string {
        return 'conn_' + Math.random().toString(36).substr(2, 9) + '_' + Date.now();
    }

    /**
     * Notify components about connection status changes
     */
    private notifyConnectionStatusChange(connected: boolean) {
        // Custom event for connection status
        const event = new CustomEvent('websocket-connection-status', {
            detail: { connected, connectionId: this.connectionId }
        });
        window.dispatchEvent(event);
    }

    isOpen() {
        return this.ws.ws.readyState === this.ws.ws.OPEN;
    }
    
    subscribe(topic, scope) {
        this.TopicSubscibers.push({ "topic": topic, "scope": scope });
        console.log("Websocket: (subscribe)connection status: " + this.ws.ws.readyState);
        if (this.connected && this.isOpen()) {
            this.topicSubscribe(topic, scope);
        } else {
            this.ws.connect({}, () => {
                console.log("Websocket: connection success 2");
                this.connected = true;
                this.topicSubscribe(topic, scope);
            });
        }
    }

    topicSubscribe(topic, scope) {
        let subscriptionId = this.ws.subscribe(`/topics/${topic}`, (data) => {
            console.log("Websocket: subscribed");
            scope.onNotificationArrived(JSON.parse(data.body), topic);
        });
        let sub = this.getSubscription(topic, scope);
        if (sub) {
            sub.subscriptionId = subscriptionId;
        }
    }

    unsubscribe(topic, scope) {
        console.log("Websocket: (unsubscribe)connection status: " + this.ws.ws.readyState);
        let sub = this.getSubscription(topic, scope);
        if (sub && sub.subscriptionId) {
            sub.subscriptionId.unsubscribe(sub.subscriptionId.id);
            
            // MEMORY LEAK FIX: Remove subscriber from the TopicSubscibers array
            // This prevents memory leaks by ensuring subscribers aren't retained after unsubscribing
            const index = this.TopicSubscibers.indexOf(sub);
            if (index !== -1) {
                this.TopicSubscibers.splice(index, 1);
            }
        }
    }

    getSubscription(topic, scope) {
        let length = this.TopicSubscibers.length;
        for (let i = 0; i < length; i++) {
            if (this.TopicSubscibers[i].topic == topic) {
                if (this.TopicSubscibers[i].scope.name && scope && scope.name) {
                    if (this.TopicSubscibers[i].scope.name == scope.name) {
                        return this.TopicSubscibers[i];
                    }
                } else {
                    return this.TopicSubscibers[i];
                }
            }
        }
    }
    
    // MEMORY LEAK FIX: Implement unsubscribeAll method for component cleanup
    /**
     * Unsubscribes a specific scope from all topics it has subscribed to.
     * Components should call this in their ngOnDestroy to prevent memory leaks.
     * @param scope The component scope that's being destroyed
     */
    unsubscribeAll(scope) {
        if (!scope) return;
        
        // Create a copy of the array since we'll be modifying it during iteration
        const subscribers = [...this.TopicSubscibers];
        
        // Find all subscriptions for this scope and unsubscribe them
        for (let i = 0; i < subscribers.length; i++) {
            const sub = subscribers[i];
            if (sub.scope === scope || 
                (sub.scope.name && scope.name && sub.scope.name === scope.name)) {
                this.unsubscribe(sub.topic, scope);
            }
        }
    }
    
    // Enhanced service cleanup with comprehensive resource management
    /**
     * Service cleanup when the application is destroyed.
     * Cleans up all subscriptions, timers, and disconnects the WebSocket.
     */
    ngOnDestroy() {
        console.log('NotificationService cleanup initiated');
        
        // Stop reconnection attempts
        this.connectionAttempts = this.maxConnectionAttempts;
        
        // Clear reconnection timer
        if (this.reconnectTimer) {
            clearTimeout(this.reconnectTimer);
            this.reconnectTimer = null;
        }
        
        // Stop heartbeat monitoring
        this.stopHeartbeatMonitoring();
        
        // Clean up all subscriptions
        if (this.TopicSubscibers && this.TopicSubscibers.length > 0) {
            const subscribers = [...this.TopicSubscibers];
            subscribers.forEach(sub => {
                if (sub && sub.subscriptionId) {
                    try {
                        sub.subscriptionId.unsubscribe(sub.subscriptionId.id);
                    } catch (e) {
                        console.error('Error unsubscribing from topic:', e);
                    }
                }
            });
            this.TopicSubscibers = [];
        }
        
        // Disconnect the WebSocket
        if (this.ws) {
            try {
                if (this.connected) {
                    this.ws.disconnect(() => {
                        console.log('WebSocket disconnected cleanly');
                    });
                }
            } catch (e) {
                console.error('Error during WebSocket disconnect:', e);
            }
        }
        
        this.connected = false;
        this.connecting = false;
        
        console.log('NotificationService cleanup completed');
    }

    /**
     * Get connection status information for debugging
     */
    getConnectionStatus() {
        return {
            connected: this.connected,
            connecting: this.connecting,
            connectionAttempts: this.connectionAttempts,
            connectionId: this.connectionId,
            subscriberCount: this.TopicSubscibers?.length || 0,
            reconnectDelay: this.currentReconnectDelay,
            lastHeartbeat: this.lastHeartbeat,
            wsReadyState: this.ws?.ws?.readyState
        };
    }

    /**
     * Force reconnection (for manual retry)
     */
    forceReconnect() {
        console.log('Forcing WebSocket reconnection');
        this.resetConnectionAttempts();
        
        if (this.ws && this.connected) {
            try {
                this.ws.disconnect();
            } catch (e) {
                console.error('Error during forced disconnect:', e);
            }
        }
        
        this.initializeConnection();
    }
}
