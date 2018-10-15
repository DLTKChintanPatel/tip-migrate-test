// LINT_TAG 5C040D53A8AF2545BC52156EB93FA4FE0A8A4899B4EF595CD9503DE36D1C7FF1
'use strict';

class BusinessUnitSetupService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    // All the service functions for BusinessUnitSetup will go here.

    static factory(dataService) {
        return new BusinessUnitSetupService(dataService);
    }
}

BusinessUnitSetupService.factory.$inject = ['dataService'];
export default BusinessUnitSetupService;