// LINT_TAG 1CFE7A3E6A98F3F8FF743D3BC3BED3DA5F3C9C95130A4FFE44F977AE00835384
'use strict';

class SpecificInstructionService{
    constructor(dataService){
        this.dataService = dataService;
    }
    
    saveOrUpdateSpecificInstructionData(params) {
        return this.dataService.saveOrUpdateSpecificInstructionData(params).then(result => result.data);
    }

    getSfePwadmin(params) {
        return this.dataService.getSFEPwAdmin(params).then(result => result.data);
    }

    static factory(dataService){
        return new SpecificInstructionService(dataService);
    }
}

SpecificInstructionService.factory.$inject = ['dataService'];
export default SpecificInstructionService;