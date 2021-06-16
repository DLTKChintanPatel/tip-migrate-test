// LINT_TAG 76AB761E941ADB5BCA1695C9E7F8649385F878D6E9DF1FC6BF0CCF6E68397423
'use strict';

class RSKVoidService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new RSKVoidService( dataService );
    }
}

RSKVoidService.factory.$inject = [ 'dataService' ];
export default RSKVoidService;
