// LINT_TAG D12937DD23943D783CE3E4A4F22FBF837121FDD265B898A1EB0085412C9F78C2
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
