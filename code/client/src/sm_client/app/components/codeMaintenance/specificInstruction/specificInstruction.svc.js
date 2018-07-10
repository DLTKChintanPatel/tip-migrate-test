'use strict';

class SpecificInstructionService{
    constructor(dataService){
        this.dataService = dataService;
    }

    static factory(dataService){
        return new SpecificInstructionService(dataService);
    }
}

SpecificInstructionService.factory.$inject = ['dataService'];
export default SpecificInstructionService;