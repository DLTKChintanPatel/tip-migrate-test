// LINT_TAG 1EA6D164A2BE2455CD4CCF59E5DD6B3D57D39CF16DCC1270BEDE1E01C6E177B
'use strict';

class CheckOutTransactionService {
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

    checkOutTransactionOutToSupplier(params) {
        return this.dataService.checkOutTransactionOutToSupplier(params).then(result => result.data);
    }

    checkOutTransactionOutToCustomer(params) {
        return this.dataService.checkOutTransactionOutToCustomer(params).then(result => result.data);
    }

    checkOutTransactionOutByEmployee(params) {
        return this.dataService.checkOutTransactionOutByEmployee(params).then(result => result.data);
    }

    checkOutTransactionOutToTransfer(params) {
        return this.dataService.checkOutTransactionOutToTransfer(params).then(result => result.data);
    }

    validatePassword(params) {
        return this.dataService.validatePassword(params).then(result => result.data);
    }

    getDateOfExpectedReturnForCheckOut(request) {
        return this.dataService.getDateOfExpectedReturnForCheckOut(request).then(result => result.data);
    }

    getPreventDefaultColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'intervalType',
                "caption":   lang.INTERVAL_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'intervalsQtyToDate',
                "caption":   lang.CURRENT_INTERVAL
            },
            {
                "alignment": 'center',
                "dataField": 'commRefNum',
                "caption":   lang.PROCEDURE_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'pmDueDate',
                "dataType":  'date',
                "caption":   lang.DATE_NEXT_PM_DUE
            },
            {
                "alignment": 'center',
                "dataField": 'pmLastIntervalCompleted',
                "caption":   lang.LAST_INTERVAL_COMPLETED
            },
            {
                "alignment": 'center',
                "dataField": 'pmIntervalFrequency',
                "caption":   lang.INTERVAL_FREQUENCY
            },
            {
                "alignment": 'center',
                "dataField": 'pmIntervalsDue',
                "caption":   lang.INTERVAL_DUE
            }
        ];
        return columns;
    }

    getgtMasterPreventiveMaintenance(params) {
        return this.dataService.getgtMasterPreventiveMaintenance(params).then(result => result.data);
    }

    getMemoText ( request ) {
        return this.dataService.getMemo( request ).then( result => result.data );
    }

    getCurrentDBTime() {
        return this.dataService.getCurrentDBTime().then(result => result.data);
    }

    static factory ( dataService ) {
        return new CheckOutTransactionService( dataService );
    }
}

CheckOutTransactionService.factory.$inject = [ 'dataService' ];
export default CheckOutTransactionService;