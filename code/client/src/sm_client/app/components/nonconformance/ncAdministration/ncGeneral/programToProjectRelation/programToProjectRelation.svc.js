// LINT_TAG AC372321756F0F4FCBF2D44B1983E6C0F39ABED65BD21D370E65CD91853F8B14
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
