import { signal } from '@angular/core';

/**
 * Makes a plain object property reactive via Proxy + Angular signal.
 * Any write to obj[key] increments refreshDataSource → OnPush components re-render automatically.
 * Resets (= {}) clear the underlying data without replacing the Proxy reference.
 */
export function setPropSignalTrigger<T extends object>(host: T, propertyName: keyof T): void {
    const refreshDataSource = signal(0);
    const target: any = {};

    const proxy = new Proxy(target, {
        get: (t, p, r) => (refreshDataSource(), Reflect.get(t, p, r)),
        set: (t, p, v, r) => {
            const result = Reflect.set(t, p, v, r);
            refreshDataSource.update(v => v + 1);
            return result;
        }
    });

    Object.defineProperty(host, propertyName, {
        get: () => proxy,
        set: (newValue: any) => {
            for (const key of Object.keys(target)) delete target[key];
            if (newValue && typeof newValue === 'object') Object.assign(target, newValue);
            refreshDataSource.update(v => v + 1);
        },
        enumerable: true,
        configurable: true
    });
}
