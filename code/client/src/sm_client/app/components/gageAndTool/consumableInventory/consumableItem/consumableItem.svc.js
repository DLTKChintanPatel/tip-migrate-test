// LINT_TAG 611F119B08924A29BF063799C944919B7F927FF7F528CB3F4C4CC4B2D9CD488E
'use strict';

class ConsumableItemService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    saveOrUpdateConsumableItem(params) {
        return this.dataService.saveOrUpdateConsumableItem(params).then(result => result.data);
    }

    static factory(dataService) {
        return new ConsumableItemService(dataService);
    }
}

ConsumableItemService.factory.$inject = [ 'dataService' ];

export default ConsumableItemService;