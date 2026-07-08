export var protocol = 'ws';
import { Injectable, OnDestroy, inject } from '@angular/core';
import { FeatureFlagService } from '../featureFlag/featureFlag.service';
import { FeatureFlagKeys } from '../featureFlag/feature-flag-keys';
import { environment } from '../../../../environments/environment';
// export const baseURL = 'localhost:8080/TipQAWeb/connect';
import Stomp from 'stompjs';

@Injectable({
    providedIn: 'root',
})
export class NotificationService implements OnDestroy {
    ws: any;
    connected: boolean;
    // Array to track all subscribers for proper cleanup
    TopicSubscibers: any[];
    // TFS 2630672 — gates pruning destroyed-scope subscriptions on reconnect; also read by
    // ReceivingInspectionCommonController (which has no injection context of its own).
    readonly featureFlagService = inject(FeatureFlagService);
    private readonly mfgRoutingRoutes = [
        'MdManufacturingPlanRoutingRoute',
        'MdManufacturingPlanRoutingOpStep',
        'MdManufacturingPlanRoutingApprovals',
        'mdManufacturingPlanRouting'
    ];
    constructor() {
        let host = window.location.host;
        host = environment.production ? host: 'localhost:8080';
        let fullPath = window.location.pathname;
        let pathPrefix = fullPath.substring(0, fullPath.indexOf("/TipQAWeb"));   //+CSCO+0075676763663A2F2F31302E302E312E313338++/TipQAWeb/views/index.spa.html#!/app/dashboard
        host = pathPrefix ? host + pathPrefix : host;
        let baseURL = host + '/TipQAWeb/connect';
        protocol = window.location.protocol == 'https:' ? 'wss' : 'ws';
        const s = new WebSocket(`${protocol}://${baseURL}`);
        s.onerror = () =>         {
            console.log("Error in websocket connection");
            this.connect();
        };
        s.onclose = () => {
            console.log("Websocket connection closed");
            this.connect();
        };
        this.ws = Stomp.over(s);
        // Add the following if you need automatic reconnect (delay is in milli seconds)
        this.ws.reconnect_delay = 5000;

        this.connected = false;
        this.TopicSubscibers = [];

        this.connect();
    }

    connect(): void {
        this.ws.connect({}, () => {
            console.log("Websocket: connection success");
            this.connected = true;
            // TFS 2630672 (feature-flagged): Prune subscriptions whose owning scope has been
            // destroyed (isActive === false) so we don't re-arm stale topics on reconnect and leak
            // notifications such as an RI record-lock popup surfacing while the user is on another
            // module. Disabled → original behavior (all tracked topics re-subscribed on reconnect).
            if (this.featureFlagService.isEnabled(FeatureFlagKeys.RI_LOCK_CLEANUP_ON_DESTROY)) {
                this.TopicSubscibers = this.TopicSubscibers.filter(
                    sub => !(sub.scope && sub.scope.isActive === false)
                );
            }
            let length = this.TopicSubscibers.length;
            for (let i = 0; i < length; i++) {
                this.topicSubscribe(this.TopicSubscibers[i].topic,
                    this.TopicSubscibers[i].scope);
            }
        }, (error) => {
            console.log("Websocket: connection failed :" + error);
        });
    }

    isOpen(): boolean {
        return this.ws.ws.readyState === this.ws.ws.OPEN;
    }
    
    subscribe(topic: string, scope: any): void {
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

    topicSubscribe(topic: string, scope: any): void {
        const domain = this.getDomainForScope(scope);
        let subscriptionId = this.ws.subscribe(`/topics/${topic}`, (data) => {
            console.log("Websocket: subscribed");
            scope.onNotificationArrived(JSON.parse(data.body), topic, domain);
        });
        let sub = this.getSubscription(topic, scope);
        if (sub) {
            sub.subscriptionId = subscriptionId;
        }
    }

    unsubscribe(topic: string, scope: any): void {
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

    getSubscription(topic: string, scope: any): any {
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

    getDomainForScope(scope: any): any {
        if (this.mfgRoutingRoutes.includes(scope.name)) {
            return scope.mfgRoutingDomain;
        }
        return scope.domain;
    }
    
    // MEMORY LEAK FIX: Implement unsubscribeAll method for component cleanup
    /**
     * Unsubscribes a specific scope from all topics it has subscribed to.
     * Components should call this in their ngOnDestroy to prevent memory leaks.
     * @param scope The component scope that's being destroyed
     */
    unsubscribeAll(scope: any): void {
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
    
    // MEMORY LEAK FIX: Implement OnDestroy for service cleanup
    /**
     * Service cleanup when the application is destroyed.
     * Cleans up all subscriptions and disconnects the WebSocket.
     */
    ngOnDestroy(): void {
        // Clean up all subscriptions
        if (this.TopicSubscibers && this.TopicSubscibers.length > 0) {
            const subscribers = [...this.TopicSubscibers];
            subscribers.forEach(sub => {
                if (sub && sub.subscriptionId) {
                    sub.subscriptionId.unsubscribe(sub.subscriptionId.id);
                }
            });
            this.TopicSubscibers = [];
        }
        
        // Disconnect the WebSocket
        if (this.ws && this.connected) {
            try {
                this.ws.disconnect();
            } catch (e) {
                console.error('Error during WebSocket disconnect:', e);
            }
        }
    }
}
