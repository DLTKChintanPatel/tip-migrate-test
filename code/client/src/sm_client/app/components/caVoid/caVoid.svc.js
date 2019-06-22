// LINT_TAG E2599BF808066025E595D9BDC04B110D982262EEBA2ACFEEBB7754F7055EC114
'use strict';

class CaVoidService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }
	
    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new CaVoidService( dataService );
    }
}

CaVoidService.factory.$inject = [ 'dataService' ];
export default CaVoidService;
