// LINT_TAG B1E7FF1FA14ECC051328FAC0DA3212173B60CBA3F43DBC9B63AA2F293F8DC5B1
'use strict';

class TraceableElementTransactionsService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }
	
    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new TraceableElementTransactionsService( dataService );
    }
}

TraceableElementTransactionsService.factory.$inject = [ 'dataService' ];
export default TraceableElementTransactionsService;
