// LINT_TAG 8191FE5759FC98C3EACDD8414B56CF9A9112D819540F033D2F75E4A23B603F2A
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