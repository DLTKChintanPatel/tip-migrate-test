// LINT_TAG 9412DDBC42DF64CF0BDF0A1492A8259312D9867298C2907A773C53CCC3919E99
'use strict';

class CaReportsService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }
	
    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new CaReportsService( dataService );
    }
}

CaReportsService.factory.$inject = [ 'dataService' ];
export default CaReportsService;
