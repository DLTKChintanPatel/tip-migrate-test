// LINT_TAG 178326D354327BD9921E189528AFEDD6D5437736F458F0766E0C5A667E961BDC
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
