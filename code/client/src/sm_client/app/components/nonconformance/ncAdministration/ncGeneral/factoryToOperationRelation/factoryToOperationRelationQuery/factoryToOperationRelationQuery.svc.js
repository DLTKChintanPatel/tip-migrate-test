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