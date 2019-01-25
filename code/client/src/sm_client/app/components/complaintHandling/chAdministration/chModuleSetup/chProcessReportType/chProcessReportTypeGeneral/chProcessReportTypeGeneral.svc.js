// LINT_TAG 556D1DF0173B1C8493BD52072DE06628071346B2C231A319689AFD2C6D704D60
'use strict';

class ChProcessReportTypeGeneralService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        return new ChProcessReportTypeGeneralService(dataService);
    }
}

ChProcessReportTypeGeneralService.factory.$inject = ['dataService'];
export default ChProcessReportTypeGeneralService;