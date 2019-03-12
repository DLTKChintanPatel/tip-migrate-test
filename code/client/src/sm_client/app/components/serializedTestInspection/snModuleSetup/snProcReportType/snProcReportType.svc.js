// LINT_TAG 1463EA2DA21E070F88B52452C281605E895987518EFE3D5DDB717AD7B4C51867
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
