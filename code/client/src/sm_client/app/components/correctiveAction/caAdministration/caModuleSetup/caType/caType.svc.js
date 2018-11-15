// LINT_TAG 3D63FFBDBF6873AC9FA173EC5EECE9F98398D475A82A12CEB52734269631FD2E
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