// LINT_TAG 358B18B84C8E0098A7B3383C6DE68E42FB8F7399FD30AAA24BA7C4F76E50E024
'use strict';

class ProcessToCommonRelationService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new ProcessToCommonRelationService( dataService );
    }
}

ProcessToCommonRelationService.factory.$inject = [ 'dataService' ];
export default ProcessToCommonRelationService;
