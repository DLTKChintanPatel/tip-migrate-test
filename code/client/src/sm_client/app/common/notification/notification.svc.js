// LINT_TAG 74BF241E3E54AA773D795AC0F7D10379C5F8BE82E553CE58100F05634F0A9E4F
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

    subscribe(topic, scope) {
        this.TopicSubscibers.push({ "topic": topic, "scope": scope });
        if (this.connected) {
            this.topicSubscribe(topic, scope);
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
            if (this.TopicSubscibers[i].topic == topic &&
                angular.equals(this.TopicSubscibers[i].scope, scope)) {
                return this.TopicSubscibers[i];
            }
        }
    }

    static factory() {
        return new NotificationService();
    }
}
