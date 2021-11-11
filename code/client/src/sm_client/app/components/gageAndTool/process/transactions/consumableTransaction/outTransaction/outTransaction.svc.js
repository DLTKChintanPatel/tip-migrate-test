// LINT_TAG 94811C5C2F89B8D746325329655D5231CAB5BC4C8422DF1ABC4B33FD245A051D
'use strict';

class OutTransactionService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getGtType(params) {
        return this.dataService.getGtType(params).then(result => result.data);
    }

    getLoginIdList(params) {
        return this.dataService.getLoginIdList(params).then(result => result.data);
    }

    validatePassword(params) {
        return this.dataService.validatePassword(params).then(result => result.data);
    }

    getConsumableInventoryList(params) {
        return this.dataService.getConsumableInventoryList(params).then(result => result.data);
    }

    getWorkOrder(params) {
        return this.dataService.getWorkOrder(params).then(result => result.data);
    }

    getCurrentDBTime() {
        return this.dataService.getCurrentDBTime().then(result => result.data);
    }

    checkOutConsumableTransaction(params) {
        return this.dataService.checkOutConsumableTransaction(params).then(result => result.data);
    }

    getProjectList(params) {
        return this.dataService.getProjectList(params).then(result => result.data);
    }

    static factory(dataService) {
        return new OutTransactionService(dataService);
    }
}

OutTransactionService.factory.$inject = [ 'dataService' ];

export default OutTransactionService;