// LINT_TAG 83BFE7D936D5F7FC25EE9ACF59567588B8917B672FB577B445B41022A28701AB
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
