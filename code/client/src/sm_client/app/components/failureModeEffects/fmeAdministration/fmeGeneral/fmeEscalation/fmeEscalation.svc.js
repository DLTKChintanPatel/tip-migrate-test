// LINT_TAG CCECD0602A7CD83CCA64F653197BD78C3E9385CFA853B469A4683177CC0F7CF4
'use strict';

class FMEEscalationService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new FMEEscalationService( dataService );
    }
}

FMEEscalationService.factory.$inject = [ 'dataService' ];
export default FMEEscalationService;
