// LINT_TAG 50E31B3A8F2EA0C093EEE0EC7743FEF43D9800502F673B8D9FE5776D5EA85145
'use strict';

class ConsumableInventoryListService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    saveOrUpdateConsumableInventory(params) {
        return this.dataService.saveOrUpdateConsumableInventory(params).then(result => result.data);
    }

    static factory(dataService) {
        return new ConsumableInventoryListService(dataService);
    }
}

ConsumableInventoryListService.factory.$inject = [ 'dataService' ];

export default ConsumableInventoryListService;
