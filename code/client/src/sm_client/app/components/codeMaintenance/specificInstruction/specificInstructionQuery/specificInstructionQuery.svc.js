'use strict';
import $log from 'hlog';

class SpecificInstructionQueryService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getSpecificInstructionQueryResult(params) {
        return this.dataService.getSpecificInstructionQueryResult(params).then(result => result.data);
    }

    static factory(dataService) {
        return new SpecificInstructionQueryService(dataService);
    }
}

SpecificInstructionQueryService.factory.$inject = ['dataService'];
export default SpecificInstructionQueryService;