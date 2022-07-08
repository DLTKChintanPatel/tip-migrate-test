// LINT_TAG A117D00F6BF60CD696EAD8AF065DCC5D23759AB260160FBE6B5F7B2AEDC7E7E6
'use strict';

class ViewConsumableTransactionsQueryService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getViewConsumableTransactionsList(params) {
        return this.dataService.getViewConsumableTransactionsList(params).then(result => result.data);
    }

    static factory(dataService) {
        return new ViewConsumableTransactionsQueryService(dataService);
    }
}

ViewConsumableTransactionsQueryService.factory.$inject = [ 'dataService' ];

export default ViewConsumableTransactionsQueryService;