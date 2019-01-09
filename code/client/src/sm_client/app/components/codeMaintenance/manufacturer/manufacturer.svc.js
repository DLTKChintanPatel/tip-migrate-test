// LINT_TAG A75CDDFE5AC8D31C64B2514C08E54CD87ECB0745AB2780B1A313FAF6D2AE6CC9
'use strict';

class ManufacturerService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    saveOrUpdateRecord(params) {
        return this.dataService.saveOrUpdateManufacturer(params).then(result => result.data);
    }

    static factory(dataService) {
        return new ManufacturerService(dataService);
    }
}

ManufacturerService.factory.$inject = ['dataService'];
export default ManufacturerService;
