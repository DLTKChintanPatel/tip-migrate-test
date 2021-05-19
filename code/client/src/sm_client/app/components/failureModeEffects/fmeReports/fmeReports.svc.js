// LINT_TAG D364A5CB6D87CF16A07CA35D6075B3AC6F89B6EDE78B54ACD8DB7891C3B274EF
'use strict';

class FmeReportsService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getFmeTypesForReport(param) {
        return this.dataService.getFmeTypesForReport(param).then(result => result.data);
    }

    static factory(dataService) {
        return new FmeReportsService(dataService);
    }
}

FmeReportsService.factory.$inject = [ 'dataService' ];

export default FmeReportsService;