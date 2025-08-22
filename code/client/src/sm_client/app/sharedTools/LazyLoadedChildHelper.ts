export class LazyLoadedChildHelper<T> {
    private component: T;
    componentLoaded: boolean = false;
    private contentResolveFn: (component: T) => any;

    loadComponent() {
        if(this.componentLoaded && this.component) {
            return Promise.resolve(this.component);
        }
        if (!this.contentResolveFn) {
            // Create new promise and store resolver function
            return new Promise<T>(resolve => {
                this.contentResolveFn = resolve;
                // Only set componentLoaded to true when component is actually set in componentSetter
            });
        }
        // Return existing promise if resolver function already exists
        return new Promise<T>(resolve => {
            // Store the new resolve function - this handles multiple concurrent loadComponent calls
            const originalResolver = this.contentResolveFn;
            this.contentResolveFn = (component: T) => {
                originalResolver(component);
                resolve(component);
            };
        });
    }

    componentSetter(e: T) {
        if(e && this.component != e && this.contentResolveFn) {
            this.componentLoaded = true;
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