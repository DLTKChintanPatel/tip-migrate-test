// LINT_TAG D5CEF24634B82DC8BC18B1A718685CFC25FA8C2F1F7D668D3CFAF1B3FE813B01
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
