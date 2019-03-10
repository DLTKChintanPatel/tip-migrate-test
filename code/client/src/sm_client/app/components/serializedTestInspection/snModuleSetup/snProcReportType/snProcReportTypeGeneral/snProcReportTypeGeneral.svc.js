// LINT_TAG D18F84C5B32FE184B3998ECC12D678D4E1851D6A8CFD626A095181C9F5149584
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
