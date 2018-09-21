// LINT_TAG 20050D25C273E6EEEEE221F3B291F419036625E0FA8A865C98B64E93DA732405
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
