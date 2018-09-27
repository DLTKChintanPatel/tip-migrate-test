// LINT_TAG AA8345A9AFF645D9DB1DEE0B68352AD7D1C56CE6103AC3B832A0C37F75B467C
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
