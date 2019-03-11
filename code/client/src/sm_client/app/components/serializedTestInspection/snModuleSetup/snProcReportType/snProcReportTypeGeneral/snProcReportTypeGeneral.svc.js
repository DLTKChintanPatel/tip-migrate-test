// LINT_TAG D9F7BE99D8A255E07623D3AA0B28F12678032E36D5D8A577A4B4376448F8DFE
'use strict';

class snProcReportTypeGeneralService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new snProcReportTypeGeneralService( dataService );
    }
}

snProcReportTypeGeneralService.factory.$inject = [ 'dataService' ];
export default snProcReportTypeGeneralService;
