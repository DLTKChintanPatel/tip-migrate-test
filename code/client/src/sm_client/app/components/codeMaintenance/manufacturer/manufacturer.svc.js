// LINT_TAG 9F559779E5D62EC6FBAF3D471626170C26E985BF5F5A5BFA68AA2C4E39992776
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
