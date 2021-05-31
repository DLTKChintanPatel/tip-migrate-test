// LINT_TAG F5A512AD14D89ADC03FC7F206444C5792524CE30574DB99C15F75A560B23F0
'use strict';

class RskReportsService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getRskTypesForReport(param) {
        return this.dataService.getRskTypesForReport(param).then(result => result.data);
    }

    static factory(dataService) {
        return new RskReportsService(dataService);
    }
}

RskReportsService.factory.$inject = [ 'dataService' ];

export default RskReportsService;