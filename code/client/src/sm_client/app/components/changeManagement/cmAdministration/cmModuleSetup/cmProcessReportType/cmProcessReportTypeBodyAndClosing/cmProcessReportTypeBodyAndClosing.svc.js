// LINT_TAG 8856DE52500C9BF5B7BBC410D03EE58DB146296A07B5C889E03ACC518CDB00DC
'use strict';

class CmProcessReportTypeBodyAndClosingService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        return new CmProcessReportTypeBodyAndClosingService(dataService);
    }
}

CmProcessReportTypeBodyAndClosingService.factory.$inject = [ 'dataService' ];
export default CmProcessReportTypeBodyAndClosingService;