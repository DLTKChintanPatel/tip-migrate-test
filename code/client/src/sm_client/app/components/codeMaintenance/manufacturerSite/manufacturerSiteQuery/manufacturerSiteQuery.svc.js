// LINT_TAG 34116F6D3860F365DD72F117DC446E48FB4A1DC4B1EB0A84FE9CF54333D6C722
'use strict';

class ManufacturerSiteQueryService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getManufacturerSiteList(params) {
        return this.dataService.getManufacturerSiteListForCodeMaintenance(params).then(result => result.data);
    }

    static factory(dataService) {
        return new ManufacturerSiteQueryService(dataService);
    }
}

ManufacturerSiteQueryService.factory.$inject = ['dataService'];
export default ManufacturerSiteQueryService;
