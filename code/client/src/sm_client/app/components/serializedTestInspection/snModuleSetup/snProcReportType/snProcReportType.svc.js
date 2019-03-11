// LINT_TAG 451942D1A3D334AE4D2E129371D9A2BD16B4E238B09ACFD54DC8568063170DA8
'use strict';

class SnProcReportTypeService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new SnProcReportTypeService( dataService );
    }
}

SnProcReportTypeService.factory.$inject = [ 'dataService' ];
export default SnProcReportTypeService;
