// LINT_TAG 29731D7FBB80BDB3646C6467505888D3694148235126B8D8DADEB50325B2B4A3
'use strict';

class CmModuleIntegrationService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        return new CmModuleIntegrationService(dataService);
    }
}

CmModuleIntegrationService.factory.$inject = [ 'dataService' ];
export default CmModuleIntegrationService;
