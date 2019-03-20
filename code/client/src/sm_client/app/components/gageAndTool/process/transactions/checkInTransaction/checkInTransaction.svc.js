// LINT_TAG 41614FF85FD8CE60C3A695F363EEEBFACB1247E798D21A084C862B39F3DD3B2C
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

    saveGtTransactionInFromCustomer(params) {
        return this.dataService.saveGtTransactionInFromCustomer(params).then(result => result.data);
    }

    checkInTransactionInByEmployee(params) {
        return this.dataService.checkInTransactionInByEmployee(params).then(result => result.data);
    }

    saveGtTransactionInTransferIn(params) {
        return this.dataService.saveGtTransactionInTransferIn(params).then(result => result.data);
    }
    
    static factory ( dataService ) {
        return new CheckInTransactionService( dataService );
    }
}

CheckInTransactionService.factory.$inject = [ 'dataService' ];
export default CheckInTransactionService;