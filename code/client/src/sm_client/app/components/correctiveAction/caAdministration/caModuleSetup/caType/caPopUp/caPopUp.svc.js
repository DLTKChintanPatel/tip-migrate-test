// LINT_TAG 67E2B4F62B69B82AB5B71E5D23D488685CF69B47DCCCA6A815EA48D328ABCC1E
'use strict';

class CaPopUpService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        return new CaPopUpService(dataService);
    }
}

CaPopUpService.factory.$inject = [ 'dataService' ];
export default CaPopUpService;