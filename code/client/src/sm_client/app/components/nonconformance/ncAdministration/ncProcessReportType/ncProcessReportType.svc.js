// LINT_TAG 69FB7764893761805D5595360F452DFB30740E342AEE0102E0CF6BC79D77F5A1
'use strict';

class NcProcessReportTypeService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }
	
    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new NcProcessReportTypeService( dataService );
    }
}

NcProcessReportTypeService.factory.$inject = [ 'dataService' ];
export default NcProcessReportTypeService;
