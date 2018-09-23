// LINT_TAG 56532968E150E189037BA47663EB8FAB672EC7FC829BAC53E8662A77E71A767C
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
