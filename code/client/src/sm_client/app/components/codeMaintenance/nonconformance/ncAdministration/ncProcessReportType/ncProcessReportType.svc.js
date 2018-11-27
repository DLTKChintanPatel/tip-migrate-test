// LINT_TAG 296609B8A14C2E9F19B9306FC99EC00D4F22C96DCC9848DBD6FC6625A36C9204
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
