// LINT_TAG 2D6F6FB665D0AF8EF21D69C13F0FC83EDC6F635DE9C0C7D1EE94932324D078EB
'use strict';
import $log from 'hlog';

class factoryToDispositionRelationListService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new factoryToDispositionRelationListService(dataService);
    }
}

factoryToDispositionRelationListService.$inject = ['dataService'];
export default factoryToDispositionRelationListService;