'use strict';
import $log from 'hlog';

class contractToLocationRelationQueryService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new contractToLocationRelationQueryService(dataService);
    }
}

contractToLocationRelationQueryService.factory.$inject = ['dataService'];
export default contractToLocationRelationQueryService;