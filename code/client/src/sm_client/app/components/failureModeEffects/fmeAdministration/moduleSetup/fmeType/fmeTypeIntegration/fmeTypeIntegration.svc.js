// LINT_TAG 7A136CBF02CA49D066AB534C27C16F35CBEFDB2F574DC85B0FB053CC4828EF08
'use strict';

class FmeTypeIntegrationService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        return new FmeTypeIntegrationService(dataService);
    }
}

FmeTypeIntegrationService.factory.$inject = [ 'dataService' ];

export default FmeTypeIntegrationService;