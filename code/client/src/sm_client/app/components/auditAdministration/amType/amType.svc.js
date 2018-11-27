// LINT_TAG C76A0A3FF5187717240345EAD50EF847A580D19DB56BC428B5CCBF414637C176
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

    static factory(dataService) {
        return new AmTypeService(dataService);
    }
}

AmTypeService.factory.$inject = ['dataService'];
export default AmTypeService;