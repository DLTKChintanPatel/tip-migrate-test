// LINT_TAG FF372A5C50065C32A72FEFCCF5F325B7F91EEF1E41AD8B86906F364357C5DF05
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