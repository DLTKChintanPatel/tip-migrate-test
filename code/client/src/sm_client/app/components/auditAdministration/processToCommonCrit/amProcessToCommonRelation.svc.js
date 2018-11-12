// LINT_TAG 62225A1EB43191BFD523BC8C1E29EC0C53EDE629DF78A11E2F677E5AA5DFF0ED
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
