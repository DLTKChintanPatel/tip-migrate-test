// LINT_TAG 23C5FF135A52167E04E6646BA7741F913B9FC0943D3E96A7259C350F539BE3E6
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
