// LINT_TAG 70312F2CEFBFC1A96BBE8BFA805A646F0641F0E0B55844592C7DFBEA268E234C
'use strict';

class TcmTransactionInService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getInventoryStatusByStatusType(params) {
        return this.dataService.getInventoryStatusByStatusType(params).then(result => result.data);
    }

    getAllocationStatusList(params) {
        return this.dataService.getAllocationStatusList(params).then(result => result.data);
    }

    getInventoryRecordForTransactionIn(params) {
        return this.dataService.getInventoryRecordForTransactionIn(params).then(result => result.data);
    }

    saveTcmTransactionInRecord(params) {
        return this.dataService.saveTcmTransactionInRecord(params).then(result => result.data);
    }

    splitInventoryItemTransactionIn(params) {
        return this.dataService.splitInventoryItemTransactionIn(params).then(result => result.data);
    }

    getPnListByInventoryNumber(params) {
        return this.dataService.getPnListByInventoryNumber(params).then(result => result.data);
    }

    static factory(dataService) {
        return new TcmTransactionInService(dataService);
    }
}

TcmTransactionInService.factory.$inject = [ 'dataService' ];
export default TcmTransactionInService;
