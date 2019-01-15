// LINT_TAG 33C2BABCC101149C3509E6195D84E95F2F6274A0B5A144146E6EE8B9B85DBBDA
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
