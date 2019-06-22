// LINT_TAG 18A1EAD31E5B2780C8808F4CFAF5D67DA32309E2707822D63AA31D60188B9964
'use strict';

class AutomaticSamplingService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        return new AutomaticSamplingService(dataService);
    }
}

AutomaticSamplingService.factory.$inject = ['dataService'];
export default AutomaticSamplingService;
