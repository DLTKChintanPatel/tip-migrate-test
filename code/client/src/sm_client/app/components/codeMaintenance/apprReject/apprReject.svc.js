// LINT_TAG 7EDE491216BACEBD99C7D63E301E434830CDDE11614F128955CA69C635931B25
'use strict';

class ApprRejectService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new ApprRejectService( dataService );
    }
}

ApprRejectService.factory.$inject = [ 'dataService' ];
export default ApprRejectService;