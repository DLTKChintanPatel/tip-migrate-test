// LINT_TAG F1861392559901E6D8D752195A9932581287514A44BF9E98C1BEF6203A8A8124
'use strict';

class CaTypeRelationsService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        return new CaTypeRelationsService(dataService);
    }
}

CaTypeRelationsService.factory.$inject = ['dataService'];
export default CaTypeRelationsService;