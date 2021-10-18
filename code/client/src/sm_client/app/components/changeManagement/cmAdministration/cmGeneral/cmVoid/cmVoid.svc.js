// LINT_TAG 5D1E8B425322A6422C794C0BFFB852C81410F271A41C49E1740A048F4C6E4394
'use strict';

class CmVoidService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new CmVoidService( dataService );
    }
}

CmVoidService.factory.$inject = [ 'dataService' ];
export default CmVoidService;
