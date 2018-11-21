// LINT_TAG ACB166C7917153676324709DFDADD1723B9DD839725982099F539706861F147A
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