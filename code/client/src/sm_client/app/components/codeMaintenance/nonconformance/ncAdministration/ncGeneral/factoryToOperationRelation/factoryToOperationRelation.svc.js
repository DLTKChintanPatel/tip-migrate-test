// LINT_TAG A889003221881B065B89B75795A89A7ACB4CBD5B6FCA65BA53CF4D65AC877DEB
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
