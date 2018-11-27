// LINT_TAG 325B9DE244068008BD1216850FB1DEFDFCF77E8102F3B458891DFB6527E9C521
'use strict';

class DMEscalationService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }
	
    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new DMEscalationService( dataService );
    }
}

DMEscalationService.factory.$inject = [ 'dataService' ];
export default DMEscalationService;
