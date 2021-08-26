// LINT_TAG 4E4320F0AFCB568B02FC7F2B497EC40E03ED9E067374591E5ADCB5D4E25A9746
'use strict';

class SpecificInstructionService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    saveOrUpdateSpecificInstructionData(params) {
        return this.dataService.saveOrUpdateSpecificInstructionData(params).then(result => result.data);
    }

    static factory(dataService) {
        return new SpecificInstructionService(dataService);
    }
}

SpecificInstructionService.factory.$inject = [ 'dataService' ];
export default SpecificInstructionService;