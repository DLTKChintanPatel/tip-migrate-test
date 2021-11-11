// LINT_TAG D867BE10BD9FFF387DD4E10F833B1EAA56166A83ADC6062CBA7E1E6733D3F7F3
'use strict';

class ConsumableInventoryFormViewService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    saveOrUpdateConsumableInventory(params) {
        return this.dataService.saveOrUpdateConsumableInventory(params).then(result => result.data);
    }

    listStockRoomLocation(params) {
        return this.dataService.listStockRoomLocation(params).then(result => result.data);
    }

    getMemoText(params) {
        return this.dataService.getMemo(params).then(result => result.data);
    }

    static factory(dataService) {
        return new ConsumableInventoryFormViewService(dataService);
    }
}

ConsumableInventoryFormViewService.factory.$inject = [ 'dataService' ];

export default ConsumableInventoryFormViewService;
