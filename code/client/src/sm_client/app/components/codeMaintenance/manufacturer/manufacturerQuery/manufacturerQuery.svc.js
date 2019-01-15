// LINT_TAG EAA5C61D2A8C5505629D2E4D926B91B6B8853D961B8E70711DFBCC48D6401077
'use strict';

class ManufacturerQueryService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getManufacturerList(params) {
        return this.dataService.getManufacturerListForCodeMaintenance(params).then(result => result.data);
    }

    static factory(dataService) {
        return new ManufacturerQueryService(dataService);
    }
}

ManufacturerQueryService.factory.$inject = ['dataService'];
export default ManufacturerQueryService;
