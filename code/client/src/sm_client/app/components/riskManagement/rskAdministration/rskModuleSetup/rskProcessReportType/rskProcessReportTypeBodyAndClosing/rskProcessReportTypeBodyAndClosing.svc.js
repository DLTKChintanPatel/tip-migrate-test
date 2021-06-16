// LINT_TAG B428B76D10F8DAB4DF1C968725E0AAB7B638BDF1B706E33825F100223297775F
'use strict';

class RskProcessReportTypeBodyAndClosingService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        return new RskProcessReportTypeBodyAndClosingService(dataService);
    }
}

RskProcessReportTypeBodyAndClosingService.factory.$inject = [ 'dataService' ];
export default RskProcessReportTypeBodyAndClosingService;