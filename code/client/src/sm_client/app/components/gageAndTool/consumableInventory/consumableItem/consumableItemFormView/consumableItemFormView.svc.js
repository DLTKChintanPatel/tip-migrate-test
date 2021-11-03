// LINT_TAG 59558B47941FFBB5F0772E1A9CF4B0F415404F9004CE341E133B97E5690DAA4C
'use strict';

class ConsumableItemFormViewService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    saveOrUpdateConsumableItem(params) {
        return this.dataService.saveOrUpdateConsumableItem(params).then(result => result.data);
    }

    listAssetCategory(params) {
        return this.dataService.listAssetCategory(params).then(result => result.data);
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
