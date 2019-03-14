// LINT_TAG 609CE4158DC1DF144F328C89D4F9B862EAB7401AAAD5D6A4D2490BA92666336E
'use strict';

class CheckInTransactionService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getGtType(params) {
        return this.dataService.getGtType(params).then(result => result.data);
    }
    
    getLoginIdList(params) {
        return this.dataService.getLoginIdList(params).then(result => result.data);
    }

    getTransactionInFromSupplierList(params) {
        return this.dataService.getTransactionInFromSupplierList(params).then(result => result.data);
    }

    getTransactionInFromTransferList(params) {
        return this.dataService.getTransactionInFromTransferList(params).then(result => result.data);
    }

    getTransactionInByEmployeeList(params) {
        return this.dataService.getTransactionInByEmployeeList(params).then(result => result.data);
    }
    
    getTransactionInFromCustomerList(params) {
        return this.dataService.getTransactionInFromCustomerList(params).then(result => result.data);
    }

    saveGtTransactionInFromSupplier(params) {
        return this.dataService.saveGtTransactionInFromSupplier(params).then(result => result.data);
    }
    
    static factory ( dataService ) {
        return new CheckInTransactionService( dataService );
    }
}

CheckInTransactionService.factory.$inject = [ 'dataService' ];
export default CheckInTransactionService;