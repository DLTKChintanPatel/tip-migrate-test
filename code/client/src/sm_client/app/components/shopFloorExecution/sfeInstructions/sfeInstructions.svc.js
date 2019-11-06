// LINT_TAG 21B2F35BA236EBF8907CCF247D946F295C8E99788409AA9592CB9D7FBC2AED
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

    getSavedCustomElementDataForSnAll(request) {
        return this.dataService.getSavedCustomElementDataForSnAll(request).then(result => result.data);
    }

    getAllCustomElements(params) {
        $log.info("getAllCustomElements");
        return this.dataService.getAllCustomElements(params).then(result => result.data);
    }

    static factory(dataService) {
        return new sfeInstructionsService(dataService);
    }
}

sfeInstructionsService.factory.$inject = [ 'dataService' ];
export default sfeInstructionsService;