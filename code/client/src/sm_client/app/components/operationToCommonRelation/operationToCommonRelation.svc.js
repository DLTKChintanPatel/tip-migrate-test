'use strict';

class OperationToCommonRelationService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new OperationToCommonRelationService( dataService );
    }
}

OperationToCommonRelationService.factory.$inject = [ 'dataService' ];
export default OperationToCommonRelationService;
