'use strict';

class SpecificInstructionService{
    constructor(dataService){
        this.dataService = dataService;
    }
    
    saveOrUpdateSpecificInstructionData(params) {
        return this.dataService.saveOrUpdateSpecificInstructionData(params).then(result => result.data);
    }

    static factory(dataService){
        return new SpecificInstructionService(dataService);
    }
}

SpecificInstructionService.factory.$inject = ['dataService'];
export default SpecificInstructionService;