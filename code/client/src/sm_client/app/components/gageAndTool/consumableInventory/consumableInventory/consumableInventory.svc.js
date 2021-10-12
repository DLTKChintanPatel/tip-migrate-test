// LINT_TAG BF3790D1772456181A9978881196EC2BCFF0EB94C322E5A05F1FF7222928A94E
'use strict';

class ConsumableInventoryService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    saveOrUpdateConsumableInventory(params) {
        return this.dataService.saveOrUpdateConsumableInventory(params).then(result => result.data);
    }

    static factory(dataService) {
        return new ConsumableInventoryService(dataService);
    }
}

ConsumableInventoryService.factory.$inject = [ 'dataService' ];

export default ConsumableInventoryService;