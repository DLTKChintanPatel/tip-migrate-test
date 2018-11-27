// LINT_TAG AA39329F3102C5192173E792C1CCC484C79B6B1990F72F49CD9673AA6908983C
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