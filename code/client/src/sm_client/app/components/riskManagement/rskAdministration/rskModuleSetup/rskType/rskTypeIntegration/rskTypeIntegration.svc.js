// LINT_TAG 38B4F41F4EA8058F5BA232FE7F2B80114BFDB18ED1927CD37C157E9EA4AA1286
'use strict';

class RskTypeIntegrationService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        return new RskTypeIntegrationService(dataService);
    }
}

RskTypeIntegrationService.factory.$inject = ['dataService'];
export default RskTypeIntegrationService;