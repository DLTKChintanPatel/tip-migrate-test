// LINT_TAG FE8F7D72FB7C0925FA9E83AC43952E8B8D8FA4407FA7F49C3C67399CF41129ED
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