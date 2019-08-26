// LINT_TAG 51F8900248A2C462E1D90AFBFFDAEF203462C54927A9A98D815D3AB2A597FCF6
'use strict';

class RiWarningService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        return new RiWarningService(dataService);
    }
}

RiWarningService.factory.$inject = [ 'dataService' ];
export default RiWarningService;