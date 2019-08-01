// LINT_TAG 22EDC9BB1680DA6230F201CA3CADEFED27F08CEBDD63223652E6B3796C48F2C9
'use strict';

class customerMasterPartNumberService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getItemMaster(params) {
        return this.dataService.getItemMaster(params).then(result => result.data);
    }

    getValidateSerialPattern(request) {
        return this.dataService.getValidateSerialPattern(request).then(result => result.data);
    }

    saveUpdateCustomerPartRel(params) {
        return this.dataService.saveUpdateCustomerPartRel(params).then(result => result.data);
    }

    static factory ( dataService ) {
        return new customerMasterPartNumberService( dataService );
    }
}

customerMasterPartNumberService.factory.$inject = [ 'dataService' ];
export default customerMasterPartNumberService;
