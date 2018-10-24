// LINT_TAG 36B2120BFBBA445BF6A7EFE3B5B3BA544941AF1318B33C8BF81FFDEF763AF7FF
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
