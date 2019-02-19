// LINT_TAG 863545ADD1E957BFC4B41240C781565E39DCD1B35F8D8D3315C76E3CE120F58A
'use strict';

class ChIntegrationService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getNcTypeListForChildrenAndParentBU(params) {
        return this.dataService.getNcTypeListForChildrenAndParentBU(params).then(result => result.data);
    }

    static factory(dataService) {
        return new ChIntegrationService(dataService);
    }
}

ChIntegrationService.factory.$inject = ['dataService'];
export default ChIntegrationService;