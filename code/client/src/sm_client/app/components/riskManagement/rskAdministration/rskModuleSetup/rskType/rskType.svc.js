// LINT_TAG 7631753EFDDA70D4FF5BC14A31293BB8D6665EAD36F25A37A0BD1422E17512B2
'use strict';

class RskTypeService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getRskTypeHistList(params) {
        return this.dataService.getRskTypeHistList(params).then(result => result.data);
    }

    deleteRskTypeRecord(params) {
        return this.dataService.deleteRskTypeRecord(params).then(result => result.data);
    }

    updateSaveRskTypeRecord(params) {
        return this.dataService.updateSaveRskTypeRecord(params).then(result => result.data);
    }

    static factory(dataService) {
        return new RskTypeService(dataService);
    }
}

RskTypeService.factory.$inject = ['dataService'];
export default RskTypeService;