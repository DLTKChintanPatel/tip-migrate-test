'use strict';

class AmTypeService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    updateSaveAmTypeRecord(params) {
        return this.dataService.updateSaveAmTypeRecord(params).then(result => result.data);
    }

    static factory(dataService) {
        return new AmTypeService(dataService);
    }
}

AmTypeService.factory.$inject = ['dataService'];
export default AmTypeService;