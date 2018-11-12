// LINT_TAG C3F9C4E3B341081C1973CA4918986267D2AE6634679D37DE1A09EF63F2DBFC9E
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
