// LINT_TAG DD988DD20BA6DF810503DDF13CA8F36F55D76C8977988C9F606A6751DF53C541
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
