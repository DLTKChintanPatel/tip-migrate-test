// LINT_TAG E3A07408AC7795FB00F687D419CE029D3523EF22C7BBE8775941EF02F39FC70C
'use strict';

class BusinessUnitModuleIntegrationService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        return new BusinessUnitModuleIntegrationService(dataService);
    }
}

BusinessUnitModuleIntegrationService.factory.$inject = [ 'dataService' ];

export default BusinessUnitModuleIntegrationService;