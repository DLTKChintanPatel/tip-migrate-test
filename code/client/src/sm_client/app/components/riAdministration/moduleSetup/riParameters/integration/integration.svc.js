// LINT_TAG D7DF553EDEBCE1D09D80FD599AD56F2E3ED3B8D13F3EB9B2052B3DF8E09A3B99
'use strict';

class IntegrationService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        return new IntegrationService(dataService);
    }
}

IntegrationService.factory.$inject = ['dataService'];
export default IntegrationService;
