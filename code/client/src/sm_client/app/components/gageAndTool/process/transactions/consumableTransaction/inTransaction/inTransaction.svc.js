// LINT_TAG BA9ED9B5BCA1EA2A9C80EFD2092826CD8B204D5ACAC0D35C73EC75F01C92B575
'use strict';

class InTransactionService {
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

    checkInConsumableTransaction(params) {
        return this.dataService.checkInConsumableTransaction(params).then(result => result.data);
    }

    static factory(dataService) {
        return new InTransactionService(dataService);
    }
}

InTransactionService.factory.$inject = [ 'dataService' ];

export default InTransactionService;