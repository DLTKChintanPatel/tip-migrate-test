// LINT_TAG 59D6FCED989544E197968ED20F4165C7120E0F49567B1608B32125F3F1A0966C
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
