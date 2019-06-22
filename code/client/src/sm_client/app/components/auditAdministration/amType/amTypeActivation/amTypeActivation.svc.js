// LINT_TAG 736486E29CA8CE10D51BA8E2650E414623AB1A92C1B3FF2CFC7E5984DE6E153E
'use strict';

class AmTypeActivationService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        return new AmTypeActivationService(dataService);
    }
}

AmTypeActivationService.factory.$inject = ['dataService'];
export default AmTypeActivationService;