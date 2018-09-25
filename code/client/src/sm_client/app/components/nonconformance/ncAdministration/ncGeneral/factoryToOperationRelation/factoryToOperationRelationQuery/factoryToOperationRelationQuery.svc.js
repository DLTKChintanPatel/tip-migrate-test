// LINT_TAG 55590F0FFF3D5CA705418A2CF7A353F5879700994E48938A67453AC0C05A519A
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