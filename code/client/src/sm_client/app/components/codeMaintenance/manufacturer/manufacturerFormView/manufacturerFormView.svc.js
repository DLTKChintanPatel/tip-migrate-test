// LINT_TAG E2142AFE1D30005F574EA1B557CB4A642BF9D0DBD8EDDF8A156DE2A9D3A041A8
'use strict';

class ManufacturerFormViewService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        return new ManufacturerFormViewService(dataService);
    }
}

ManufacturerFormViewService.factory.$inject = ['dataService'];
export default ManufacturerFormViewService;
