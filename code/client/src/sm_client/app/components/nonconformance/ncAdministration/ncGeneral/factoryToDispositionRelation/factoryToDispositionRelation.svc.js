// LINT_TAG 4A55BF1CA774F28FFAA44B5955425D5161F8CF29BFFFFDE5B814C05E355890C1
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
