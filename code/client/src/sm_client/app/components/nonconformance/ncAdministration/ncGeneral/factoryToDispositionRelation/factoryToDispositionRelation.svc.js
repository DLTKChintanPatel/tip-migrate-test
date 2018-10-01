// LINT_TAG 4716A40881135BB188AA385021D1EE0111C0733A3925D76644A1184BDF97DBF5
'use strict';

class FactoryToDispositionRelationService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }
	
    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new FactoryToDispositionRelationService( dataService );
    }
}

FactoryToDispositionRelationService.$inject = [ 'dataService' ];
export default FactoryToDispositionRelationService;
