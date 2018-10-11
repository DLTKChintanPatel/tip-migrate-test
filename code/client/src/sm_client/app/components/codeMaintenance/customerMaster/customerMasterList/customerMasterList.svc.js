// LINT_TAG 9E1763E498CBEFABC9FD08115D0C7F7BFCFA2AC0F24B82361E3B5D65A04EC3F4
'use strict';

class customerMasterListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new customerMasterListService( dataService );
    }
}

customerMasterListService.factory.$inject = [ 'dataService' ];
export default customerMasterListService;