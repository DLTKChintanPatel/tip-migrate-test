import { Observable } from 'rxjs';

export function firstValueFrom(observable: Observable<any>) {
    return observable.toPromise();
}
