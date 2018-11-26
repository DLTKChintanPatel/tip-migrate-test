// LINT_TAG 88DC1531C56CB2B67B2601F09FC9FF3CE052F7820F73A130FB648874234770C9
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
