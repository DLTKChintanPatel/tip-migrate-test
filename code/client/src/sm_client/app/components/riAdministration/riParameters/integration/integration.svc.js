// LINT_TAG 5CF0A8F9907C431892A92BA6850A4B32DD00FDFD60CE696F66CA1BF10A797D53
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
