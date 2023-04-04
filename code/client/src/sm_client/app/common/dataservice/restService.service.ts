import { Injectable } from "@angular/core";

@Injectable({
    providedIn: 'root',
})
export class RestService {
    baseUrl: string;
    apiPath: string;
    
    constructor() {
        this.baseUrl = '';
        this.apiPath = '';
    }

    setApiPath(value) {
        this.apiPath = value;
    }

    setBaseUrl(url) {
        this.baseUrl = url;
    }

    getUrl() {
        
    }

    $get() {
        return {
            getUrl: () => this.baseUrl+this.apiPath
        };
    }
}
