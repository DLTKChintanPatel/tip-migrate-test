// LINT_TAG 9DACD0575726E0B3C2FDD1EE324524CA4210437FB49631799C0F648282926C7D
export var protocol = 'ws';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';
// export const baseURL = 'localhost:8080/TipQAWeb/connect';
import Stomp from 'stompjs';

@Injectable({
    providedIn: 'root',
})
export class NotificationService {
    ws: any;
    connected: boolean;
    TopicSubscibers: any;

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

    connect() {
        console.log("Websocket: ready to connect");
        this.ws.connect({}, () => {
            console.log("Websocket: connection success");
            this.connected = true;
            let length = this.TopicSubscibers.length;
            for (let i = 0; i < length; i++) {
                this.topicSubscribe(this.TopicSubscibers[i].topic,
                    this.TopicSubscibers[i].scope);
            }
        }, (error) => {
            console.log("Websocket: connection failed :" + error);
        });
    }

    isOpen() {
        return this.ws.ws.readyState === this.ws.ws.OPEN;
    }

    unsubscribeTopicIfAlreadySubscribed(topic) {
        let temp = [];
        temp = this.TopicSubscibers.filter(item=>item.topic!=topic);
        let index = this.TopicSubscibers.findLastIndex(item=>item.topic==topic);
        if (index != -1) {
            this.unsubscribe(this.TopicSubscibers[index].topic, this.TopicSubscibers[index].scope);
            this.TopicSubscibers = temp;
        }
    }

    subscribe(topic, scope) {
        this.unsubscribeTopicIfAlreadySubscribed(topic);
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
}
