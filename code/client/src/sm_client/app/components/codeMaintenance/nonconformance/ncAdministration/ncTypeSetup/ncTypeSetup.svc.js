// LINT_TAG 18C8637C1EB32F85DC8A1EAA07F55FAC35085A9BEB487BB0F6D66E2633C44A9D
'use strict';

class NcTypeSetupService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }
	
    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new NcTypeSetupService( dataService );
    }
}

NcTypeSetupService.factory.$inject = [ 'dataService' ];
export default NcTypeSetupService;
