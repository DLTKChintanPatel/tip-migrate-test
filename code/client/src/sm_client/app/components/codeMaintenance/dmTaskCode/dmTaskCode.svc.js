// LINT_TAG 182C9BB83DE33806E75E8E2BBABACE698A1314B2A55D2A6D128E0CD01A150367
'use strict';

class DMTaskCodeService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }
    
    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new DMTaskCodeService( dataService );
    }
}

DMTaskCodeService.factory.$inject = [ 'dataService' ];
export default DMTaskCodeService;