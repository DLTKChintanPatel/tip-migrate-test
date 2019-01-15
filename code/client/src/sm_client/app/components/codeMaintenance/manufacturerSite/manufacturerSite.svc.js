// LINT_TAG 99255B5026BEDAFE4101E3ABD92C01DBFACEE2A056389B0DB7A02DA97F157510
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
