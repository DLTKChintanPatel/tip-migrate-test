// LINT_TAG D383757493673B4168BAD99DB403F40C5CF58C1ED220421ECD6556B69F3CBC6F
'use strict';

class customerMasterAddressService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new customerMasterAddressService( dataService );
    }
}

customerMasterAddressService.factory.$inject = [ 'dataService' ];
export default customerMasterAddressService;
