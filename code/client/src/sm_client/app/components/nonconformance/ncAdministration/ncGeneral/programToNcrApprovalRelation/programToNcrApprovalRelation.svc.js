// LINT_TAG 9D05AF9DD489051795B6E4037B5F3D2386CA754476A3319F29EB23F84CFEF635
'use strict';

class ProgramToNcrApprovalRelationService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }
	
    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new ProgramToNcrApprovalRelationService( dataService );
    }
}

ProgramToNcrApprovalRelationService.factory.$inject = [ 'dataService' ];
export default ProgramToNcrApprovalRelationService;
