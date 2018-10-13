// LINT_TAG 1D3FA2A4341F06F6960010983EE086DDD2157130F148E34C505556603CA821B7
'use strict';

class BusinessUnitSetupDetailsService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    // getAllBusinessUnitSetupDetails(){
    //     return this.dataService.getAllBusinessUnitSetupDetails().then(result => result.data);
    // }

    static factory(dataService) {
        return new BusinessUnitSetupDetailsService(dataService);
    }
}

BusinessUnitSetupDetailsService.factory.$inject = ['dataService'];
export default BusinessUnitSetupDetailsService;