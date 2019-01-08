// LINT_TAG CB5E9C1BF6590DBD34B4D01555E6BE3738F89188FFD7297CC41F2989B799CC94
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
