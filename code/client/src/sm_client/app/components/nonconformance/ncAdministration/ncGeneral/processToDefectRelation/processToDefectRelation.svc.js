// LINT_TAG CD89A7CC1E617285BB3726F53DB31AB1D5AFA441D3596E64DD1BD15BE3E6DC3D
'use strict';

class ProcessToDefectRelationService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }
	
    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new ProcessToDefectRelationService( dataService );
    }
}

ProcessToDefectRelationService.factory.$inject = [ 'dataService' ];
export default ProcessToDefectRelationService;
