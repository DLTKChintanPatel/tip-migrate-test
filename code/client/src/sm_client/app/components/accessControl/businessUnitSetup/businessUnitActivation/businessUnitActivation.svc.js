// LINT_TAG 1D3FA2A4341F06F6960010983EE086DDD2157130F148E34C505556603CA821B7
'use strict';

class BusinessUnitActivationService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    // getAllBusinessUnitActivation(){
    //     return this.dataService.getAllBusinessUnitActivation().then(result => result.data);
    // }

    static factory(dataService) {
        return new BusinessUnitActivationService(dataService);
    }
}

BusinessUnitActivationService.factory.$inject = ['dataService'];
export default BusinessUnitActivationService;