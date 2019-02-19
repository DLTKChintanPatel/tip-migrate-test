// LINT_TAG 9D214B8026D0607386D73F1B3C881DE79D45A4C6DA0C8168231A2D799DE587A8
'use strict';

class ChTypeService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getChTypeHistory(params) {
        return this.dataService.getChTypeHistory(params).then(result => result.data);
    }

    deleteChTypeRecord(params) {
        return this.dataService.deleteChTypeRecord(params).then(result => result.data);
    }

    saveUpdateChType(params) {
        return this.dataService.saveUpdateChType(params).then(result => result.data);
    }

    static factory(dataService) {
        return new ChTypeService(dataService);
    }
}

ChTypeService.factory.$inject = ['dataService'];
export default ChTypeService;