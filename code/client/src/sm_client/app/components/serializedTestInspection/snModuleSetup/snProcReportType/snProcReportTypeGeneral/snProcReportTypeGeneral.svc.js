// LINT_TAG 13848DC7B6F1090A4FD61D323EF2BE1778634FBA0330403B3EBCE302D5BFF859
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
