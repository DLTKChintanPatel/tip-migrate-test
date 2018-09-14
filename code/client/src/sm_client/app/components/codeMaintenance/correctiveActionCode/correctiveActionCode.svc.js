// LINT_TAG A63AE902ED80832CF6C235395A1E9F12950DD7056B7A8B926C89CF9A8FB3D182
'use strict';

class CorrectiveActionCodeService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }
    
    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new CorrectiveActionCodeService( dataService );
    }
}

CorrectiveActionCodeService.factory.$inject = [ 'dataService' ];
export default CorrectiveActionCodeService;