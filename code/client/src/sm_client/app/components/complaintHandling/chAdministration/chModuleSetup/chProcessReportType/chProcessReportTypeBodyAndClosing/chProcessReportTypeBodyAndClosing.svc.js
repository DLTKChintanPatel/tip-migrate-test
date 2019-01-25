// LINT_TAG 4B152310CA7BB6EC0F9E43185AC7117A085945520B6BB30EE22D0427E19D8E38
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