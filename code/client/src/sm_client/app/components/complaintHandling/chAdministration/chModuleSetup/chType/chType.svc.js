// LINT_TAG E1E09786440668E7574F0DB0E2381BAEC05DCA406742A1D792E1DDE40AF42D31
'use strict';

class ChTypeService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    deleteChTypeRecord(params) {
        return this.dataService.deleteChTypeRecord(params).then(result => result.data);
    }

    saveUpdateChType(params) {
        return this.dataService.saveUpdateChType(params).then(result => result.data);
    }

    static factory(dataService) {
        return new ChTypeService(dataService);
    }
}

ChTypeService.factory.$inject = ['dataService'];
export default ChTypeService;