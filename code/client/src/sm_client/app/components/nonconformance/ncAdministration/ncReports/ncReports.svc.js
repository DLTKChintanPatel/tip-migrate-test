// LINT_TAG AA5EB655C7D50F420315D77783077ACE0C29779730BE20D254FAFF43E9D1E2A0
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
