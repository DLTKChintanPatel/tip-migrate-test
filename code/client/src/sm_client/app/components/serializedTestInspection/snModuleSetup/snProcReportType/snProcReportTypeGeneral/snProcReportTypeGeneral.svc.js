// LINT_TAG F96D00E0F4810AF41BC03A3A3827359C04FA92174E4D7C76B83DCADB777E7A4E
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
