// LINT_TAG 17DD53C5C0F020260B186A2032CE48CCBF7A127C40CD6E0ABD760A225DA9D8C4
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
