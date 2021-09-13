// LINT_TAG 45C943929832137F9F99932CC807C424853D6991E9DD6D81CEBDCAF2B19AFAFA
'use strict';

class CmIntegrationService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        return new CmIntegrationService(dataService);
    }
}

CmIntegrationService.factory.$inject = [ 'dataService' ];
export default CmIntegrationService;
