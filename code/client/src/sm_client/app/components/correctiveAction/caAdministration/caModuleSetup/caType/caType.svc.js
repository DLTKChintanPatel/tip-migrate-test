// LINT_TAG 222F3A12067B4AF68B59371F70A1254204DFA13461999F57A9ECA25BCEEDF552
'use strict';

class CaTypeService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getCaTypeHistList(params) {
        return this.dataService.getCaTypeHistList(params).then(result => result.data);
    }

    deleteCaTypeRecord(params) {
        return this.dataService.deleteCaTypeRecord(params).then(result => result.data);
    }

    updateSaveCaTypeRecord(params) {
        return this.dataService.updateSaveCaTypeRecord(params).then(result => result.data);
    }

    static factory(dataService) {
        return new CaTypeService(dataService);
    }
}

CaTypeService.factory.$inject = ['dataService'];
export default CaTypeService;