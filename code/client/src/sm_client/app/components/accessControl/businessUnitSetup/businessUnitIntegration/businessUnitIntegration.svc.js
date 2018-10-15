// LINT_TAG 1B54240D4B82CEB591AB45678C5038E900B401C693E8F8311FBB82872616232
'use strict';

class BusinessUnitIntegrationService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    // getAllBusinessUnitIntegration(){
    //     return this.dataService.getAllBusinessUnitIntegration().then(result => result.data);
    // }

    static factory(dataService) {
        return new BusinessUnitIntegrationService(dataService);
    }
}

BusinessUnitIntegrationService.factory.$inject = ['dataService'];
export default BusinessUnitIntegrationService;