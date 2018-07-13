'use strict';
import $log from 'hlog';

class SpecificInstructionDetailsService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        return new SpecificInstructionDetailsService(dataService);
    }
}

SpecificInstructionDetailsService.factory.$inject = ['dataService'];
export default SpecificInstructionDetailsService;