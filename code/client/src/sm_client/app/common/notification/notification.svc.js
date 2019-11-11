// LINT_TAG 3167E4E0EA868A883C1C9EB3908681796ACABE60355931911190C2B5FABBA7F2
export var protocol = 'ws';
// export const baseURL = 'localhost:8080/TipQAWeb/connect';
import Stomp from 'stompjs';

export class NotificationService {
    constructor() {
        let host = window.location.host;
        host = host == 'localhost:3000' ? 'localhost:8080' : host;
        let baseURL = host + '/TipQAWeb/connect';
        protocol = window.location.protocol == 'https:' ? 'wss' : 'ws';
        const s = new WebSocket(`${protocol}://${baseURL}`);
        s.onerror = () =>         {
            this.connect();
        };
        s.onclose = () => {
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
        this.ws.connect({}, () => {
            this.connected = true;
            let length = this.TopicSubscibers.length;
            for (let i = 0; i < length; i++) {
                this.topicSubscribe(this.TopicSubscibers[i].topic,
                    this.TopicSubscibers[i].scope);
            }
        });
    }

    isOpen() { 
        return this.ws.ws.readyState === this.ws.ws.OPEN;
    }

    subscribe(topic, scope) {
        this.TopicSubscibers.push({ "topic": topic, "scope": scope });
        if (this.connected && this.isOpen()) {
            this.topicSubscribe(topic, scope);
        } else {
            this.ws.connect({}, () => {
                this.topicSubscribe(topic, scope);
            });
        }
    }

    topicSubscribe(topic, scope) {
        let subscriptionId = this.ws.subscribe(`/topics/${topic}`, (data) => {
            scope.onNotificationArrived(JSON.parse(data.body));
        });
        let sub = this.getSubscription(topic, scope);
        if (sub) {
            sub.subscriptionId = subscriptionId;
        }
    }

    unsubscribe(topic, scope) {
        let sub = this.getSubscription(topic, scope);
        if (sub && sub.subscriptionId) {
            sub.subscriptionId.unsubscribe(sub.subscriptionId.id);
        }
    }

    getSubscription(topic, scope) {
        let length = this.TopicSubscibers.length;
        for (let i = 0; i < length; i++) {
            if (this.TopicSubscibers[i].topic == topic) {
                if (this.TopicSubscibers[i].scope.name && scope.name) {
                    if (this.TopicSubscibers[i].scope.name == scope.name) {
                        return this.TopicSubscibers[i];
                    }
                } else {
                    return this.TopicSubscibers[i];
                }
            }
        }
    }

    static factory() {
        return new NotificationService();
    }
}
