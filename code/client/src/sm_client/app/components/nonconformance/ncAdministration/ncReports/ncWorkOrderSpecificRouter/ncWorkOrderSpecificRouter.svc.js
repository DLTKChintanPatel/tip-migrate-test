// LINT_TAG D45C302757D4C4EE4804FB7A7349EA08E6A2A98AE12C898AEDFB2C090CCF6E69
'use strict';

class ncWorkOrderSpecificRouterService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        return new ncWorkOrderSpecificRouterService(dataService);
    }
}

ncWorkOrderSpecificRouterService.factory.$inject = [ 'dataService' ];
export default ncWorkOrderSpecificRouterService;