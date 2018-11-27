// LINT_TAG CEA43C4D047374E2005A606D68080AB03594D1F9830ED3C141B5493C8893A0F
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
