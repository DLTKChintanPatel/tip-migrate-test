// LINT_TAG 20B54D8145E8E79752D287EBC2FAC027F2E2EC8AF4E768D204ECEFB5A0F9B2B7
'use strict';

class ChProcessReportTypeBodyAndClosingService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getMemoText(params) {
        return this.dataService.getMemo(params).then(result => result.data);
    }

    static factory(dataService) {
        return new ChProcessReportTypeBodyAndClosingService(dataService);
    }
}

ChProcessReportTypeBodyAndClosingService.factory.$inject = ['dataService'];
export default ChProcessReportTypeBodyAndClosingService;