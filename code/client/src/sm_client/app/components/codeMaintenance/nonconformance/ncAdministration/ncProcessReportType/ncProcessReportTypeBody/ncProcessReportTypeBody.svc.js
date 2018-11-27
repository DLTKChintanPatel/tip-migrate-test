// LINT_TAG C73614F45716A4592C988931C30F8D4E6E047268CC63B0D592F694E7164B0B87
'use strict';

class ncProcessReportTypeBodyService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new ncProcessReportTypeBodyService(dataService);
    }
}

ncProcessReportTypeBodyService.factory.$inject = ['dataService'];
export default ncProcessReportTypeBodyService;