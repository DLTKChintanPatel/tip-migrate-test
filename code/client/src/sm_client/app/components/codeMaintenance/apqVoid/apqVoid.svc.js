// LINT_TAG EF9A87436211E5A4CF9B56B7AC6445D021D3EC4447EFE6D37B0B0DAE9C2ED21
'use strict';

class APQVoidService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new APQVoidService( dataService );
    }
}

APQVoidService.factory.$inject = [ 'dataService' ];
export default APQVoidService;
