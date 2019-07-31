// LINT_TAG 20BE89C7EC3DA617FA19DC62E7D93B73F383B45E37ECF92CAC1986907F0331E7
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
