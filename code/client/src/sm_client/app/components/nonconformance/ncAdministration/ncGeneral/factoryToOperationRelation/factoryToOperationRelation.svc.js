// LINT_TAG E0146A5EE83D2DDEE479CD0CE82A123619E61EFC0CA9D0AE1E7327032244CCB0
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
