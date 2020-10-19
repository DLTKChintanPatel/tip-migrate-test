// LINT_TAG E36721F6CA4C5583A5B92BB5A9EA145EC1DAF28D67EF182EE0482D8A6BE566DD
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

    validatePassword(params) {
        return this.dataService.validatePassword(params).then(result => result.data);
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
        return new CheckInTransactionService( dataService );
    }
}

CheckInTransactionService.factory.$inject = [ 'dataService' ];
export default CheckInTransactionService;