// LINT_TAG C2AB9ECB4508C281DC7B4B80F86EBD3B795011B6485C8F76450AA51B874AF9F1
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