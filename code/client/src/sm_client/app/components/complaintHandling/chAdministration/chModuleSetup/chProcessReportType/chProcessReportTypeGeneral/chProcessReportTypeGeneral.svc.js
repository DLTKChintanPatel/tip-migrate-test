// LINT_TAG 3A3381C2C54D2D60AE4658739137F9EDC0774575855DA58E39F21DBDEBAA0947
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