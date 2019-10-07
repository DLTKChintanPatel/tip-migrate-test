// LINT_TAG 7935DC86DA5B5820FCCC08381BADA3513202E9317E14B14D13C00FDE557FE82
'use strict';
import $log from 'hlog';

class sfeInstructionsService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getSFEInstructionData(request) {
        return this.dataService.getSFEInstructionData(request).then(result => result.data);
    }

    validateUserSkillLevelForOperation(request) {
        return this.dataService.validateUserSkillLevelForOperation(request).then(result => result.data);
    }

    saveCustomElementDataForSn(request) {
        return this.dataService.saveCustomElementDataForSn(request).then(result => result.data);
    }

    getSavedCustomElementDataForSn(request) {
        return this.dataService.getSavedCustomElementDataForSn(request).then(result => result.data);
    }

    getMinStepSn(request) {
        return this.dataService.getMinStepSn(request).then(result => result.data);
    }

    startWorkOrderOperation(request) {
        return this.dataService.startWorkOrderOperation(request).then(result => result.data);
    }

    static factory(dataService) {
        return new sfeInstructionsService(dataService);
    }
}

sfeInstructionsService.factory.$inject = [ 'dataService' ];
export default sfeInstructionsService;