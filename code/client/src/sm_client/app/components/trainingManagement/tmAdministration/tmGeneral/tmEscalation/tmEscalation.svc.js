// LINT_TAG B1C1BF75FB149CCD029E66A6B7EC32CFE322C8718CD9F0B4C9709B98A3100087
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