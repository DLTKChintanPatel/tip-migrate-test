// LINT_TAG 5AE5721C3AF0A38D1E5BAF428A341327DC5927689B4E2034F97ADE7FBAE2E939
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