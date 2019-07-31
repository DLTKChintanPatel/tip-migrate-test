// LINT_TAG BFC67A777433F3AD43626C9F7BE9036EBA950BC50003A4D0F4E817DAF89BE4C
'use strict';

class BusinessUnitModuleIntegrationService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        return new BusinessUnitModuleIntegrationService(dataService);
    }
}

BusinessUnitModuleIntegrationService.factory.$inject = [ 'dataService' ];

export default BusinessUnitModuleIntegrationService;