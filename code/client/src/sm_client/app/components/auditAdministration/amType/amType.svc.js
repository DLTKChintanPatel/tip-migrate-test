// LINT_TAG B6D86E0403D2949B30B64BD3A38715B889BD2E397D597044440FD4EEAA7A206C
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