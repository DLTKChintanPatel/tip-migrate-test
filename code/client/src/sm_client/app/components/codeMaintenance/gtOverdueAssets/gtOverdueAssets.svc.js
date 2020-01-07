// LINT_TAG F12CC70F9E949D4877C6D4B5CEF1BAECCAD95D4DF0B6DF81EEF1AF2F2F47E2D3
'use strict';

class gtOverdueAssetsService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    printgtOverdueAssetsReport(params) {
        return this.dataService.printgtOverdueAssetsReport(params);
    }

    static factory(dataService) {
        return new gtOverdueAssetsService(dataService);
    }
}

gtOverdueAssetsService.factory.$inject = ['dataService'];
export default gtOverdueAssetsService;