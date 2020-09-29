// LINT_TAG 8856DE52500C9BF5B7BBC410D03EE58DB146296A07B5C889E03ACC518CDB00DC
'use strict';

class ApqProcessReportTypeBodyAndClosingService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        return new ApqProcessReportTypeBodyAndClosingService(dataService);
    }
}

ApqProcessReportTypeBodyAndClosingService.factory.$inject = [ 'dataService' ];
export default ApqProcessReportTypeBodyAndClosingService;