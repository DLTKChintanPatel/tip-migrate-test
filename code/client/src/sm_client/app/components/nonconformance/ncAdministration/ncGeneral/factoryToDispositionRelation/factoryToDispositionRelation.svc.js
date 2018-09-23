// LINT_TAG 501344C75FE94A26200744C047E3902862D24926DE77F3C2AEEC6BD48C5AE7A5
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
