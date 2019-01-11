// LINT_TAG 9B0B13702E9FC5449219DE410EE552097629F603543CA4B2EC8916DEBEF2ED00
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
