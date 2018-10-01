// LINT_TAG 82C892A4F259631517629A68C22CF5FA0D783C000D6046EEDFE5ED2B50E7C223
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
