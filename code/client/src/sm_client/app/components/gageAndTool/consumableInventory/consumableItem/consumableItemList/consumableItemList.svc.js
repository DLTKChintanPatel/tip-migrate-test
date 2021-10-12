// LINT_TAG 3BA1008A6ED0D48139A45E52A84A1EBB9D7E3156F2E533E9E14AF2EF696EF15C
'use strict';

class ConsumableItemListService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    saveOrUpdateConsumableItem(params) {
        return this.dataService.saveOrUpdateConsumableItem(params).then(result => result.data);
    }

    static factory(dataService) {
        return new ConsumableItemListService(dataService);
    }
}

ConsumableItemListService.factory.$inject = [ 'dataService' ];

export default ConsumableItemListService;
