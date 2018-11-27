// LINT_TAG 19D4D101E0F4128A1A64D53CE6AB8B9D69081DC0327A8F8D1A3CA45A18AB4A9F
'use strict';
import $log from 'hlog';

class factoryToOperationRelationQueryService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new factoryToOperationRelationQueryService(dataService);
    }
}

factoryToOperationRelationQueryService.$inject = ['dataService'];
export default factoryToOperationRelationQueryService;