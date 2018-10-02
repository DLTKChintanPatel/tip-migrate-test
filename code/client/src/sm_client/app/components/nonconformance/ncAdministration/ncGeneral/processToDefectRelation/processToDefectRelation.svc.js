// LINT_TAG 4F414CC9A9723EDCB64C09D7993C80E0169BED4CCB2FD816D03BF55D0512CD29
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
