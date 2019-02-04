// LINT_TAG 2E01C2D23F03B9A9A338554F5650A4ECB46CD81DD9A98748B389C5452CEEF086
'use strict';

class ChIntegrationService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        return new ChIntegrationService(dataService);
    }
}

ChIntegrationService.factory.$inject = ['dataService'];
export default ChIntegrationService;