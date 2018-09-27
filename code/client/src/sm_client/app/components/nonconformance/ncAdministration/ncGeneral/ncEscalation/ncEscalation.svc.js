// LINT_TAG D125058FC310E272CA710659DB096FB67D5E146AE1D7CA34C1EAE24EB37CBD91
'use strict';

class NcEscalationService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }
	
    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new NcEscalationService( dataService );
    }
}

NcEscalationService.factory.$inject = [ 'dataService' ];
export default NcEscalationService;
