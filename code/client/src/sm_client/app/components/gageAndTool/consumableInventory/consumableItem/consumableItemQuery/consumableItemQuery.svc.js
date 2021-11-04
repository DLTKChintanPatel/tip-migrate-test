// LINT_TAG D99164DA4C8348764C4D1BEBF6F7BF195520715391868CB4E790E45D5A0278A3
'use strict';

class ConsumableItemQueryService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getConsumableItemList(params) {
        return this.dataService.getConsumableItemList(params).then(result => result.data);
    }

    saveOrUpdateConsumableItem(params) {
        return this.dataService.saveOrUpdateConsumableItem(params).then(result => result.data);
    }

    static factory(dataService) {
        return new ConsumableItemQueryService(dataService);
    }
}

ConsumableItemQueryService.factory.$inject = [ 'dataService' ];

export default ConsumableItemQueryService;