// LINT_TAG B6E1CF6FA2C6DFF07E1D0C6AEADB6B3D35DD2257A75E7E73C200D7C66A56EB9C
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
