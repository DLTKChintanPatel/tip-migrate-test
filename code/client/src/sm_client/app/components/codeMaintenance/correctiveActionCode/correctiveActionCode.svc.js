// LINT_TAG 80A343C3D0C8A48E2E41AE6103B18EF8B15641C4C4F9A5D68CC8058A2D4BE9CA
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