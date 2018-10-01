// LINT_TAG 131EAE841BE04587BCD62E41F86881478F1F4912E90B9F02AAA9C3C1F2D3B33C
'use strict';
import $log from 'hlog';

class factoryToOperationRelationListService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new factoryToOperationRelationListService(dataService);
    }
}

factoryToOperationRelationListService.$inject = ['dataService'];
export default factoryToOperationRelationListService;