// LINT_TAG 26FAE91E371D81D766A5ABB17D63AB21FBB27002BEF27E1F6CC2225A99DF23DB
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