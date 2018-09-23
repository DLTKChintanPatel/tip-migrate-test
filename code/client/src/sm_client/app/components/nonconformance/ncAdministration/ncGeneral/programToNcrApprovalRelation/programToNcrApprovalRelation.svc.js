// LINT_TAG EA991975C9E1281A96FF97D374877B6419841B8F54F82E3BEF48984688A49640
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
