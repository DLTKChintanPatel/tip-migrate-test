// LINT_TAG 9758447ABFDB0CEBCE61473CAFA4ED4D6D679206CD635C4EEBA4DFCD2681EA8B
'use strict';

class ApprovalGroupService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new ApprovalGroupService( dataService );
    }
}

ApprovalGroupService.factory.$inject = [ 'dataService' ];
export default ApprovalGroupService;
