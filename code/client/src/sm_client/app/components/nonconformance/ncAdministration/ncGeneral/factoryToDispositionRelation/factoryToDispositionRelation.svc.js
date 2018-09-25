// LINT_TAG 25D4D10BC472418727DB87D4170F04D2F9FE195681CC8EE7082334A689581BE2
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
