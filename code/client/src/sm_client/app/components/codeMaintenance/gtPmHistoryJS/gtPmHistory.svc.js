// LINT_TAG F12CC70F9E949D4877C6D4B5CEF1BAECCAD95D4DF0B6DF81EEF1AF2F2F47E2D3
'use strict';

class gtPmHistoryService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    printGtPmHistoryReport(params) {
        return this.dataService.printGtPmHistoryReport(params);
    }

    static factory(dataService) {
        return new gtPmHistoryService(dataService);
    }
}

gtPmHistoryService.factory.$inject = ['dataService'];
export default gtPmHistoryService;