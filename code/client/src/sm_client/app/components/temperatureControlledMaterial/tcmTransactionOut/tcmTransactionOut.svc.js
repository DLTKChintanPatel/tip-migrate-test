// LINT_TAG 578F631B4B45FF690E0C25379CA999488B61C4B7F4283033662DF9A8BFE56F55
'use strict';

class TcmTransactionOutService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getInventoryStatusByStatusType(params) {
        return this.dataService.getInventoryStatusByStatusType(params).then(result => result.data);
    }

    getAllocationStatusList(params) {
        return this.dataService.getAllocationStatusList(params).then(result => result.data);
    }

    getInventoryRecordForTransactionOut(params) {
        return this.dataService.getInventoryRecordForTransactionOut(params).then(result => result.data);
    }

    saveTcmTransactionOutRecord(params) {
        return this.dataService.saveTcmTransactionOutRecord(params).then(result => result.data);
    }

    getPnListByInventoryNumber(params) {
        return this.dataService.getPnListByInventoryNumber(params).then(result => result.data);
    }
    
    static factory(dataService) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new TcmTransactionOutService(dataService);
    }

}

TcmTransactionOutService.factory.$inject = ['dataService'];
export default TcmTransactionOutService;
