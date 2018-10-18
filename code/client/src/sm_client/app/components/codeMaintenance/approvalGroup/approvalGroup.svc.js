// LINT_TAG 201AD679A05D66D70B22DBE08210A57EA20B4B66A4BF916BF56C6581DFF941A3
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
