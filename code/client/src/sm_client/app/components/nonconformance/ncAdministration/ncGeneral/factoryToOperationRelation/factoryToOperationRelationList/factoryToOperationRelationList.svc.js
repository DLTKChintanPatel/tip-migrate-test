// LINT_TAG B4CE541ECD42DF0CF7B8FA47DBB90892F9FF1E6ACB23705E00E7BB2E2CED0DF2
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