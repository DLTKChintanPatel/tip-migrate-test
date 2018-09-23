// LINT_TAG 9DFC54A82E22AAD7C0CDAEA93C67AA4D4D6065C10E42D46FCA3397FE562DD62B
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