// LINT_TAG D3A229BC96C3A6B1ACBF33C9B01D607B832C8B797634167BAA03F3CED5E4CFB4
'use strict';

class BusinessUnitEmailIntegrationService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        return new BusinessUnitEmailIntegrationService(dataService);
    }
}

BusinessUnitEmailIntegrationService.factory.$inject = [ 'dataService' ];

export default BusinessUnitEmailIntegrationService;