// LINT_TAG 708C02C49C83534CC17262A544750C5CD8896BC26FC4DCFC15E077ADD79BEB99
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
