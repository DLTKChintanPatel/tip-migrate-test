// LINT_TAG E399B2A5BEBAD8F5A3625EE40D27AE73DEA15E097CF4B04F99E5BAB3B9482D58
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
