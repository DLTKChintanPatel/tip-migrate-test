// LINT_TAG BF496481B2F7FA9F7B798DB64D8AFA55C1D5DFC0ED5CD1659DEDAF48D673C2D1
'use strict';

class ConsumableItemFormViewService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    saveOrUpdateConsumableItem(params) {
        return this.dataService.saveOrUpdateConsumableItem(params).then(result => result.data);
    }

    static factory(dataService) {
        return new ConsumableItemFormViewService(dataService);
    }
}

ConsumableItemFormViewService.factory.$inject = [ 'dataService' ];

export default ConsumableItemFormViewService;
