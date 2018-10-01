// LINT_TAG B1EBCD52ECCA26700B1040451EBD2C330270880415D8DF394802891CA9884E20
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
