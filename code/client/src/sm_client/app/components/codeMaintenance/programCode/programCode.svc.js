// LINT_TAG B8E63A8CF0E1AA8B33170E98B4A238AD9AD9D9E0B571BC8D06FBC9FABDB00D42
'use strict';

class ProgramCodeService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }
    
    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new ProgramCodeService( dataService );
    }
}

ProgramCodeService.factory.$inject = [ 'dataService' ];
export default ProgramCodeService;