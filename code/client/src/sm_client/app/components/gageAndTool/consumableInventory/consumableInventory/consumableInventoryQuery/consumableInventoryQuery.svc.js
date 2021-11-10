// LINT_TAG C7BF7AFBECB2683FB07208D4100FC1DF77E148CEDEB2EAF1D0BDEB49B7086D86
'use strict';

class ConsumableInventoryQueryService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    saveOrUpdateConsumableInventory(params) {
        return this.dataService.saveOrUpdateConsumableInventory(params).then(result => result.data);
    }

    getConsumableInventoryList(params) {
        return this.dataService.getConsumableInventoryList(params).then(result => result.data);
    }

    static factory(dataService) {
        return new ConsumableInventoryQueryService(dataService);
    }
}

ConsumableInventoryQueryService.factory.$inject = [ 'dataService' ];

export default ConsumableInventoryQueryService;