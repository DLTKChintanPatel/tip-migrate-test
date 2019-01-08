// LINT_TAG 59A963BC9852A8C0A4F82A4AEF5A3FC95732B27AB52737AD9A6BCD84EEA67430
'use strict';

class ManufacturerService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    deleteOrReactivateManufacturerRecord(params) {
        return new Promise((resolve, reject) => {
            resolve([]);
        });
        // return this.dataService.saveOrUpdateManufacturer(params).then(result => result.data);
    }

    static factory(dataService) {
        return new ManufacturerService(dataService);
    }
}

ManufacturerService.factory.$inject = ['dataService'];
export default ManufacturerService;
