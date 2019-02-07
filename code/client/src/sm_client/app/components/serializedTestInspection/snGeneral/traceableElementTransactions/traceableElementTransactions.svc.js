// LINT_TAG 9C4D570BE9900061005D2B0EB2E7E9B3E403CCCACC5A3487576EC4EE413D8405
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
