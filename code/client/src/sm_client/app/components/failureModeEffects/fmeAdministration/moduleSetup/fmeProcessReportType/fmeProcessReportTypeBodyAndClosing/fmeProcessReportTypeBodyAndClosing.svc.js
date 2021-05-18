// LINT_TAG D2CA92670A732DBC3659C13D8688C222291C78C861CD99DBE7CCFE2E74C62772
'use strict';

class FmeProcessReportTypeBodyAndClosingService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        return new FmeProcessReportTypeBodyAndClosingService(dataService);
    }
}

FmeProcessReportTypeBodyAndClosingService.factory.$inject = [ 'dataService' ];
export default FmeProcessReportTypeBodyAndClosingService;