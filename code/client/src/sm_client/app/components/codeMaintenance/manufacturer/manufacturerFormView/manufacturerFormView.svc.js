// LINT_TAG 82A46B91165B6F0EA0F633A3CA72B3E4DA517C33F3779361029B9A5801E8906D
'use strict';

class ManufacturerFormViewService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    saveOrUpdateRecord(params) {
        this.dataService.saveOrUpdateRecord(params).then(result => result.data);
    }

    static factory(dataService) {
        return new ManufacturerFormViewService(dataService);
    }
}

ManufacturerFormViewService.factory.$inject = ['dataService'];
export default ManufacturerFormViewService;
