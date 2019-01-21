// LINT_TAG 51798B025813AFC5069D793911AD1CB4FFE73147BCE2BC4D0693C268E4FA10B4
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