// LINT_TAG 9A256CFF6656E3862DE755FF75014B38CE05F214FC14048D106813338840F4CD
'use strict';

class ConsumableItemService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    listAssetCategory(params) {
        return this.dataService.listAssetCategory(params).then(result => result.data);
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