// LINT_TAG 1D3FA2A4341F06F6960010983EE086DDD2157130F148E34C505556603CA821B7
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