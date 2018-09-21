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
