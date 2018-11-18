// LINT_TAG 9B21C1BC899BEC43EEFB3F25A037E2DB49847F28002E215E9208EBBAAC057F15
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
