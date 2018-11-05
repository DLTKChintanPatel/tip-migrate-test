// LINT_TAG 6AA156C25D862306C46C985F564CC642B8CAD5CA843348C5F67BF9B8777EF963
'use strict';

class CaTypeService {
    constructor(dataService) {
        this.dataService = dataService;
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