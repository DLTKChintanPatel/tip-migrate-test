// LINT_TAG 87B856899408F1FD0D804A3ADF62F7A879B00E0BA7DBA3521E59B6987620FC83
'use strict';

class BusinessUnitIntegrationService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        return new BusinessUnitIntegrationService(dataService);
    }
}

BusinessUnitIntegrationService.factory.$inject = [ 'dataService' ];

export default BusinessUnitIntegrationService;