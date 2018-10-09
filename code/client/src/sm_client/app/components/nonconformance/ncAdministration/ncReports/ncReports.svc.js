// LINT_TAG 4519FF52BF53619AF4A36B3925DD8A557F021E912EC0B06AA0FA6E0B02421FC0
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
