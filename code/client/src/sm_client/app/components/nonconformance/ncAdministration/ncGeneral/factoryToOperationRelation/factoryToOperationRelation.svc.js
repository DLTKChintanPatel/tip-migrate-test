'use strict';

class FactoryToOperationRelationService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }
	
    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new FactoryToOperationRelationService( dataService );
    }
}

FactoryToOperationRelationService.$inject = [ 'dataService' ];
export default FactoryToOperationRelationService;
