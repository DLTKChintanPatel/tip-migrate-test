// LINT_TAG A9BDD91E61BE1234DBC37557C1856D44D71878ED56C8A95F62FC171C0207ADAB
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
