// LINT_TAG DB393BF9F7552DC2450BC64A95FE0DECE6A549873FF13A3DF30A0E3701EB53FB
'use strict';

class ChTypeService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    deleteChTypeRecord(params) {
        return this.dataService.deleteChTypeRecord(params).then(result => result.data);
    }

    updateSaveChTypeRecord(params) {
        return this.dataService.updateSaveChTypeRecord(params).then(result => result.data);
    }

    static factory(dataService) {
        return new ChTypeService(dataService);
    }
}

ChTypeService.factory.$inject = ['dataService'];
export default ChTypeService;