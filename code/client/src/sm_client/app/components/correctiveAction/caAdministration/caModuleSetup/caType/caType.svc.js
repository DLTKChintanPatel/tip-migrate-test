// LINT_TAG 98E12DF667EEC19CBF63F7FC26C5A6E6EB95802A9BAADCC381C827D123F40D9
'use strict';

class CaTypeService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    deleteCaTypeRecord(params) {
        return this.dataService.deleteCaTypeRecord(params).then(result => result.data);
    }

    static factory(dataService) {
        return new CaTypeService(dataService);
    }
}

CaTypeService.factory.$inject = ['dataService'];
export default CaTypeService;