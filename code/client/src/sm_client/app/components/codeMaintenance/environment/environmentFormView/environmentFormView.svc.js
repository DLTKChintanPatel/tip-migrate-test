// LINT_TAG 665ED9B06A504773BE4B70E94F4A48AADFEA8C4A69D316BD7C6FF8E31B027C62
'use strict';

class EnvironmentFormViewService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        return new EnvironmentFormViewService(dataService);
    }
}

EnvironmentFormViewService.factory.$inject = ['dataService'];
export default EnvironmentFormViewService;
