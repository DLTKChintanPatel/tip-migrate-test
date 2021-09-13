// LINT_TAG B43AED42C8EC6C51D8709FB3C16D3B50BD1EEA93C361E045612D42F68F1CCB3B
'use strict';

class CmIntegrationIntegrationService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        return new CmIntegrationIntegrationService(dataService);
    }
}

CmIntegrationIntegrationService.factory.$inject = [ 'dataService' ];
export default CmIntegrationIntegrationService;
