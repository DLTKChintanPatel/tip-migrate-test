// LINT_TAG 38C74C1D0446E60CE7D1A55CED3313BBCEEDC50BD9900F6D47644EDB19827054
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
