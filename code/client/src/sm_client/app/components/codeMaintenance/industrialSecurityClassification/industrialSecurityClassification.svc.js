// LINT_TAG 277B9EA8A2E2CDA556B02FEEB7FAED323C13EB005563BDD876679209FB1CEA85
'use strict';

class IndustrialSecurityClassificationService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new IndustrialSecurityClassificationService( dataService );
    
    
        }
    
}

IndustrialSecurityClassificationService.factory.$inject = [ 'dataService' ];
export default IndustrialSecurityClassificationService;
