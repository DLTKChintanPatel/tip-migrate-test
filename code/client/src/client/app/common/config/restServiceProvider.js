/**
 * Created by cmorton on 12/4/15.
 */
'use strict'

class RestServiceProvider {
    constructor() {
        this.baseUrl = 'localhost:8080/';
        this.apiPath = 'iframe/';
    }

    setApiPath(value) {
        this.apiPath = value;
    }

    setBaseUrl(url) {
        this.baseUrl = url;
    }

    $get() {
        return {
            getUrl: () => this.baseUrl+this.apiPath
        };
    }

}

export default RestServiceProvider;
