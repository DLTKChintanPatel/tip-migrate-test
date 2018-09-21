// LINT_TAG 484CC42468CDDC8E83F5639F38C3EE4FFA049C4105274E1DE0912144DDB4D997
'use strict';

class ProgramToProjectRelationService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }
	
    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new ProgramToProjectRelationService( dataService );
    }
}

ProgramToProjectRelationService.factory.$inject = [ 'dataService' ];
export default ProgramToProjectRelationService;
