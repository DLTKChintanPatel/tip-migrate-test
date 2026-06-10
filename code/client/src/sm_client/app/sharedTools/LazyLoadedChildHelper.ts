import { signal } from '@angular/core';

export class LazyLoadedChildHelper<T> {
    private component: T;
    private contentResolveFn: (component: T) => any;

    // ✅ NEW - Public signal (use in migrated components)
    readonly isComponentLoaded = signal(false);

    // ⚠️ LEGACY - Backward compatible getter (for non-migrated code)
    get componentLoaded(): boolean {
        return this.isComponentLoaded();
    }

    loadComponent() {
        if(this.component) {
            this.isComponentLoaded.set(true);
            return Promise.resolve(this.component);
        }

        this.isComponentLoaded.set(true);
        return new Promise<T>(resolve => {
            this.contentResolveFn = resolve;
        });
    }

    componentSetter(e: T) {
        if(e && this.component != e && this.contentResolveFn) {
            this.contentResolveFn(e);
            this.contentResolveFn = null;
        } else if (!e) {
            this.isComponentLoaded.set(false);
        }
        this.component = e;
    }

    unloadComponent() {
        this.component = null;
        this.isComponentLoaded.set(false);
    }
}