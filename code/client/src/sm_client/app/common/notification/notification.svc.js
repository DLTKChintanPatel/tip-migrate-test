export const protocol = 'ws';
export const baseURL  = 'localhost:8080/TipQAWeb/connect';

export class NotificationService {
    ws;

    constructor() {
        const s = new WebSocket(`${protocol}://${baseURL}`);
        this.ws = Stomp.over(s);

        this.ws.connect({}, () => {
            this.ws.subscribe('/user/queues/errors', message => {
                console.log(`Error ${message.body}`);
            })
        });
    }

    static factory() {
        return new NotificationService
    }

    subscribe(topic, cb) {
        return this.ws.subscribe(`/topics/${topic}`, cb)
    }

    prompt(){
        angular.element('#sfeModal').modal('show');
    }
}
