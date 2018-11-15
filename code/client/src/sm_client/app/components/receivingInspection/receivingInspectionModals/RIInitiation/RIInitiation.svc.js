// LINT_TAG 97A8E3A177CD9CDB8F9C0D9BF0FEDC6C1842C0B3ECE187F21353E280578A9054
'use strict';

class RIInitiationService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        return new RIInitiationService(dataService);
    }
}

RIInitiationService.factory.$inject = ['dataService'];
export default RIInitiationService;
