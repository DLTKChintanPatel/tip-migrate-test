// LINT_TAG B9FF5F5925F5CEDAD23E77905CEC9745A14D4EED0374B437027FB910029871E0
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

    warningOverdueFreezerOrCoolerCalibrations(params) {
        return this.dataService.tcmWarningOverdueFreezerOrCoolerCalibrations(params).then(result => result.data);
    }

    static factory(dataService) {
        return new TcmTransactionInService(dataService);
    }
}

TcmTransactionInService.factory.$inject = [ 'dataService' ];
export default TcmTransactionInService;
