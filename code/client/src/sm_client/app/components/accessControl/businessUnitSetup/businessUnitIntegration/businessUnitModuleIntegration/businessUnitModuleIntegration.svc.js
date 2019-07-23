// LINT_TAG B88F89F617CA49233146B8DAC0F164ADF6B0ED988213D9CB01D0B845A6BA940A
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