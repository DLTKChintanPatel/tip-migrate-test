// LINT_TAG EF9A87436211E5A4CF9B56B7AC6445D021D3EC4447EFE6D37B0B0DAE9C2ED21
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
