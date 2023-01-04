import { Observable } from 'rxjs';

export function firstValueFrom<T>(observable: Observable<T>): Promise<T> {
    return observable.toPromise();
}
