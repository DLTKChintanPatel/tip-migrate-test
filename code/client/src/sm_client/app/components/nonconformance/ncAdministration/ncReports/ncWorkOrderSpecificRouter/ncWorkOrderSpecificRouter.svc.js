// LINT_TAG 9E92C0A8FF7648CE348F4E0FCAE9838F1A8A1C095FA8EC9BE9805A2512C601BB
'use strict';

class ncWorkOrderSpecificRouterService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        return new ncWorkOrderSpecificRouterService(dataService);
    }
}

ncWorkOrderSpecificRouterService.factory.$inject = ['dataService'];
export default ncWorkOrderSpecificRouterService;