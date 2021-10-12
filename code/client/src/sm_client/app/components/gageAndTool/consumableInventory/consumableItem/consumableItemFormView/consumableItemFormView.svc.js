// LINT_TAG 64B5E89073F856248B2CDA323F3CB22013BCBEE14D54F4770C43D32E7A365CDF
'use strict';

class ConsumableItemFormViewService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    saveOrUpdateConsumableItem(params) {
        return this.dataService.saveOrUpdateConsumableItem(params).then(result => result.data);
    }

    getMemoText(params) {
        return this.dataService.getMemo(params).then(result => result.data);
    }

    static factory(dataService) {
        return new ConsumableItemFormViewService(dataService);
    }
}

ConsumableItemFormViewService.factory.$inject = [ 'dataService' ];

export default ConsumableItemFormViewService;
