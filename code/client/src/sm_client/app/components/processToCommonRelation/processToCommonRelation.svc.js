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
