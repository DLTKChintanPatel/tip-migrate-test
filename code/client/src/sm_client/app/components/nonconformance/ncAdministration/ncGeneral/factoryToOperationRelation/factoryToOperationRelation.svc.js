// LINT_TAG 9D15D8F03D068E3C250FCF2C614EC2FDDBE07E716D432679BAD2D148742CE869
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
