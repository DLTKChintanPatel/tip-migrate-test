// LINT_TAG B2938576D6045AB2DE428A12D99D38B0CB258BD4BFD9C8C3CD005C738A5AA79
'use strict';

class ApqProcessReportTypeBodyAndClosingService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getMemoText(params) {
        return this.dataService.getMemo(params).then(result => result.data);
    }

    static factory(dataService) {
        return new ApqProcessReportTypeBodyAndClosingService(dataService);
    }
}

ApqProcessReportTypeBodyAndClosingService.factory.$inject = ['dataService'];
export default ApqProcessReportTypeBodyAndClosingService;