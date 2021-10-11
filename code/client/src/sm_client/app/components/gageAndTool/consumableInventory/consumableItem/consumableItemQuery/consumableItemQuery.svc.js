// LINT_TAG 2DEA2249E9C14C8277CDD514EF8C02FF42DDBED0B99E184FE544BAC9A006E4A7
'use strict';

class ConsumableItemQueryService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getConsumableItemList(params) {
        return this.dataService.getConsumableItemList(params).then(result => result.data);
    }

    listAssetCategory(params) {
        return this.dataService.listAssetCategory(params).then(result => result.data);
    }

    static factory(dataService) {
        return new ConsumableItemQueryService(dataService);
    }
}

ConsumableItemQueryService.factory.$inject = [ 'dataService' ];

export default ConsumableItemQueryService;