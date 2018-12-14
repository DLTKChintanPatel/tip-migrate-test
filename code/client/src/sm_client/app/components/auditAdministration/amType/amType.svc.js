// LINT_TAG 7A188EA5D101E5B52AED2CEF1282DA9A7F9B2356F8BF7BF8C607DA55054A60E6
'use strict';

class AmTypeService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    updateSaveAmTypeRecord(params) {
        return this.dataService.updateSaveAmTypeRecord(params).then(result => result.data);
    }

    getAmTypeCurrentList(params) {
        return this.dataService.getAuditTypeList(params).then(result => result.data);
    }

    getAuditTypeHistory(params) {
        return this.dataService.getAuditTypeHistory(params).then(result => result.data);
    }

    getSupplierStatusList(params) {
        return this.dataService.getSupplierStatusList(params).then(result => result.data);
    }

    static factory(dataService) {
        return new AmTypeService(dataService);
    }
}

AmTypeService.factory.$inject = ['dataService'];
export default AmTypeService;