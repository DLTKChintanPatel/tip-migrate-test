// LINT_TAG 56ACE538866CBF288E1D67F676B6A1AC91F652284B8A0DB344D55ED110F9F063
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
