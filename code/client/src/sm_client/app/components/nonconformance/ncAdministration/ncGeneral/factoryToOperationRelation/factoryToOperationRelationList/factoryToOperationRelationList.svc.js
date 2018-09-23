// LINT_TAG 63389EFDD8FFAB4E266F548079D2AF1E63DEF36A04A8799ED900F17CE570E0FE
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