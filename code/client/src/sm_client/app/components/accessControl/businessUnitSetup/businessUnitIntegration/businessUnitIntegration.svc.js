// LINT_TAG C4F3AF09C4AF9F736A889B16C3E741DF5F2B1D020F974639CFE00AB961CDD1B6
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