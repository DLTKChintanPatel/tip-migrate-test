// LINT_TAG 49F35843F5D1C3028C59C25C640BBA4183E2934BAE2DBCB2B298360A2F5001B6
'use strict';
import $log from 'hlog';

class factoryToDispositionRelationQueryService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new factoryToDispositionRelationQueryService(dataService);
    }
}

factoryToDispositionRelationQueryService.$inject = ['dataService'];
export default factoryToDispositionRelationQueryService;