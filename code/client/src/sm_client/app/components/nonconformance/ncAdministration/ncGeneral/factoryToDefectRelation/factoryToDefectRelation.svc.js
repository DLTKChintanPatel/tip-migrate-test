// LINT_TAG D4655BA700E0FE54F6B66A7092BE25C1EED8254F9A14AEC5E39051232DC85B5D
'use strict';

class FactoryToDefectRelationService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }
	
    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new FactoryToDefectRelationService( dataService );
    }
}

FactoryToDefectRelationService.factory.$inject = [ 'dataService' ];
export default FactoryToDefectRelationService;
