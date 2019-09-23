// LINT_TAG 9EB4890E5CC9F4DFA785E75E7C7E96B17D3235BE470261B71EFF4C404ADED0F9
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
