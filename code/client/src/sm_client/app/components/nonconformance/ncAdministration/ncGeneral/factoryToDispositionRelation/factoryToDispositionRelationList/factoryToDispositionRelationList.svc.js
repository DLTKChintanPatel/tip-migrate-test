// LINT_TAG A50BB7F2777EE5C05560BFE6E2E9C1668D16E4216CAE7F640810112F2411B11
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