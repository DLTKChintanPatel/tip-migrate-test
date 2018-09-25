// LINT_TAG AD61C8A7F2DC27703C887AED95DF9B76A91E2B318B09DC17CC98C792A7EC0854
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
