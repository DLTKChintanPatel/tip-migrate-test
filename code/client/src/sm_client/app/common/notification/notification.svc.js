// LINT_TAG 62F5D4C7C6A98B55F811A6933174D495BE91CD9D93AF78A8B5088E85F1A3361F
export const protocol = 'ws';
export const baseURL = 'localhost:8080/TipQAWeb/connect';
import Stomp from 'stompjs';

export class NotificationService {
    constructor() {
        const s = new WebSocket(`${protocol}://${baseURL}`);
        s.onerror = () =>         {
            this.connect();
        };
        s.onclose = () => {
            this.connect();
        };
        this.ws = Stomp.over(s);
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
