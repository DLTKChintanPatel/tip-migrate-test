// LINT_TAG 5C43E568D3EF8F2271A87C97CF93EB03A51528AF048DCB1678C1E64846873EB2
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