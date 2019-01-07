// LINT_TAG 65550BD98F71ADC866905CBFDDAE034A996AF2D6D053E3750CA8A11BCFDB8A02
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
