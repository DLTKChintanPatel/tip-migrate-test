// LINT_TAG 9A156BC588A68161BB2831B893CB2FC513A80C333AF35EBE93283856B691E098
'use strict';

class customerMasterPartNumberService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getItemMaster(params) {
        return this.dataService.getItemMaster(params).then(result => result.data);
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
