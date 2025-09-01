export class LazyLoadedChildHelper<T> {
    private component: T;
    componentLoaded: boolean = false;
    private, contentResolveFn: (component: T) => any;

    loadComponent() {
        if(this.componentLoaded && this.component) {
            return Promise.resolve(this.component);
        }
        this.componentLoaded = true;
        return new Promise<T>(resolve => this.contentResolveFn = resolve);
    }

    componentSetter(e: T) {
        if(e && this.component != e && this.contentResolveFn) {
            this.contentResolveFn(e);
            this.contentResolveFn = null;
        } else if (!e) {
            this.componentLoaded = false;
        }
        this.component = e;
    }

    unloadComponent() {
        this.component = null;
        this.componentLoaded = false;
    }
}