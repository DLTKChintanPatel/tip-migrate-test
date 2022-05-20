import { AppEventType } from "./event.type";
import { AppEvent } from "./app.event.class";
import { Subject, Observable } from 'rxjs';
import { filter } from 'rxjs/operators';


export class EventQueueService {

  private eventBroker = new Subject<AppEvent<any>>();

  on(eventType: AppEventType): Observable<AppEvent<any>> {
    return this.eventBroker.pipe(filter(event => event.type === eventType));
  }

  dispatch<T>(event: AppEvent<T>): void {
    this.eventBroker.next(event);
  }

}