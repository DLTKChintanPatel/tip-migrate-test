// LINT_TAG 900496DC46F707D747E9098EFE748A9415064C13EC21495AF5F4E71096249E50
'use strict';

class TmEscalationService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }
    
    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new TmEscalationService( dataService );
    }
}

TmEscalationService.factory.$inject = [ 'dataService' ];
export default TmEscalationService;