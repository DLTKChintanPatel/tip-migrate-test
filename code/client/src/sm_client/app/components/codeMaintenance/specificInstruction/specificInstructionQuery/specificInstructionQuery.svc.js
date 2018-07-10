'use strict';
import $log from 'hlog';

class SpecificInstructionQueryService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        return new SpecificInstructionQueryService(dataService);
    }
}

SpecificInstructionQueryService.factory.$inject = ['dataService'];
export default SpecificInstructionQueryService;