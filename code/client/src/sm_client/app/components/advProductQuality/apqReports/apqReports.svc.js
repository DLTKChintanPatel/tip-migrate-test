// LINT_TAG F5A512AD14D89ADC03FC7F206444C5792524CE30574DB99C15F75A560B23F0
'use strict';

class ApqReportsService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getApqTypesForReport(param) {
        return this.dataService.getApqTypesForReport(param).then(result => result.data);
    }

    static factory(dataService) {
        return new ApqReportsService(dataService);
    }
}

ApqReportsService.factory.$inject = [ 'dataService' ];

export default ApqReportsService;