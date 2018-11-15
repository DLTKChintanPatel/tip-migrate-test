// LINT_TAG BC065A218D4169B948A41CE97E72C3B03DE93CA780A6EC203D3BED885E11AF67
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