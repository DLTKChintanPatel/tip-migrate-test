// LINT_TAG 9C50A9275C8378AECF59ABEAD109EBD538DB316288873EFCE6C837E18CC5657A
'use strict';

class SpecificInstructionService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    saveOrUpdateSpecificInstructionData(params) {
        return this.dataService.saveOrUpdateSpecificInstructionData(params).then(result => result.data);
    }

    getSfePwadmin(params) {
        return this.dataService.getSFEPwAdmin(params).then(result => result.data);
    }

    static factory(dataService) {
        return new SpecificInstructionService(dataService);
    }
}

SpecificInstructionService.factory.$inject = [ 'dataService' ];
export default SpecificInstructionService;