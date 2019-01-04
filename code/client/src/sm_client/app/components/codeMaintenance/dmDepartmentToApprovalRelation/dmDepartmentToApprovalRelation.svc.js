// LINT_TAG 54C0B63548299BAC37D2210C64A19FCAC6660FFF999BFE52358C6FB38B7D7E06
'use strict';

class DMDepartmentToApprovalRelationService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }
	
    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new DMDepartmentToApprovalRelationService( dataService );
    }
}

DMDepartmentToApprovalRelationService.factory.$inject = [ 'dataService' ];
export default DMDepartmentToApprovalRelationService;
