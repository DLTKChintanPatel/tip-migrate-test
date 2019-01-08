// LINT_TAG 880AEBA5BA7E59A805E7302107C9128BF6DC8B4103CAA0B93DAC529564DED94F
'use strict';

class ManufacturerFormViewService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    saveOrUpdateRecord(params) {
        this.dataService.saveOrUpdateRecord(params).then(result => result.data);
    }

    static factory(dataService) {
        return new ManufacturerFormViewService(dataService);
    }
}

ManufacturerFormViewService.factory.$inject = ['dataService'];
export default ManufacturerFormViewService;
