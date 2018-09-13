'use strict';
import $log from 'hlog';

class contractToProgramRelationQueryService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new contractToProgramRelationQueryService(dataService);
    }
}

contractToProgramRelationQueryService.factory.$inject = ['dataService'];
export default contractToProgramRelationQueryService;