// LINT_TAG 5072A5E2D0CC5478BE89E389D7CEA5A2F3D42F1C492C3361E287C675FC7639C1
'use strict';

class ConsumableTransactionService {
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

    static factory(dataService) {
        return new ConsumableTransactionService(dataService);
    }
}

ConsumableTransactionService.factory.$inject = [ 'dataService' ];

export default ConsumableTransactionService;