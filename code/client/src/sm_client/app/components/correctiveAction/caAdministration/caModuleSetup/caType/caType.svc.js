// LINT_TAG CA443D760B856BD16C6CC92AC701FD9F1E95693EB334A335C46423C7936F043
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