// LINT_TAG B9B5D5FB4939F1E65383F91B73F268D0EE923777E8FAD471CBF23559A305624D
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