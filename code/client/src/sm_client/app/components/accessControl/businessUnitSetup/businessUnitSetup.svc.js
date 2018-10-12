// LINT_TAG 37803D04537C11B85214CB8D1F5DF35944D26A5B75E707FE80981CB06A34B567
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