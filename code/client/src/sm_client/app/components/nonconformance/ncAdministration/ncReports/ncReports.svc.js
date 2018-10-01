// LINT_TAG 4BEB68A601CDB08B962C5F6A388B84F774CCA52352AE31B41248BFF52E2194E2
'use strict';

class NcReportsService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }
	
    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new NcReportsService( dataService );
    }
}

NcReportsService.factory.$inject = [ 'dataService' ];
export default NcReportsService;
