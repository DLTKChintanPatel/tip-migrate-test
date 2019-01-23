// LINT_TAG 686E11EFB816AED4A88F4BB788271D6631180F2CDCFF4EC521A432F4A65150A9
'use strict';

class ChEscalationService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }
    
    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new ChEscalationService( dataService );
    }
}

ChEscalationService.factory.$inject = [ 'dataService' ];
export default ChEscalationService;