// LINT_TAG 7CF081B836D72064486DFA1F1AAFD17FDCAE491B4BA3A5283DF1B4E1EC15006A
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
