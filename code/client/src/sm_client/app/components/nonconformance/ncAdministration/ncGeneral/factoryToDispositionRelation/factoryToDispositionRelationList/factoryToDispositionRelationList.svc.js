// LINT_TAG 9DECC5B9524E396899D21446125F8AF5F21B45F751A44516C277D31E64DE1B60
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