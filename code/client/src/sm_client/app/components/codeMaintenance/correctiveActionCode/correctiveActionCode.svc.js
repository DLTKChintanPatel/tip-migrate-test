// LINT_TAG 91B08DFC5D6F8087C93BD66168F16FED3F1D0AFD01894F23B4A8475F79B9CF20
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