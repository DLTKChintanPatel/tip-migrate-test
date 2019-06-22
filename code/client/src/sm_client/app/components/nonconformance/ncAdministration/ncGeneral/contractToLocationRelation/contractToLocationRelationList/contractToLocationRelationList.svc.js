'use strict';
import $log from 'hlog';

class contractToLocationRelationListService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new contractToLocationRelationListService(dataService);
    }
}

contractToLocationRelationListService.factory.$inject = ['dataService'];
export default contractToLocationRelationListService;