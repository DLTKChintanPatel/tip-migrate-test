// LINT_TAG E84624D4BFA6BBBF4BF4D8D4DD0D1E43F817FE387DF4B871529DA6F5E8A62AF8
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
