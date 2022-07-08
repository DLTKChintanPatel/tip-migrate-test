// LINT_TAG 32FE9742FDDEE030CF1DCDACEE85352E67229ADAAD26986E042BA8C1888E32B
'use strict';

class ViewConsumableTransactionsService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        return new ViewConsumableTransactionsService(dataService);
    }
}

ViewConsumableTransactionsService.factory.$inject = [ 'dataService' ];

export default ViewConsumableTransactionsService;