// LINT_TAG 756D49BB05CDEB080F3C27D2FADCC2BA8C3D1AC82003023FAE19CCAEB1D95D09
'use strict';

class BusinessUnitSetupDetailsService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    // getAllBusinessUnitSetupDetails(){
    //     return this.dataService.getAllBusinessUnitSetupDetails().then(result => result.data);
    // }

    getAllTimeZoneList() {
        return this.dataService.getAllTimeZoneList().then(result => result.data);
    }

    static factory(dataService) {
        return new BusinessUnitSetupDetailsService(dataService);
    }
}

BusinessUnitSetupDetailsService.factory.$inject = [ 'dataService' ];
export default BusinessUnitSetupDetailsService;
