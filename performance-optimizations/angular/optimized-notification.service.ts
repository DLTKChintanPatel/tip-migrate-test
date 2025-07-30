/**
 * Optimized Notification Service for Angular
 * Enhances the existing notification service with performance optimizations
 * and intelligent change detection management
 */
import { Injectable, OnDestroy, NgZone, ChangeDetectorRef, Injector } from '@angular/core';
import { environment } from 'src/environments/environment';
import Stomp from 'stompjs';
import { Subject, BehaviorSubject, Observable, fromEvent, merge } from 'rxjs';
import { debounceTime, throttleTime, distinctUntilChanged, share, takeUntil } from 'rxjs/operators';

export var protocol = 'ws';

@Injectable({
    providedIn: 'root',
})
export class OptimizedNotificationService implements OnDestroy {
    private ws: any;
    private connected: boolean = false;
    private connectionAttempts: number = 0;
    private maxReconnectAttempts: number = 10;
    private reconnectDelay: number = 5000;
    
    // Performance optimization: Batch message handling
    private messageQueue: any[] = [];
    private messageProcessingInterval: any;
    private readonly MESSAGE_BATCH_SIZE = 10;
    private readonly MESSAGE_BATCH_DELAY = 50; // milliseconds
    
    // Subscription management with memory leak prevention
    private topicSubscribers: Map<string, SubscriptionInfo> = new Map();
    private destroy$ = new Subject<void>();
    
    // Connection state observables
    private connectionState$ = new BehaviorSubject<ConnectionState>('DISCONNECTED');
    private messageBufferEnabled$ = new BehaviorSubject<boolean>(false);
    
    // Performance monitoring
    private stats = {
        messagesReceived: 0,
        messagesProcessed: 0,
        connectionAttempts: 0,
        avgMessageProcessingTime: 0,
        lastProcessingTime: 0
    };
    
    // Change detection optimization
    private cdRefs: Set<ChangeDetectorRef> = new Set();
    private detectionStrategy: 'OnPush' | 'Default' = 'OnPush';
    
    constructor(private ngZone: NgZone, private injector: Injector) {
        this.initializeConnection();
        this.setupMessageProcessing();
        this.setupPerformanceMonitoring();
    }
    
    private initializeConnection(): void {
        try {
            let host = window.location.host;
            host = environment.production ? host : 'localhost:8080';
            let fullPath = window.location.pathname;
            let pathPrefix = fullPath.substring(0, fullPath.indexOf("/TipQAWeb"));
            host = pathPrefix ? host + pathPrefix : host;
            let baseURL = host + '/TipQAWeb/connect';
            protocol = window.location.protocol === 'https:' ? 'wss' : 'ws';
            
            const socket = new WebSocket(`${protocol}://${baseURL}`);
            
            socket.onerror = (error) => {
                console.error("WebSocket connection error:", error);
                this.connectionState$.next('ERROR');
                this.handleConnectionError();
            };
            
            socket.onclose = (event) => {
                console.log("WebSocket connection closed:", event.code, event.reason);
                this.connected = false;
                this.connectionState$.next('DISCONNECTED');
                this.handleConnectionClose();
            };
            
            socket.onopen = () => {
                console.log("WebSocket connection opened");
                this.connectionAttempts = 0;
                this.connectionState$.next('CONNECTING');
            };
            
            this.ws = Stomp.over(socket);
            this.ws.reconnect_delay = this.reconnectDelay;
            
            // Disable debug logging in production for performance
            if (environment.production) {
                this.ws.debug = null;
            }
            
            this.connect();
            
        } catch (error) {
            console.error("Error initializing WebSocket connection:", error);
            this.connectionState$.next('ERROR');
        }
    }
    
    private connect(): void {
        if (this.connectionAttempts >= this.maxReconnectAttempts) {
            console.error("Maximum reconnection attempts reached");
            this.connectionState$.next('FAILED');
            return;
        }
        
        this.connectionAttempts++;
        this.stats.connectionAttempts++;
        this.connectionState$.next('CONNECTING');
        
        this.ws.connect({}, 
            (frame) => {
                console.log("WebSocket: connection success", frame);
                this.connected = true;
                this.connectionState$.next('CONNECTED');
                this.connectionAttempts = 0;
                this.resubscribeAll();
            },
            (error) => {
                console.error("WebSocket: connection failed", error);
                this.connectionState$.next('DISCONNECTED');
                this.scheduleReconnect();
            }
        );
    }
    
    private handleConnectionError(): void {
        this.connected = false;
        this.scheduleReconnect();
    }
    
    private handleConnectionClose(): void {
        this.connected = false;
        if (this.connectionAttempts < this.maxReconnectAttempts) {
            this.scheduleReconnect();
        }
    }
    
    private scheduleReconnect(): void {
        // Exponential backoff for reconnection
        const delay = Math.min(this.reconnectDelay * Math.pow(2, this.connectionAttempts), 30000);
        
        setTimeout(() => {
            if (!this.connected && this.connectionAttempts < this.maxReconnectAttempts) {
                this.connect();
            }
        }, delay);
    }
    
    /**
     * Optimized subscription with change detection management
     */
    subscribe(topic: string, scope: any, options: SubscriptionOptions = {}): void {
        const subscriptionInfo: SubscriptionInfo = {
            topic,
            scope,
            options,
            subscriptionId: null,
            lastMessageTime: 0,
            messageCount: 0
        };
        
        this.topicSubscribers.set(this.getSubscriptionKey(topic, scope), subscriptionInfo);
        
        if (this.connected && this.isOpen()) {
            this.performSubscription(subscriptionInfo);
        } else {
            // Queue subscription for when connection is ready
            this.connectionState$.pipe(
                distinctUntilChanged(),
                takeUntil(this.destroy$)
            ).subscribe(state => {
                if (state === 'CONNECTED' && subscriptionInfo.subscriptionId === null) {
                    this.performSubscription(subscriptionInfo);
                }
            });
        }
    }
    
    private performSubscription(subscriptionInfo: SubscriptionInfo): void {
        const { topic, scope, options } = subscriptionInfo;
        
        try {
            const subscriptionId = this.ws.subscribe(`/topics/${topic}`, 
                (data) => {
                    this.handleIncomingMessage(data, topic, scope, options);
                },
                options.headers || {}
            );
            
            subscriptionInfo.subscriptionId = subscriptionId;
            
            console.log(`WebSocket: subscribed to topic ${topic}`);
            
        } catch (error) {
            console.error(`Error subscribing to topic ${topic}:`, error);
        }
    }
    
    /**
     * Optimized message handling with batching and change detection control
     */
    private handleIncomingMessage(data: any, topic: string, scope: any, options: SubscriptionOptions): void {
        const startTime = performance.now();
        
        try {
            const messageData = JSON.parse(data.body);
            
            // Handle compressed messages
            if (messageData.compressed) {
                messageData.data = this.decompressMessage(messageData.data);
            }
            
            // Handle batched messages
            if (messageData.messageCount > 1) {
                this.processBatchedMessage(messageData, topic, scope, options);
            } else {
                this.processSingleMessage(messageData, topic, scope, options);
            }
            
            // Update statistics
            this.stats.messagesReceived++;
            const processingTime = performance.now() - startTime;
            this.updateProcessingStats(processingTime);
            
        } catch (error) {
            console.error("Error processing incoming message:", error);
        }
    }
    
    private processBatchedMessage(batchData: any, topic: string, scope: any, options: SubscriptionOptions): void {
        // Process batched messages efficiently
        if (options.batchProcessing) {
            // Process entire batch at once
            this.runOutsideAngular(() => {
                scope.onBatchNotificationArrived?.(batchData.messages, topic);
            });
        } else {
            // Process individual messages from batch
            batchData.messages.forEach((message: any, index: number) => {
                this.processSingleMessage({
                    ...message,
                    messageType: batchData.messageTypes[index]
                }, topic, scope, options);
            });
        }
    }
    
    private processSingleMessage(messageData: any, topic: string, scope: any, options: SubscriptionOptions): void {
        // Add to processing queue for batching
        this.messageQueue.push({
            messageData,
            topic,
            scope,
            options,
            timestamp: Date.now()
        });
        
        // Process immediately for high-priority messages
        if (this.isHighPriorityMessage(messageData)) {
            this.flushMessageQueue();
        }
    }
    
    private setupMessageProcessing(): void {
        // Batch process messages for better performance
        this.messageProcessingInterval = setInterval(() => {
            if (this.messageQueue.length > 0) {
                this.flushMessageQueue();
            }
        }, this.MESSAGE_BATCH_DELAY);
        
        // Also process when queue reaches batch size
        setInterval(() => {
            if (this.messageQueue.length >= this.MESSAGE_BATCH_SIZE) {
                this.flushMessageQueue();
            }
        }, 10);
    }
    
    private flushMessageQueue(): void {
        if (this.messageQueue.length === 0) return;
        
        const messagesToProcess = this.messageQueue.splice(0, this.MESSAGE_BATCH_SIZE);
        
        // Group messages by scope for efficient change detection
        const messagesByScope = new Map<any, any[]>();
        
        messagesToProcess.forEach(msg => {
            if (!messagesByScope.has(msg.scope)) {
                messagesByScope.set(msg.scope, []);
            }
            messagesByScope.get(msg.scope)!.push(msg);
        });
        
        // Process messages grouped by scope
        messagesByScope.forEach((messages, scope) => {
            this.runOutsideAngular(() => {
                messages.forEach(msg => {
                    if (scope.onNotificationArrived) {
                        scope.onNotificationArrived(msg.messageData, msg.topic);
                    }
                });
                
                // Trigger change detection once per scope
                this.triggerChangeDetection(scope);
            });
        });
        
        this.stats.messagesProcessed += messagesToProcess.length;
    }
    
    /**
     * Run operations outside Angular zone for better performance
     */
    private runOutsideAngular(fn: Function): void {
        this.ngZone.runOutsideAngular(() => {
            fn();
        });
    }
    
    /**
     * Intelligent change detection triggering
     */
    private triggerChangeDetection(scope: any): void {
        // Only trigger change detection when necessary
        this.ngZone.run(() => {
            if (scope.changeDetectorRef) {
                scope.changeDetectorRef.detectChanges();
            } else if (scope.componentRef) {
                scope.componentRef.detectChanges();
            }
        });
    }
    
    /**
     * Register change detector for optimized updates
     */
    registerChangeDetector(cdRef: ChangeDetectorRef): void {
        this.cdRefs.add(cdRef);
    }
    
    /**
     * Unregister change detector
     */
    unregisterChangeDetector(cdRef: ChangeDetectorRef): void {
        this.cdRefs.delete(cdRef);
    }
    
    /**
     * Optimized unsubscription with proper cleanup
     */
    unsubscribe(topic: string, scope: any): void {
        const key = this.getSubscriptionKey(topic, scope);
        const subscriptionInfo = this.topicSubscribers.get(key);
        
        if (subscriptionInfo && subscriptionInfo.subscriptionId) {
            try {
                subscriptionInfo.subscriptionId.unsubscribe();
                console.log(`WebSocket: unsubscribed from topic ${topic}`);
            } catch (error) {
                console.error(`Error unsubscribing from topic ${topic}:`, error);
            }
        }
        
        this.topicSubscribers.delete(key);
    }
    
    /**
     * Resubscribe to all topics after reconnection
     */
    private resubscribeAll(): void {
        this.topicSubscribers.forEach((subscriptionInfo) => {
            subscriptionInfo.subscriptionId = null;
            this.performSubscription(subscriptionInfo);
        });
    }
    
    /**
     * Check if WebSocket is open
     */
    isOpen(): boolean {
        return this.ws && this.ws.ws && this.ws.ws.readyState === this.ws.ws.OPEN;
    }
    
    /**
     * Get connection state observable
     */
    getConnectionState(): Observable<ConnectionState> {
        return this.connectionState$.asObservable();
    }
    
    /**
     * Decompress message data
     */
    private decompressMessage(compressedData: string): any {
        try {
            // Decode base64 and decompress
            const compressed = Uint8Array.from(atob(compressedData), c => c.charCodeAt(0));
            const decompressed = pako.inflate(compressed, { to: 'string' });
            return JSON.parse(decompressed);
        } catch (error) {
            console.error("Error decompressing message:", error);
            return null;
        }
    }
    
    /**
     * Check if message is high priority
     */
    private isHighPriorityMessage(messageData: any): boolean {
        const highPriorityTypes = ['LOCK_CONFLICT', 'SYSTEM_ALERT', 'ERROR', 'URGENT'];
        return highPriorityTypes.includes(messageData.eventType) || 
               highPriorityTypes.includes(messageData.messageType);
    }
    
    /**
     * Update processing statistics
     */
    private updateProcessingStats(processingTime: number): void {
        this.stats.lastProcessingTime = processingTime;
        this.stats.avgMessageProcessingTime = 
            (this.stats.avgMessageProcessingTime + processingTime) / 2;
    }
    
    /**
     * Setup performance monitoring
     */
    private setupPerformanceMonitoring(): void {
        // Monitor for performance issues
        setInterval(() => {
            if (this.stats.avgMessageProcessingTime > 10) {
                console.warn("High message processing time detected:", this.stats.avgMessageProcessingTime);
            }
            
            if (this.messageQueue.length > 100) {
                console.warn("Message queue is getting large:", this.messageQueue.length);
            }
        }, 30000);
    }
    
    /**
     * Get subscription key for tracking
     */
    private getSubscriptionKey(topic: string, scope: any): string {
        return `${topic}_${scope.constructor.name}_${scope.id || 'default'}`;
    }
    
    /**
     * Get performance statistics
     */
    getStats(): any {
        return {
            ...this.stats,
            activeSubscriptions: this.topicSubscribers.size,
            queuedMessages: this.messageQueue.length,
            connectionState: this.connectionState$.value
        };
    }
    
    /**
     * Reset performance statistics
     */
    resetStats(): void {
        this.stats = {
            messagesReceived: 0,
            messagesProcessed: 0,
            connectionAttempts: 0,
            avgMessageProcessingTime: 0,
            lastProcessingTime: 0
        };
    }
    
    /**
     * Cleanup on service destruction
     */
    ngOnDestroy(): void {
        this.destroy$.next();
        this.destroy$.complete();
        
        // Clear intervals
        if (this.messageProcessingInterval) {
            clearInterval(this.messageProcessingInterval);
        }
        
        // Unsubscribe all
        this.topicSubscribers.forEach((subscriptionInfo) => {
            if (subscriptionInfo.subscriptionId) {
                subscriptionInfo.subscriptionId.unsubscribe();
            }
        });
        
        // Close WebSocket connection
        if (this.ws && this.connected) {
            this.ws.disconnect();
        }
        
        // Clear references
        this.topicSubscribers.clear();
        this.cdRefs.clear();
        this.messageQueue = [];
    }
}

// Supporting interfaces and types
interface SubscriptionInfo {
    topic: string;
    scope: any;
    options: SubscriptionOptions;
    subscriptionId: any;
    lastMessageTime: number;
    messageCount: number;
}

interface SubscriptionOptions {
    headers?: { [key: string]: string };
    batchProcessing?: boolean;
    changeDetectionStrategy?: 'OnPush' | 'Default';
    priority?: 'HIGH' | 'NORMAL' | 'LOW';
}

type ConnectionState = 'DISCONNECTED' | 'CONNECTING' | 'CONNECTED' | 'ERROR' | 'FAILED';

// Import pako for compression (would need to be added to package.json)
declare const pako: any;