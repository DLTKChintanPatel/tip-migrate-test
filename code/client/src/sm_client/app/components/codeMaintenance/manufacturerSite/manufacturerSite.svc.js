// LINT_TAG 2EF6ECDB9F89325A72050BEB43D12031C623D2EC9C287F058F4B551ADE4741A5
'use strict';

class ManufacturerSiteService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    saveOrUpdateRecord(params) {
        return this.dataService.saveOrUpdateManufacturerSite(params).then(result => result.data);
    }

    static factory(dataService) {
        return new ManufacturerSiteService(dataService);
    }
}

ManufacturerSiteService.factory.$inject = ['dataService'];
export default ManufacturerSiteService;
