import { AppEvent } from "./event.class";
import { Subject, Observable } from 'rxjs';
import { filter } from 'rxjs/operators';

export class EventQueueService<T,R> {

  private eventBroker = new Subject<AppEvent<T,R>>();

  on(eventType: T): Observable<AppEvent<T,R>> {
    return this.eventBroker.pipe(filter(event => event.type === eventType));
  }

  private dispatch(event: AppEvent<T,R>): void {
    this.eventBroker.next(event);
  }

  dispatchEvent(eventType: T, payload?: R): void {
      this.dispatch(new AppEvent(eventType, payload));
  }
}
