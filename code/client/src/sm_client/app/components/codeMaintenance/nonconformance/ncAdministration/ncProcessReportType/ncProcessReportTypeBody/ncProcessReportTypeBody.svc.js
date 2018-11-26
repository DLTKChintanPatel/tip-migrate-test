// LINT_TAG EBFB495F94CB4CE4C6FEE3F0851EF65F92EE14EF4ECD09068E52D4CCF45D3A2
'use strict';

class ncProcessReportTypeBodyService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new ncProcessReportTypeBodyService(dataService);
    }
}

ncProcessReportTypeBodyService.factory.$inject = ['dataService'];
export default ncProcessReportTypeBodyService;