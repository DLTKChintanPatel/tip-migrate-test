// LINT_TAG 1B3C026989719FE05B32DD54C0FF2E741C0520F05C2441F63241B252644135A8
'use strict';

class RIInitiationService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        return new RIInitiationService(dataService);
    }

    getRiMaster(params) {
        return this.dataService.getRiMaster(params).then(result => result.data);
    }
}

RIInitiationService.factory.$inject = ['dataService'];
export default RIInitiationService;
