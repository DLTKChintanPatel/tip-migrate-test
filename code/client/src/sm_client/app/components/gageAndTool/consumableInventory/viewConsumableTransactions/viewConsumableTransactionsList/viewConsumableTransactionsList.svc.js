// LINT_TAG D8077B3C944085EE38FE3E46DBE8B1515E5BFAB8F9249C1FED57BD439B26F2A6
'use strict';

class ViewConsumableTransactionsListService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        return new ViewConsumableTransactionsListService(dataService);
    }
}

ViewConsumableTransactionsListService.factory.$inject = [ 'dataService' ];

export default ViewConsumableTransactionsListService;
