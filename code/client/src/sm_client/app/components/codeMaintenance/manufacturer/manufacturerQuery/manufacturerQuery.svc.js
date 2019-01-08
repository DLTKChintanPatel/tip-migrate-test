// LINT_TAG C8F0F2B7F3FE1B5714B2B85220DED71754750F63C620EF5CD21D4283042E0237
'use strict';

class ManufacturerQueryService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getManufacturerList(params) {
        return new Promise((resolve, reject) => {
            resolve({});
        });
        // return this.dataService.getManufacturerListForCodeMaintenance(params).then(result => result.data);
    }

    static factory(dataService) {
        return new ManufacturerQueryService(dataService);
    }
}

ManufacturerQueryService.factory.$inject = ['dataService'];
export default ManufacturerQueryService;
