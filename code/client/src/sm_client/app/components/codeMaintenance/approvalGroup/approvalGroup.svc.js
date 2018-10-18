// LINT_TAG FB635F8536C195F05A4D31EBEAE3846BF6E1A12691771C8F7388639ED6206ACC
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
